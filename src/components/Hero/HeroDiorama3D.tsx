import {
  Component,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentRef,
  type MutableRefObject,
  type ReactNode,
} from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, OrbitControls, useGLTF } from "@react-three/drei";
import { RotateCcw } from "lucide-react";
import styled from "styled-components";
import heroDiorama from "../../assets/hero-diorama.jpg";

export type HeroDiorama3DProps = {
  modelUrl?: string;
  caption: string;
  resetLabel: string;
  fallbackAlt: string;
};

type ErrorBoundaryProps = {
  fallback: ReactNode;
  children: ReactNode;
};

type ErrorBoundaryState = {
  hasError: boolean;
};

class DioramaErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") ||
          canvas.getContext("webgl") ||
          canvas.getContext("experimental-webgl")),
    );
  } catch {
    return false;
  }
}

function detectReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Máscara radial suave (alphaMap) para dissolver os 4 cantos e bordas retangulares
 * diretamente no grid escuro do Hero, sem caixa quadrada visível no giro 360°.
 */
function createFeatherAlphaMap(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, size, size);

  const half = size / 2;
  const grad = ctx.createRadialGradient(half, half, half * 0.56, half, half, half * 0.99);
  grad.addColorStop(0, "rgb(255, 255, 255)");
  grad.addColorStop(0.45, "rgb(235, 235, 235)");
  grad.addColorStop(0.76, "rgb(110, 110, 110)");
  grad.addColorStop(0.94, "rgb(18, 18, 18)");
  grad.addColorStop(1, "rgb(0, 0, 0)");

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const alphaTexture = new THREE.CanvasTexture(canvas);
  alphaTexture.needsUpdate = true;
  return alphaTexture;
}

/**
 * Painel técnico leve para o verso do diorama no giro 360°,
 * centralizado dentro da zona opaca da máscara radial.
 */
function createBackSetupTexture(maxAnisotropy: number): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const width = 1024;
  const height = 732;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#0c0f16";
  ctx.fillRect(0, 0, width, height);

  // Grid sutil #161b24
  ctx.strokeStyle = "#161b24";
  ctx.lineWidth = 2;
  for (let x = 0; x <= width; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 0; y <= height; y += 48) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Halo central suave em azul técnico
  const glow = ctx.createRadialGradient(width / 2, height / 2, 40, width / 2, height / 2, 420);
  glow.addColorStop(0, "rgba(56, 189, 248, 0.14)");
  glow.addColorStop(1, "rgba(12, 15, 22, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  // Conteúdo central seguro dentro da área 100% opaca do alphaMap
  const padX = 165;
  ctx.fillStyle = "#38bdf8";
  ctx.font = "600 20px 'Space Grotesk', monospace, sans-serif";
  ctx.fillText("01 // SETUP & STACK", padX, 155);

  ctx.fillStyle = "#f8fafc";
  ctx.font = "800 42px 'Plus Jakarta Sans', system-ui, sans-serif";
  ctx.fillText("ENGENHARIA & PRODUTO", padX, 212);

  ctx.fillStyle = "rgba(56, 189, 248, 0.38)";
  ctx.fillRect(padX, 236, width - padX * 2, 2);

  const items = [
    ["FRONT-END", "Next.js · React · TypeScript · Tailwind / Styled"],
    ["BACK-END & DB", "Node.js · PostgreSQL · SQLite · WebSockets"],
    ["AUTOMAÇÃO & 3D", "Python · Streamlit · Three.js / R3F"],
    ["INFRA & DEPLOY", "Vercel · Cloudflare · Git · Arquitetura enxuta"],
  ];

  items.forEach(([label, val], idx) => {
    const y = 296 + idx * 72;
    ctx.fillStyle = "#60a5fa";
    ctx.font = "600 16px 'Space Grotesk', monospace, sans-serif";
    ctx.fillText(label, padX, y);

    ctx.fillStyle = "#e2e8f0";
    ctx.font = "500 22px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.fillText(val, padX, y + 30);
  });

  ctx.fillStyle = "#7c879b";
  ctx.font = "600 16px 'Space Grotesk', monospace, sans-serif";
  ctx.fillText("NOVA PETRÓPOLIS, RS  •  MARCO ALVES", padX, 608);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.min(maxAnisotropy, 16);
  texture.needsUpdate = true;
  return texture;
}

const DEFAULT_CAM_POS = new THREE.Vector3(0, 0.2, 4.1);
const DEFAULT_TARGET = new THREE.Vector3(0, 0, 0);

function GlbWorkspaceModel({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} position={[0, -0.35, 0]} scale={1} />;
}

function DioramaFloatingPanel() {
  const { gl } = useThree();
  const [frontTexture, setFrontTexture] = useState<THREE.Texture | null>(null);
  const alphaMap = useMemo(() => createFeatherAlphaMap(), []);
  const backTexture = useMemo(
    () => createBackSetupTexture(gl.capabilities.getMaxAnisotropy()),
    [gl],
  );

  const ratio = 864 / 618;
  const planeHeight = 2.62;
  const planeWidth = planeHeight * ratio;

  useEffect(() => {
    let active = true;
    const loader = new THREE.TextureLoader();
    let loadedTex: THREE.Texture | null = null;

    loader.load(heroDiorama, (tex) => {
      if (!active) {
        tex.dispose();
        return;
      }
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = Math.min(gl.capabilities.getMaxAnisotropy(), 16);
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.needsUpdate = true;
      loadedTex = tex;
      setFrontTexture(tex);
    });

    return () => {
      active = false;
      loadedTex?.dispose();
    };
  }, [gl]);

  useEffect(() => {
    return () => {
      alphaMap?.dispose();
      backTexture?.dispose();
    };
  }, [alphaMap, backTexture]);

  if (!frontTexture) return null;

  return (
    <group position={[0, 0.04, 0]}>
      {/* Face frontal com recorte radial suave (sem bordas quadradas) */}
      <mesh position={[0, 0, 0.008]}>
        <planeGeometry args={[planeWidth, planeHeight]} />
        <meshBasicMaterial
          map={frontTexture}
          alphaMap={alphaMap}
          side={THREE.FrontSide}
          transparent
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>

      {/* Face traseira técnica para manter coerência visual nos 360° */}
      {backTexture && (
        <mesh position={[0, 0, -0.008]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[planeWidth, planeHeight]} />
          <meshBasicMaterial
            map={backTexture}
            alphaMap={alphaMap}
            side={THREE.FrontSide}
            transparent
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      )}
    </group>
  );
}

function OrbitalHudRing() {
  const ringRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!ringRef.current) return;
    ringRef.current.rotation.z += delta * 0.14;
  });

  return (
    <group ref={ringRef} rotation={[Math.PI * 0.43, 0, 0]} position={[0, -0.26, 0]}>
      <mesh>
        <torusGeometry args={[2.35, 0.006, 12, 104]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.26} />
      </mesh>

      <mesh position={[2.35, 0, 0]}>
        <sphereGeometry args={[0.04, 16, 16]} />
        <meshBasicMaterial color="#38bdf8" />
      </mesh>
    </group>
  );
}

function DioramaStage({
  modelUrl,
  resetActiveRef,
}: {
  modelUrl?: string;
  resetActiveRef: MutableRefObject<boolean>;
}) {
  const controlsRef = useRef<ComponentRef<typeof OrbitControls>>(null);

  useFrame((state, delta) => {
    const controls = controlsRef.current;
    // Sem retorno automático ao soltar; anima somente quando "Resetar ângulo" é acionado
    if (!controls || !resetActiveRef.current) return;

    const damping = 1 - Math.exp(-delta * 6.5);
    state.camera.position.lerp(DEFAULT_CAM_POS, damping);
    controls.target.lerp(DEFAULT_TARGET, damping);
    controls.update();

    if (state.camera.position.distanceTo(DEFAULT_CAM_POS) < 0.015) {
      state.camera.position.copy(DEFAULT_CAM_POS);
      controls.target.copy(DEFAULT_TARGET);
      controls.update();
      resetActiveRef.current = false;
    }
  });

  return (
    <>
      <ambientLight intensity={1.15} />
      <directionalLight position={[4, 6, 5]} intensity={1.4} color="#e2e8f0" />
      <pointLight position={[-4, 2, 3]} intensity={1.2} color="#38bdf8" distance={14} />

      <Float speed={1.3} rotationIntensity={0.035} floatIntensity={0.1}>
        <Suspense fallback={<DioramaFloatingPanel />}>
          {modelUrl ? <GlbWorkspaceModel url={modelUrl} /> : <DioramaFloatingPanel />}
        </Suspense>
      </Float>

      <OrbitalHudRing />

      <OrbitControls
        ref={controlsRef}
        enableRotate
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.07}
        rotateSpeed={0.72}
        minPolarAngle={Math.PI * 0.25}
        maxPolarAngle={Math.PI * 0.68}
        onStart={() => {
          resetActiveRef.current = false;
        }}
      />
    </>
  );
}

const StageOuter = styled.div`
  position: relative;
  width: 100%;
  max-width: 340px;
  min-width: 0;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: transparent;

  @media (min-width: 640px) {
    max-width: 540px;
  }

  @media (min-width: 1024px) {
    max-width: 820px;
  }

  @media (min-width: 1280px) {
    max-width: 960px;
  }
`;

const CanvasViewport = styled.div`
  position: relative;
  width: 100%;
  height: 260px;
  background: transparent;
  cursor: grab;
  touch-action: pan-y;

  &:active {
    cursor: grabbing;
  }

  &::after {
    content: "";
    position: absolute;
    inset: 16% 24% 10%;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(56, 189, 248, 0.12) 0%, transparent 72%);
    filter: blur(28px);
    pointer-events: none;
    z-index: 0;
  }

  canvas {
    position: relative;
    z-index: 1;
    display: block;
    width: 100% !important;
    height: 100% !important;
    background: transparent !important;
    touch-action: pan-y !important;
    outline: none;
  }

  @media (min-width: 640px) {
    height: 340px;
  }

  @media (min-width: 1024px) {
    height: 430px;
  }
`;

const FallbackFrame = styled.div`
  position: relative;
  width: 100%;
  height: 260px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
    object-position: center;
    -webkit-mask-image: radial-gradient(ellipse 68% 66% at 50% 50%, #000 58%, transparent 98%);
    mask-image: radial-gradient(ellipse 68% 66% at 50% 50%, #000 58%, transparent 98%);
  }

  @media (min-width: 640px) {
    height: 340px;
  }

  @media (min-width: 1024px) {
    height: 430px;
  }
`;

const ControlsRow = styled.div`
  margin-top: 6px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px 14px;
`;

const DioramaCaption = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: #7c879b;
  font-family: 'Space Grotesk', monospace, sans-serif;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  text-align: center;

  &::before {
    content: "✦";
    color: #38bdf8;
    font-size: 9px;
  }
`;

const ResetAngleButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 34px;
  padding: 5px 11px;
  border-radius: 999px;
  border: 1px solid rgba(148, 163, 184, 0.22);
  background: rgba(15, 23, 42, 0.5);
  color: #cbd5e1;
  font-family: 'Space Grotesk', monospace, sans-serif;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  cursor: pointer;
  transition:
    border-color 200ms ease,
    color 200ms ease,
    background-color 200ms ease;

  &:hover {
    border-color: rgba(56, 189, 248, 0.55);
    color: #f8fafc;
    background: rgba(15, 23, 42, 0.85);
  }

  &:focus-visible {
    outline: 2px solid #38bdf8;
    outline-offset: 2px;
  }
`;

export function HeroDiorama3D({
  modelUrl,
  caption,
  resetLabel,
  fallbackAlt,
}: HeroDiorama3DProps) {
  const [webglReady] = useState<boolean>(() => detectWebGLSupport());
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => detectReducedMotion());
  const resetActiveRef = useRef(false);

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const fallbackNode = (
    <FallbackFrame>
      <img src={heroDiorama} alt={fallbackAlt} loading="eager" decoding="async" />
    </FallbackFrame>
  );

  return (
    <StageOuter>
      {webglReady && !reducedMotion ? (
        <DioramaErrorBoundary fallback={fallbackNode}>
          <CanvasViewport aria-label={fallbackAlt}>
            <Canvas
              dpr={[1, 1.75]}
              camera={{ position: [0, 0.2, 4.1], fov: 38 }}
              gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
            >
              <DioramaStage modelUrl={modelUrl} resetActiveRef={resetActiveRef} />
            </Canvas>
          </CanvasViewport>
        </DioramaErrorBoundary>
      ) : (
        fallbackNode
      )}

      <ControlsRow>
        <DioramaCaption>{caption}</DioramaCaption>
        {webglReady && !reducedMotion && (
          <ResetAngleButton
            type="button"
            onClick={() => {
              resetActiveRef.current = true;
            }}
          >
            <RotateCcw size={12} aria-hidden="true" />
            <span>{resetLabel}</span>
          </ResetAngleButton>
        )}
      </ControlsRow>
    </StageOuter>
  );
}

export default HeroDiorama3D;
