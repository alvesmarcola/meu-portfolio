import { useEffect, useRef, useState } from "react";

const vertexShader = `#version 300 es
in vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}`;

const fragmentShader = `#version 300 es
precision highp float;
out vec4 outColor;
uniform vec2 uResolution;
uniform vec2 uPointer;
uniform float uTime;
uniform float uMotion;

mat2 rotate2d(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c, -s, s, c);
}

float sdTorus(vec3 p, vec2 t) {
  return length(vec2(length(p.xy) - t.x, p.z)) - t.y;
}

float smoothUnion(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

float sculpture(vec3 p) {
  float t = uTime * uMotion;
  p.yz *= rotate2d(uPointer.y * 0.22 + sin(t * 0.22) * 0.12);
  p.xz *= rotate2d(uPointer.x * 0.3 + t * 0.12);
  p += 0.035 * vec3(
    sin(p.y * 3.2 + t * 0.5),
    sin(p.z * 3.0 - t * 0.38),
    sin(p.x * 3.4 + t * 0.31)
  );

  float a = sdTorus(p, vec2(0.58, 0.16));
  vec3 q = p;
  q.xy *= rotate2d(1.05 + sin(t * 0.17) * 0.08);
  q.yz *= rotate2d(1.12);
  float b = sdTorus(q, vec2(0.55, 0.145));
  q = p;
  q.xz *= rotate2d(0.86 + cos(t * 0.14) * 0.07);
  q.xy *= rotate2d(-0.72);
  float c = sdTorus(q, vec2(0.5, 0.13));

  return smoothUnion(smoothUnion(a, b, 0.22), c, 0.19);
}

vec3 normalAt(vec3 p) {
  vec3 e = vec3(0.0015, 0.0, 0.0);
  return normalize(vec3(
    sculpture(p + e.xyy) - sculpture(p - e.xyy),
    sculpture(p + e.yxy) - sculpture(p - e.yxy),
    sculpture(p + e.yyx) - sculpture(p - e.yyx)
  ));
}

vec3 environmentColor(vec3 d, float t) {
  float bands = 0.5 + 0.5 * sin(d.y * 8.0 + d.x * 2.8 + t * 0.18);
  vec3 silver = mix(vec3(0.055, 0.065, 0.08), vec3(0.94, 0.97, 1.0),
    smoothstep(-0.45, 0.5, d.y));
  vec3 spectrum = mix(vec3(0.32, 0.22, 0.58), vec3(0.68, 0.58, 0.92), bands);
  return mix(silver, spectrum, 0.18);
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution) / uResolution.y;
  vec3 ro = vec3(0.0, 0.0, 3.25);
  vec3 rd = normalize(vec3(uv * 1.55, -1.9));
  float travel = 0.0;
  float distanceToSurface = 0.0;
  bool hit = false;

  for (int i = 0; i < 76; i++) {
    vec3 p = ro + rd * travel;
    distanceToSurface = sculpture(p);
    if (distanceToSurface < 0.0018) { hit = true; break; }
    travel += distanceToSurface * 0.78;
    if (travel > 7.0) break;
  }

  if (!hit) { outColor = vec4(0.0); return; }

  vec3 p = ro + rd * travel;
  vec3 n = normalAt(p);
  vec3 view = normalize(ro - p);
  vec3 reflected = reflect(-view, n);
  float fresnel = pow(1.0 - max(dot(n, view), 0.0), 3.2);
  float lightA = pow(max(dot(reflect(-normalize(vec3(-0.7, 0.8, 1.2)), n), view), 0.0), 34.0);
  float lightB = pow(max(dot(reflect(-normalize(vec3(0.9, -0.25, 1.0)), n), view), 0.0), 52.0);
  float t = uTime * uMotion;
  vec3 chrome = environmentColor(reflected, t);
  chrome = mix(chrome, vec3(0.72, 0.76, 0.82), 0.38);
  chrome += vec3(0.88, 0.82, 1.0) * lightA * 0.72;
  chrome += vec3(0.68, 0.78, 1.0) * lightB * 0.48;
  chrome += vec3(0.55, 0.35, 0.96) * pow(fresnel, 2.8) * 0.5;
  chrome *= 0.72 + 0.28 * max(dot(n, normalize(vec3(-0.4, 0.7, 1.0))), 0.0);

  outColor = vec4(clamp(chrome, 0.0, 1.0), 1.0);
}`;

function createShader(
  gl: WebGL2RenderingContext,
  type: number,
  source: string,
) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function LiquidChromeScene({
  variant = "hero",
  hint,
}: { variant?: "hero" | "ambient"; hint?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fallback, setFallback] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;

    let gl: WebGL2RenderingContext | null = null;
    let program: WebGLProgram | null = null;
    let vertexBuffer: WebGLBuffer | null = null;
    let animationFrame = 0;
    let visible = false;
    let disposed = false;
    let sceneReady = false;
    let renderingFailed = false;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;
    let lastDraw = 0;
    let resolutionLocation: WebGLUniformLocation | null = null;
    let pointerLocation: WebGLUniformLocation | null = null;
    let timeLocation: WebGLUniformLocation | null = null;
    let motionLocation: WebGLUniformLocation | null = null;
    let dragX = 0;
    let dragY = 0;
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let startPointerX = 0;
    let startPointerY = 0;

    const drawFrame = (timestamp: number) => {
      animationFrame = 0;
      if (disposed || renderingFailed || !gl || !program || !visible) return;
      if (!reducedMotion.matches && timestamp - lastDraw < 32) {
        animationFrame = requestAnimationFrame(drawFrame);
        return;
      }
      lastDraw = timestamp;
      pointerX += (targetX - pointerX) * 0.045;
      pointerY += (targetY - pointerY) * 0.045;
      gl.useProgram(program);
      if (resolutionLocation) gl.uniform2f(resolutionLocation, canvas.width, canvas.height);
      if (pointerLocation) gl.uniform2f(pointerLocation, pointerX + dragX, pointerY + dragY);
      if (timeLocation) gl.uniform1f(timeLocation, timestamp * 0.001);
      if (motionLocation) gl.uniform1f(motionLocation, reducedMotion.matches ? 0 : 1);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!sceneReady) {
        const drawError = gl.getError();
        if (drawError !== gl.NO_ERROR) {
          renderingFailed = true;
          setReady(false);
          setFallback(true);
          return;
        }
        sceneReady = true;
        setFallback(false);
        setReady(true);
      }
      if (!reducedMotion.matches) animationFrame = requestAnimationFrame(drawFrame);
    };

    const scheduleFrame = () => {
      if (!disposed && visible && gl && program && !animationFrame) {
        animationFrame = requestAnimationFrame(drawFrame);
      }
    };

    const updateVisibility = () => {
      const rect = host.getBoundingClientRect();
      visible = document.visibilityState === "visible" &&
        rect.bottom > 0 && rect.top < window.innerHeight;
      if (!visible) {
        cancelAnimationFrame(animationFrame);
        animationFrame = 0;
      } else {
        scheduleFrame();
      }
    };

    const resize = () => {
      if (!gl) return;
      const rect = host.getBoundingClientRect();
      const smallScreen = window.matchMedia("(max-width: 640px)").matches;
      const pixelRatio = variant === "ambient"
        ? Math.min(window.devicePixelRatio || 1, smallScreen ? 0.48 : 0.62)
        : Math.min(window.devicePixelRatio || 1, smallScreen ? 0.78 : 1);
      const maxDimension = variant === "ambient" ? 560 : 980;
      const width = Math.min(Math.max(1, Math.round(rect.width * pixelRatio)), maxDimension);
      const height = Math.min(Math.max(1, Math.round(rect.height * pixelRatio)), variant === "ambient" ? 480 : 820);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
      if (visible) {
        cancelAnimationFrame(animationFrame);
        animationFrame = 0;
        scheduleFrame();
      }
    };

    const startScene = () => {
      if (disposed) return;
      try {
        gl = canvas.getContext("webgl2", {
          alpha: true,
          antialias: false,
          powerPreference: "low-power",
          preserveDrawingBuffer: false,
        });
      } catch {
        gl = null;
      }
      if (!gl) {
        setFallback(true);
        return;
      }

      const vertex = createShader(gl, gl.VERTEX_SHADER, vertexShader);
      const fragment = createShader(gl, gl.FRAGMENT_SHADER, fragmentShader);
      if (!vertex || !fragment) {
        if (vertex) gl.deleteShader(vertex);
        if (fragment) gl.deleteShader(fragment);
        setFallback(true);
        return;
      }
      program = gl.createProgram();
      if (!program) {
        setFallback(true);
        return;
      }
      gl.attachShader(program, vertex);
      gl.attachShader(program, fragment);
      gl.bindAttribLocation(program, 0, "position");
      gl.linkProgram(program);
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        gl.deleteProgram(program);
        program = null;
        setFallback(true);
        return;
      }

      vertexBuffer = gl.createBuffer();
      if (!vertexBuffer) {
        setFallback(true);
        return;
      }
      gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.clearColor(0, 0, 0, 0);
      resolutionLocation = gl.getUniformLocation(program, "uResolution");
      pointerLocation = gl.getUniformLocation(program, "uPointer");
      timeLocation = gl.getUniformLocation(program, "uTime");
      motionLocation = gl.getUniformLocation(program, "uMotion");
      sceneReady = false;
      renderingFailed = false;
      resize();
      scheduleFrame();
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      targetY = (0.5 - (event.clientY - rect.top) / rect.height) * 2;
      if (dragging) {
        dragX = startPointerX + ((event.clientX - startX) / rect.width) * 2;
        dragY = startPointerY - ((event.clientY - startY) / rect.height) * 2;
      }
      if (reducedMotion.matches && visible) drawFrame(performance.now());
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      dragging = true;
      startX = event.clientX;
      startY = event.clientY;
      startPointerX = dragX;
      startPointerY = dragY;
      canvas.setPointerCapture(event.pointerId);
    };

    const onPointerUp = () => { dragging = false; };
    const onContextLost = (event: Event) => {
      event.preventDefault();
      cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      gl = null;
      program = null;
      vertexBuffer = null;
      setReady(false);
      setFallback(true);
    };
    const onContextRestored = () => startScene();
    const onMotionChange = () => {
      cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      scheduleFrame();
    };

    const intersectionObserver = "IntersectionObserver" in window
      ? new IntersectionObserver(() => updateVisibility(), { threshold: 0.01 })
      : null;
    intersectionObserver?.observe(host);
    if (!intersectionObserver) visible = true;
    const resizeObserver = "ResizeObserver" in window ? new ResizeObserver(resize) : null;
    resizeObserver?.observe(host);
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", updateVisibility, { passive: true });
    document.addEventListener("visibilitychange", updateVisibility);
    canvas.addEventListener("pointermove", onPointerMove);
      if (variant === "hero") canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);
    canvas.addEventListener("webglcontextlost", onContextLost);
    canvas.addEventListener("webglcontextrestored", onContextRestored);
    reducedMotion.addEventListener("change", onMotionChange);
    startScene();
    updateVisibility();

    return () => {
      disposed = true;
      cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      intersectionObserver?.disconnect();
      resizeObserver?.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", updateVisibility);
      document.removeEventListener("visibilitychange", updateVisibility);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      reducedMotion.removeEventListener("change", onMotionChange);
      if (gl && vertexBuffer) gl.deleteBuffer(vertexBuffer);
      if (program && gl) gl.deleteProgram(program);
    };
  }, [variant]);

  return (
    <div className={`liquid-chrome-scene liquid-chrome-scene--${variant}`} ref={hostRef}>
      <svg
        className={`liquid-chrome-fallback${ready && !fallback ? " is-hidden" : ""}`}
        viewBox="0 0 640 640"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`chrome-silver-${variant}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#30343d" />
            <stop offset="0.25" stopColor="#f8fbff" />
            <stop offset="0.48" stopColor="#747b88" />
            <stop offset="0.68" stopColor="#ffffff" />
            <stop offset="1" stopColor="#49505b" />
          </linearGradient>
          <linearGradient id={`chrome-edge-${variant}`} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#6d28d9" />
            <stop offset="0.48" stopColor="#ddd2ff" />
            <stop offset="1" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
        <g fill="none" stroke={`url(#chrome-edge-${variant})`} strokeWidth="29" opacity="0.55" transform="translate(8 10)">
          <ellipse cx="318" cy="318" rx="184" ry="113" transform="rotate(-38 318 318)" />
          <ellipse cx="320" cy="320" rx="181" ry="108" transform="rotate(58 320 320)" />
          <ellipse cx="320" cy="320" rx="176" ry="105" transform="rotate(118 320 320)" />
        </g>
        <g fill="none" stroke={`url(#chrome-silver-${variant})`} strokeWidth="24" strokeLinecap="round">
          <ellipse cx="318" cy="318" rx="184" ry="113" transform="rotate(-38 318 318)" />
          <ellipse cx="320" cy="320" rx="181" ry="108" transform="rotate(58 320 320)" />
          <ellipse cx="320" cy="320" rx="176" ry="105" transform="rotate(118 320 320)" />
        </g>
      </svg>
      <canvas
        ref={canvasRef}
        className={ready && !fallback ? "is-visible" : "is-hidden"}
        aria-hidden="true"
      />
      {variant === "hero" && ready && !fallback && hint && (
        <span className="interaction-hint" aria-hidden="true">
          {hint}
        </span>
      )}
    </div>
  );
}
