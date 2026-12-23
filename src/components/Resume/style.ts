import styled from "styled-components";

// Padrão SVG sutil de textura croco / couro granulado para dar profundidade tátil ao couro marrom
const LEATHER_GRAIN_SVG = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'%3E%3Cg fill='none' stroke='%23160903' stroke-opacity='0.28' stroke-width='0.9'%3E%3Cpath d='M0 12 Q12 6 24 12 T48 12'/%3E%3Cpath d='M0 24 Q12 18 24 24 T48 24'/%3E%3Cpath d='M0 36 Q12 30 24 36 T48 36'/%3E%3Cpath d='M12 0 Q6 12 12 24 T12 48'/%3E%3Cpath d='M24 0 Q18 12 24 24 T24 48'/%3E%3Cpath d='M36 0 Q30 12 36 24 T36 48'/%3E%3C/g%3E%3Cg fill='%23f3c49a' fill-opacity='0.06'%3E%3Ccircle cx='8' cy='7' r='1'/%3E%3Ccircle cx='20' cy='19' r='1.1'/%3E%3Ccircle cx='33' cy='9' r='0.9'/%3E%3Ccircle cx='42' cy='31' r='1'/%3E%3Ccircle cx='14' cy='41' r='1.1'/%3E%3C/g%3E%3C/svg%3E")`;

export const ResumeSection = styled.section`
  scroll-margin-top: 88px;
  width: 100%;
  overflow-x: clip;
  scroll-margin-top: 84px;
  padding: clamp(80px, 9vw, 124px) 48px;
  background: var(--portfolio-paper-alt, #fafafa);
  color: #111215;
  border-top: 1px solid rgba(0, 0, 0, 0.08);

  @media (max-width: 768px) {
    padding: 64px 20px;
  }
`;

export const ResumeInner = styled.div`
  max-width: 1440px;
  margin: 0 auto;
`;

export const SectionHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-bottom: clamp(42px, 5.5vw, 68px);
  padding-bottom: 28px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);
`;

export const SectionTag = styled.span`
  font-family: 'Space Grotesk', monospace, sans-serif;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #71717a;
`;

export const SectionTitle = styled.h2`
  margin: 0;
  font-size: clamp(34px, 5.5vw, 68px);
  font-weight: 800;
  letter-spacing: -0.035em;
  line-height: 1.05;
  color: #111215;
  text-transform: uppercase;
`;

export const SectionSubtitle = styled.p`
  margin: 0;
  max-width: 580px;
  font-size: clamp(14.5px, 1.5vw, 17px);
  line-height: 1.6;
  color: #52525b;
`;

export const ResumeCard = styled.div`
  position: relative;
  width: 100%;
  max-width: 860px;
  margin: 0 auto;
  padding: clamp(36px, 5vw, 58px) clamp(20px, 4vw, 48px);
  background: #ffffff;
  border: 1px solid rgba(0, 0, 0, 0.09);
  border-radius: 26px;
  box-shadow: 0 22px 52px -18px rgba(0, 0, 0, 0.07);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  @media (max-width: 480px) { padding: 32px 16px; border-radius: 20px; }
`;

/* =========================================================
   MALETA EXECUTIVA COURO ANOS 2000 (CONHAQUE + LATÃO)
   ========================================================= */

export const BriefcaseTrigger = styled.button`
  position: relative;
  display: block;
  width: min(100%, 408px);
  padding: 0;
  margin: 0 auto 22px;
  background: none;
  border: none;
  cursor: pointer;
  text-align: left;
  -webkit-tap-highlight-color: transparent;

  &:focus-visible {
    outline: 2px solid var(--portfolio-focus-ring, #6d28d9);
    outline-offset: 8px;
    border-radius: 20px;
  }

  @media (max-width: 430px) {
    width: min(100%, 312px);
  }
`;

export const BriefcaseStage = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 1.62 / 1;
  perspective: 1100px;

  &[data-image-missing="true"]::before {
    content: "Imagem da maleta indisponível";
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    color: #52525b;
    font-size: 13px;
    background: #f4f4f5;
    border: 1px dashed rgba(0, 0, 0, 0.2);
    border-radius: 12px;
  }
`;

export const BriefcasePhoto = styled.img`
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 12px;
  filter: drop-shadow(0 18px 24px rgba(38, 17, 6, 0.22));
`;

export const ResumePreview = styled.div`
  position: absolute;
  z-index: 4;
  left: 50%;
  top: 26%;
  width: min(42%, 260px);
  height: 240px;
  overflow: hidden;
  transform: translateX(-50%);
  background: #fff;
  border: 1px solid rgba(0, 0, 0, 0.18);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.24);
  animation: pull-resume 320ms ease-out both;

  iframe { display: block; width: 100%; height: 100%; border: 0; }

  @media (max-width: 480px) {
    top: 18%;
    width: 58%;
    height: 190px;
  }

  @keyframes pull-resume {
    from { transform: translate(-50%, 16px); opacity: 0.65; }
    to { transform: translate(-50%, 0); opacity: 1; }
  }

  @media (prefers-reduced-motion: reduce) { animation: none; }
`;

/* Alça traseira alta e arredondada em couro conhaque */
export const BackHandle = styled.span`
  position: absolute;
  z-index: 1;
  top: -22px;
  left: 50%;
  width: 36%;
  height: 46px;
  transform: translateX(-50%);
  border: 8px solid #4a2612;
  border-bottom: none;
  border-radius: 999px 999px 0 0;
  box-shadow:
    inset 0 2px 2px rgba(236, 178, 128, 0.42),
    inset 0 -1px 2px rgba(22, 10, 4, 0.8),
    0 -3px 8px rgba(38, 16, 6, 0.22);
  pointer-events: none;

  @media (max-width: 430px) {
    top: -18px;
    height: 40px;
    border-width: 7px;
  }
`;

/* Parede traseira estruturada da maleta em couro marrom café/conhaque */
export const BriefcaseBackWall = styled.div`
  position: absolute;
  z-index: 1;
  inset: 22px 0 0 0;
  border-radius: 18px 18px 22px 22px;
  background-color: #3e200f;
  background-image:
    ${LEATHER_GRAIN_SVG},
    radial-gradient(ellipse at 50% 25%, rgba(168, 102, 54, 0.35), transparent 65%),
    linear-gradient(165deg, #5a311a 0%, #3d1f0e 54%, #241107 100%);
  background-size: 48px 48px, 100% 100%, 100% 100%;
  border: 1px solid #2b1509;
  box-shadow:
    inset 0 5px 12px rgba(15, 6, 2, 0.72),
    inset 0 1px 0 rgba(232, 174, 124, 0.25),
    0 26px 46px -16px rgba(38, 17, 6, 0.46);
  pointer-events: none;
`;

/* Pasta de documentos off-white saindo de dentro da maleta */
export const EmergingDossier = styled.div`
  position: absolute;
  z-index: 1;
  left: 31%;
  right: 15%;
  top: 13%;
  bottom: 48%;
  height: 30%;
  pointer-events: none;
  transition: transform 380ms cubic-bezier(0.2, 0.8, 0.2, 1);

  ${BriefcaseTrigger}:hover &,
  ${BriefcaseTrigger}:active &,
  ${BriefcaseTrigger}[data-open="true"] & {
    transform: translateY(-18px);
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    ${BriefcaseTrigger}:hover &,
    ${BriefcaseTrigger}[data-open="true"] & {
      transform: none;
    }
  }
`;

/* Pasta reciclada clara envolvendo as folhas */
export const DossierBackShell = styled.div`
  position: absolute;
  inset: 12px 2% 0;
  border-radius: 8px 10px 10px 10px;
  background: linear-gradient(180deg, #ece6d9 0%, #dfd7c6 100%);
  border: 1px solid rgba(36, 18, 8, 0.22);
  box-shadow:
    0 12px 26px -8px rgba(24, 10, 4, 0.44),
    0 4px 10px rgba(24, 10, 4, 0.25);

  /* Aba da pasta interna */
  &::before {
    content: "";
    position: absolute;
    top: -11px;
    left: 0;
    width: 38%;
    height: 12px;
    border-radius: 7px 9px 0 0;
    background: #ece6d9;
    border: 1px solid rgba(36, 18, 8, 0.22);
    border-bottom: none;
  }
`;

/* Abas secundárias: Experiência e Formação */
export const DossierTabSheet = styled.div<{ $side: "left" | "right" }>`
  position: absolute;
  top: 2px;
  left: ${(p) => (p.$side === "left" ? "5%" : "auto")};
  right: ${(p) => (p.$side === "right" ? "5%" : "auto")};
  width: 50%;
  height: 70%;
  padding: 6px 7px;
  border-radius: 8px;
  background: ${(p) => (p.$side === "left" ? "#f5f1e7" : "#f8f4eb")};
  border: 1px solid rgba(36, 18, 8, 0.18);
  box-shadow:
    0 10px 22px -6px rgba(24, 10, 4, 0.36),
    0 3px 8px rgba(24, 10, 4, 0.2);
  transform: rotate(${(p) => (p.$side === "left" ? "-4.5deg" : "4.5deg")});
  transition: transform 380ms cubic-bezier(0.2, 0.8, 0.2, 1);
  display: flex;
  flex-direction: column;
  gap: 4px;

  .tab-title {
    font-family: 'Space Grotesk', monospace, sans-serif;
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #18181b;
    text-align: ${(p) => (p.$side === "right" ? "right" : "left")};
  }

  .tab-sub {
    font-size: 9px;
    color: #71717a;
    text-align: ${(p) => (p.$side === "right" ? "right" : "left")};
  }

  ${BriefcaseTrigger}:hover &,
  ${BriefcaseTrigger}:active &,
  ${BriefcaseTrigger}[data-open="true"] & {
    transform: ${(p) =>
      p.$side === "left"
        ? "translate(-10px, -8px) rotate(-7.5deg)"
        : "translate(10px, -8px) rotate(7.5deg)"};
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    ${BriefcaseTrigger}:hover &,
    ${BriefcaseTrigger}[data-open="true"] & {
      transform: rotate(${(p) => (p.$side === "left" ? "-4.5deg" : "4.5deg")});
    }
  }
`;

/* Folha principal: Currículo.pdf com sombra projetada realista */
export const PrimaryCvSheet = styled.div`
  position: absolute;
  left: 50%;
  top: 4px;
  width: 78%;
  height: 82%;
  padding: 6px 8px;
  border-radius: 9px;
  background: linear-gradient(180deg, #fffdf8 0%, #f7f3ea 100%);
  border: 1px solid rgba(36, 18, 8, 0.2);
  box-shadow:
    0 18px 34px -8px rgba(20, 8, 3, 0.52),
    0 6px 14px -4px rgba(20, 8, 3, 0.34),
    inset 0 1px 0 #ffffff;
  transform: translateX(-50%);
  transition: transform 380ms cubic-bezier(0.2, 0.8, 0.2, 1);
  display: flex;
  flex-direction: column;
  gap: 3px;

  .cv-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding-bottom: 6px;
    border-bottom: 1px solid rgba(21, 21, 21, 0.1);
  }

  .cv-file {
    padding: 2px 8px;
    border-radius: 999px;
    background: #111215;
    color: #ffffff;
    font-family: 'Space Grotesk', monospace, sans-serif;
    font-size: 8.5px;
    font-weight: 700;
    letter-spacing: 0.04em;
  }

  .cv-ats {
    font-family: 'Space Grotesk', monospace, sans-serif;
    font-size: 8.5px;
    font-weight: 600;
    letter-spacing: 0.08em;
    color: #71717a;
  }

  .cv-name {
    margin: 0;
    color: #111215;
    font-size: clamp(9px, 1.2vw, 12px);
    font-weight: 800;
    letter-spacing: -0.025em;
    line-height: 1.15;
  }

  .cv-role {
    margin: 0;
    color: #52525b;
    font-size: 8px;
    font-weight: 600;
  }

  .cv-lines {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6px 10px;
    margin-top: 2px;

    span {
      display: block;
      height: 3px;
      border-radius: 999px;
      background: rgba(21, 21, 21, 0.12);
    }

    span.strong {
      background: rgba(21, 21, 21, 0.28);
    }
  }

  ${BriefcaseTrigger}:hover &,
  ${BriefcaseTrigger}:active &,
  ${BriefcaseTrigger}[data-open="true"] & {
    transform: translateX(-50%) translateY(-6px) scale(1.015);
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    ${BriefcaseTrigger}:hover &,
    ${BriefcaseTrigger}[data-open="true"] & {
      transform: translateX(-50%);
    }
  }
`;

/* Frente da maleta em couro conhaque/café envelhecido com brilho tátil e costura caramelo */
export const BriefcaseFrontShell = styled.div`
  position: absolute;
  z-index: 3;
  left: 0;
  right: 0;
  bottom: 0;
  height: 62%;
  padding: 22px 20px 16px;
  border-radius: 14px 14px 22px 22px;
  background-color: #4f2a15;
  background-image:
    ${LEATHER_GRAIN_SVG},
    radial-gradient(ellipse at 28% 18%, rgba(224, 154, 98, 0.34) 0%, transparent 56%),
    radial-gradient(ellipse at 78% 84%, rgba(22, 9, 3, 0.55) 0%, transparent 60%),
    linear-gradient(176deg, #744022 0%, #552d16 42%, #391c0c 78%, #261207 100%);
  background-size: 48px 48px, 100% 100%, 100% 100%, 100% 100%;
  border: 1px solid #2b1509;
  box-shadow:
    inset 0 2px 3px rgba(242, 186, 136, 0.38),
    inset 0 -12px 22px rgba(18, 8, 3, 0.72),
    inset 6px 0 14px rgba(18, 8, 3, 0.35),
    inset -6px 0 14px rgba(18, 8, 3, 0.35),
    0 22px 38px -12px rgba(34, 15, 5, 0.52);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transform-origin: bottom center;
  transition:
    transform 360ms cubic-bezier(0.2, 0.8, 0.2, 1),
    box-shadow 360ms ease;
  pointer-events: none;

  /* Costura pespontada em tom caramelo claro nas bordas da maleta */
  &::before {
    content: "";
    position: absolute;
    inset: 14px 9px 9px;
    border-radius: 9px 9px 15px 15px;
    border: 1.5px dashed rgba(226, 180, 122, 0.72);
    filter: drop-shadow(0 1px 0 rgba(20, 8, 2, 0.75));
    pointer-events: none;
  }

  /* Reforço sutil nos cantos inferiores da maleta */
  &::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: 14px 14px 22px 22px;
    background:
      radial-gradient(circle at 0% 100%, rgba(30, 13, 4, 0.65) 0 34px, transparent 35px),
      radial-gradient(circle at 100% 100%, rgba(30, 13, 4, 0.65) 0 34px, transparent 35px);
    pointer-events: none;
  }

  ${BriefcaseTrigger}:hover &,
  ${BriefcaseTrigger}[data-open="true"] & {
    transform: rotateX(-8deg) translateY(2px);
    box-shadow:
      inset 0 2px 3px rgba(242, 186, 136, 0.45),
      inset 0 -12px 22px rgba(18, 8, 3, 0.72),
      0 26px 44px -14px rgba(34, 15, 5, 0.6);
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    ${BriefcaseTrigger}:hover &,
    ${BriefcaseTrigger}[data-open="true"] & {
      transform: none;
    }
  }
`;

/* Zíper metálico em tom latão / dourado envelhecido no topo da maleta */
export const ZipperBar = styled.div`
  position: absolute;
  top: 4px;
  left: 14px;
  right: 14px;
  height: 8px;
  border-radius: 999px;
  background:
    repeating-linear-gradient(
      90deg,
      #e6c373 0 2px,
      #8b6322 2px 3px,
      #251308 3px 5.5px
    );
  border-top: 1px solid rgba(255, 224, 155, 0.45);
  border-bottom: 1px solid #1c0d05;
  box-shadow:
    0 2px 4px rgba(15, 6, 2, 0.6),
    inset 0 1px 1px rgba(255, 240, 195, 0.3);
`;

export const ZipperSlider = styled.span`
  position: absolute;
  top: -3px;
  right: 16px;
  width: 15px;
  height: 13px;
  border-radius: 4px;
  background: linear-gradient(155deg, #f5dd99 0%, #c89b46 52%, #74501a 100%);
  border: 1px solid #3a2408;
  box-shadow:
    inset 0 1px 1px rgba(255, 247, 214, 0.8),
    0 2px 5px rgba(15, 6, 2, 0.65);
  transition: transform 320ms ease;

  /* Puxador alongado em latão envelhecido com detalhe de couro */
  &::after {
    content: "";
    position: absolute;
    top: 9px;
    left: 50%;
    width: 7px;
    height: 16px;
    transform: translateX(-50%) rotate(11deg);
    border-radius: 2px 2px 5px 5px;
    background: linear-gradient(180deg, #e7c26f 0%, #a57a2e 45%, #5b3319 46%, #391c0c 100%);
    border: 1px solid rgba(30, 14, 5, 0.85);
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.45);
  }

  ${BriefcaseTrigger}:hover &,
  ${BriefcaseTrigger}[data-open="true"] & {
    transform: translateX(4px);
  }
`;

/* Alça frontal alta e arredondada + abas costuradas + rebites e argolas em latão dourado */
export const FrontHandleAssembly = styled.div`
  position: relative;
  width: 46%;
  height: 44px;
  margin: -50px auto 0;
  pointer-events: none;

  .handle-arch {
    position: absolute;
    top: 0;
    left: 12%;
    right: 12%;
    height: 42px;
    border: 8px solid #63351b;
    border-bottom: none;
    border-radius: 999px 999px 0 0;
    box-shadow:
      inset 0 2px 2px rgba(242, 185, 134, 0.48),
      inset 0 -2px 3px rgba(22, 9, 3, 0.78),
      0 4px 8px rgba(22, 9, 3, 0.48);
  }

  /* Argola metálica em latão envelhecido */
  .ring {
    position: absolute;
    bottom: -5px;
    width: 16px;
    height: 12px;
    border-radius: 5px;
    border: 3px solid #cfa34e;
    background: #2b1509;
    box-shadow:
      inset 0 1px 1px rgba(255, 240, 195, 0.5),
      0 2px 5px rgba(15, 6, 2, 0.72);

    &.left {
      left: 9%;
    }

    &.right {
      right: 9%;
    }
  }

  /* Aba de couro costurada com rebite dourado */
  .strap-tab {
    position: absolute;
    bottom: -18px;
    width: 16px;
    height: 15px;
    border-radius: 3px 3px 6px 6px;
    background: linear-gradient(180deg, #68391e 0%, #442310 100%);
    border: 1px solid #2b1509;
    box-shadow: 0 2px 4px rgba(18, 8, 3, 0.65);

    /* Costura caramelo na aba */
    &::before {
      content: "";
      position: absolute;
      inset: 2px;
      border-radius: 1px 1px 4px 4px;
      border: 1px dashed rgba(226, 180, 122, 0.72);
    }

    /* Rebite em latão envelhecido */
    &::after {
      content: "";
      position: absolute;
      top: 50%;
      left: 50%;
      width: 6px;
      height: 6px;
      transform: translate(-50%, -50%);
      border-radius: 50%;
      background: radial-gradient(circle at 35% 32%, #f7e2a0 0%, #c89c46 58%, #6d4b16 100%);
      border: 0.5px solid #2b1509;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.65);
    }

    &.left {
      left: 9%;
    }

    &.right {
      right: 9%;
    }
  }

  @media (max-width: 430px) {
    height: 38px;
    margin-top: -44px;

    .handle-arch {
      height: 36px;
      border-width: 7px;
    }
  }
`;

/* Tiras verticais pespontadas em couro na frente da maleta */
export const VerticalLeatherStraps = styled.div`
  position: relative;
  display: flex;
  justify-content: space-between;
  padding: 0 13.5%;
  flex: 1;
  pointer-events: none;

  span {
    position: relative;
    width: 14px;
    height: 100%;
    background: linear-gradient(90deg, #5d3219 0%, #6d3c20 50%, #482511 100%);
    border-left: 1px solid rgba(240, 182, 132, 0.2);
    border-right: 1px solid rgba(22, 9, 3, 0.72);
    box-shadow: 0 0 6px rgba(18, 8, 3, 0.45);

    &::before {
      content: "";
      position: absolute;
      inset: 4px 3px;
      border-left: 1px dashed rgba(226, 180, 122, 0.58);
      border-right: 1px dashed rgba(226, 180, 122, 0.58);
    }
  }
`;

/* Gravação sutil em baixo-relevo (debossed) no couro */
export const BriefcaseFooterStamp = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 6px 4px 0;

  .deboss {
    font-family: 'Space Grotesk', monospace, sans-serif;
    font-size: 9.5px;
    font-weight: 700;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: rgba(24, 10, 4, 0.72);
    text-shadow:
      0 1px 0 rgba(214, 154, 102, 0.28),
      0 -1px 1px rgba(10, 4, 1, 0.7);
  }
`;

export const FolderHintText = styled.span`
  margin-bottom: 24px;
  font-family: 'Space Grotesk', monospace, sans-serif;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.04em;
  color: #71717a;
  line-height: 1.5;
`;

export const ButtonRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 12px;
  width: 100%;
  max-height: 0;
  overflow: hidden;
  opacity: 0;
  pointer-events: none;
  transform: translateY(8px);
  transition:
    max-height 380ms ease,
    opacity 240ms ease,
    transform 280ms ease;

  ${ResumeCard}:hover &,
  ${ResumeCard}:active &,
  ${ResumeCard}:focus-within &,
  ${BriefcaseTrigger}[data-open="true"] ~ & {
    max-height: 120px;
    opacity: 1;
    pointer-events: auto;
    transform: translateY(0);
  }

  @media (max-width: 600px) {
    flex-direction: column;
    width: 100%;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const DownloadBtn = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 44px;
  padding: 14px 30px;
  border-radius: 999px;
  background: #111215;
  color: #ffffff;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.01em;
  text-decoration: none;
  box-shadow: 0 10px 25px -8px rgba(0, 0, 0, 0.25);
  transition: all 0.25s ease;

  svg {
    transition: transform 0.25s ease;
    flex-shrink: 0;
  }

  &:hover {
    background: #27272a;
    transform: translateY(-2px);
    box-shadow: 0 16px 32px -8px rgba(0, 0, 0, 0.35);

    svg {
      transform: translateY(2px);
    }
  }

  &:focus-visible {
    outline: 2px solid var(--portfolio-focus-ring, #6d28d9);
    outline-offset: 3px;
  }

  @media (max-width: 600px) {
    width: 100%;
  }
`;

export const ViewOnlineBtn = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 44px;
  padding: 14px 26px;
  border-radius: 999px;
  background: var(--portfolio-paper-alt, #fafafa);
  color: #111215;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.01em;
  text-decoration: none;
  border: 1px solid rgba(0, 0, 0, 0.14);
  transition: all 0.25s ease;

  svg {
    transition: transform 0.25s ease;
    flex-shrink: 0;
  }

  &:hover {
    background: #ffffff;
    border-color: #111215;
    transform: translateY(-2px);

    svg {
      transform: translate(2px, -2px);
    }
  }

  &:focus-visible {
    outline: 2px solid var(--portfolio-focus-ring, #6d28d9);
    outline-offset: 3px;
  }

  @media (max-width: 600px) {
    width: 100%;
  }
`;

export const FormatBadge = styled.span`
  margin-top: 20px;
  font-family: 'Space Grotesk', monospace, sans-serif;
  font-size: 11px;
  font-weight: 600;
  color: #71717a;
  letter-spacing: 0.08em;
  text-transform: uppercase;
`;
