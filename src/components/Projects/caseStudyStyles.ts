import styled, { keyframes } from "styled-components";

const livePulse = keyframes`
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.45;
    transform: scale(0.86);
  }
`;

export const CaseStudyArticle = styled.article`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: clamp(48px, 6.5vw, 84px);
  padding: clamp(52px, 6vw, 88px) 0;
  border-top: 1px solid rgba(21, 21, 21, 0.16);
  scroll-margin-top: 88px;
  overflow-x: clip;

  &:last-child {
    border-bottom: 1px solid rgba(21, 21, 21, 0.16);
  }

  @media (max-width: 768px) {
    gap: 44px;
    padding: 44px 0 52px;
  }
`;

/* =========================================================
   SEÇÃO [1]: VISÃO GERAL & FICHA TÉCNICA (GRID INVERTIDO)
   ========================================================= */

export const SectionOneGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(250px, 0.78fr) minmax(0, 1.22fr);
  align-items: center;
  gap: clamp(32px, 5vw, 72px);

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 32px;
  }
`;

export const PhoneShowcaseCol = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-width: 0;
  padding: clamp(20px, 3vw, 32px);
  border-radius: 24px;
  border: 1px solid rgba(21, 21, 21, 0.08);
  background: linear-gradient(160deg, #f5f4f0 0%, #eceae3 100%);
`;

export const DarkPhoneMockup = styled.div`
  position: relative;
  width: min(100%, 268px);
  aspect-ratio: 9 / 19;
  padding: 10px;
  border-radius: 38px;
  background: linear-gradient(145deg, #2b2c31 0%, #0d0e11 45%, #232429 100%);
  border: 1px solid rgba(255, 255, 255, 0.22);
  box-shadow:
    0 28px 56px -14px rgba(17, 18, 21, 0.35),
    0 8px 20px -6px rgba(17, 18, 21, 0.2),
    inset 0 0 0 1px rgba(255, 255, 255, 0.08);

  @media (max-width: 430px) {
    width: min(100%, 242px);
    border-radius: 34px;
    padding: 9px;
  }
`;

export const PhoneDynamicIsland = styled.span`
  position: absolute;
  z-index: 3;
  top: 17px;
  left: 50%;
  width: 30%;
  height: 14px;
  border-radius: 999px;
  background: #070709;
  transform: translateX(-50%);
  pointer-events: none;
`;

export const PhoneScreenFrame = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: 28px;
  background: #141518;
  border: 1px solid rgba(0, 0, 0, 0.85);

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
  }
`;

export const FramedMobileCard = styled.div`
  position: relative;
  width: min(100%, 300px);
  aspect-ratio: 4 / 5;
  overflow: hidden;
  border-radius: 24px;
  background: #111215;
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow: 0 28px 52px -16px rgba(17, 18, 21, 0.38);

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
  }
`;

export const StageCaption = styled.span`
  margin-top: 14px;
  color: #555550;
  font-family: 'Space Grotesk', monospace, sans-serif;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
`;

export const OverviewCol = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
`;

export const SectionMarker = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  width: fit-content;
  margin-bottom: 14px;
  padding: 5px 11px;
  border-radius: 999px;
  border: 1px solid rgba(21, 21, 21, 0.14);
  background: #ffffff;
  color: #41413d;
  font-family: 'Space Grotesk', monospace, sans-serif;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
`;

export const ProjectHeading = styled.h3`
  margin: 0 0 12px;
  color: #151515;
  font-size: clamp(2.1rem, 4.4vw, 3.8rem);
  font-weight: 700;
  letter-spacing: -0.045em;
  line-height: 0.98;
  text-wrap: balance;
`;

export const ProjectPitch = styled.p`
  margin: 0 0 14px;
  color: #18181b;
  font-size: clamp(1.05rem, 1.55vw, 1.28rem);
  font-weight: 500;
  letter-spacing: -0.015em;
  line-height: 1.4;
`;

export const ProjectBody = styled.p`
  margin: 0 0 28px;
  max-width: 58ch;
  color: #52525b;
  font-size: clamp(14px, 1.15vw, 15.5px);
  line-height: 1.68;
`;

export const SpecTable = styled.dl`
  margin: 0;
  width: 100%;
  border-top: 1px solid rgba(21, 21, 21, 0.14);
`;

export const SpecRow = styled.div`
  display: grid;
  grid-template-columns: minmax(98px, 130px) minmax(0, 1fr);
  align-items: baseline;
  gap: 12px 20px;
  padding: 12px 0;
  border-bottom: 1px solid rgba(21, 21, 21, 0.1);

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
    gap: 4px;
    padding: 11px 0;
  }
`;

export const SpecTerm = styled.dt`
  color: #71717a;
  font-family: 'Space Grotesk', monospace, sans-serif;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
`;

export const SpecValue = styled.dd`
  margin: 0;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #18181b;
  font-size: 13.5px;
  font-weight: 500;
  line-height: 1.5;
  overflow-wrap: anywhere;

  &[data-status="true"] {
    font-weight: 600;
    color: #111215;
  }
`;

export const StatusDot = styled.span`
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #10b981;
  box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.18);
  flex-shrink: 0;
  animation: ${livePulse} 2.4s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

/* =========================================================
   SEÇÃO [2]: TESE, FLUXO & MULTIPAINÉIS
   ========================================================= */

export const SectionTwoGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(260px, 0.85fr);
  align-items: center;
  gap: clamp(32px, 5vw, 68px);

  @media (max-width: 960px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 32px;
  }
`;

export const MosaicCol = styled.div`
  position: relative;
  min-width: 0;
  padding: 16px 0 44px;

  @media (max-width: 767px) {
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
`;

export const MosaicDesktopCard = styled.figure`
  position: relative;
  margin: 0;
  width: 90%;
  margin-left: auto;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid rgba(21, 21, 21, 0.14);
  background: #ffffff;
  box-shadow: 0 24px 52px -18px rgba(17, 18, 21, 0.22);

  .browser-chrome {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 9px 14px;
    border-bottom: 1px solid rgba(21, 21, 21, 0.08);
    background: #f5f4f0;
  }

  .dots {
    display: inline-flex;
    gap: 5px;

    span {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: rgba(21, 21, 21, 0.25);
    }
  }

  .chip-label {
    font-family: 'Space Grotesk', monospace, sans-serif;
    font-size: 9.5px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #52525b;
  }

  .screen-wrap {
    width: 100%;
    aspect-ratio: 16 / 10;
    overflow: hidden;
    background: #fafafa;

    img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center top;
    }
  }

  @media (max-width: 767px) {
    width: 100%;
    margin-left: 0;
  }
`;

export const MosaicSecondaryGrid = styled.div`
  @media (max-width: 767px) {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
    align-items: stretch;
    width: 100%;
    min-width: 0;
  }
`;

export const MosaicTabletCard = styled.figure`
  position: absolute;
  z-index: 2;
  left: 0;
  bottom: 0;
  width: 48%;
  min-width: 0;
  margin: 0;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid rgba(21, 21, 21, 0.16);
  background: #ffffff;
  box-shadow: 0 22px 44px -12px rgba(17, 18, 21, 0.26);

  .screen-wrap {
    width: 100%;
    aspect-ratio: 16 / 10;
    overflow: hidden;
    background: #f4f3ef;

    img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: var(--tablet-focus, 50% 82%);
      transform: scale(var(--tablet-zoom, 1.38));
      transform-origin: var(--tablet-focus, 50% 82%);
    }
  }

  figcaption {
    padding: 8px 10px;
    border-top: 1px solid rgba(21, 21, 21, 0.08);
    background: #ffffff;
    font-family: 'Space Grotesk', monospace, sans-serif;
    font-size: 9.5px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: #3f3f46;
    line-height: 1.35;
    overflow-wrap: anywhere;
  }

  @media (max-width: 767px) {
    position: relative;
    left: auto;
    bottom: auto;
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;

    .screen-wrap {
      span:first-child {
        font-size: 8px;
      }

      span:last-child {
        font-size: 10px;
        line-height: 1.3;
        padding: 0 8px;
      }
    }
  }
`;

export const MosaicMobileCard = styled.figure`
  position: absolute;
  z-index: 3;
  right: 3%;
  bottom: 6px;
  width: 24%;
  min-width: 0;
  margin: 0;
  padding: 5px;
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.35);
  background: #141518;
  box-shadow: 0 24px 44px -10px rgba(17, 18, 21, 0.42);
  overflow: hidden;

  .screen-wrap {
    width: 100%;
    aspect-ratio: 9 / 17.5;
    overflow: hidden;
    border-radius: 15px;
    background: #0d0e11;

    img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center top;
    }
  }

  figcaption {
    display: none;
  }

  @media (max-width: 767px) {
    position: relative;
    right: auto;
    bottom: auto;
    width: 100%;
    padding: 0;
    border-radius: 14px;
    border: 1px solid rgba(21, 21, 21, 0.16);
    background: #ffffff;
    box-shadow: 0 22px 44px -12px rgba(17, 18, 21, 0.22);
    display: flex;
    flex-direction: column;
    justify-content: space-between;

    .screen-wrap {
      aspect-ratio: 16 / 10;
      border-radius: 0;
      background: #141518;

      span:first-child {
        font-size: 8px;
      }

      span:last-child {
        font-size: 10px;
        line-height: 1.3;
        padding: 0 8px;
      }
    }

    figcaption {
      display: block;
      padding: 8px 10px;
      border-top: 1px solid rgba(21, 21, 21, 0.08);
      background: #ffffff;
      font-family: 'Space Grotesk', monospace, sans-serif;
      font-size: 9.5px;
      font-weight: 600;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: #3f3f46;
      line-height: 1.35;
      overflow-wrap: anywhere;
    }
  }
`;

export const ThesisCol = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
`;

export const SubSectionTitle = styled.h4`
  margin: 0 0 12px;
  color: #151515;
  font-size: clamp(1.5rem, 2.5vw, 2.05rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.15;
`;

export const SubSectionBody = styled.p`
  margin: 0 0 22px;
  color: #52525b;
  font-size: 14.5px;
  line-height: 1.68;
`;

export const PillarsList = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
`;

export const PillarMiniCard = styled.div`
  display: grid;
  grid-template-columns: 36px minmax(0, 1fr);
  align-items: start;
  gap: 12px;
  padding: 13px 15px;
  border-radius: 12px;
  border: 1px solid rgba(21, 21, 21, 0.1);
  background: #ffffff;
  transition: border-color 220ms ease, transform 220ms ease;

  &:hover {
    border-color: rgba(109, 40, 217, 0.35);
    transform: translateX(3px);
  }

  .icon-box {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    border-radius: 9px;
    border: 1px solid rgba(21, 21, 21, 0.1);
    background: #fafafa;
    color: var(--portfolio-accent-strong, #6d28d9);
    flex-shrink: 0;
  }

  h5 {
    margin: 0 0 3px;
    color: #18181b;
    font-size: 13.5px;
    font-weight: 700;
    letter-spacing: -0.01em;
  }

  p {
    margin: 0;
    color: #52525b;
    font-size: 12.5px;
    line-height: 1.5;
  }
`;

/* =========================================================
   SEÇÃO [3]: SEGURANÇA, CUIDADOS & COMERCIAL
   ========================================================= */

export const SectionThreeContainer = styled.div`
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(290px, 1fr);
  align-items: center;
  gap: clamp(28px, 4.5vw, 56px);
  padding-top: clamp(32px, 4vw, 48px);
  border-top: 1px dashed rgba(21, 21, 21, 0.16);

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 28px;
  }
`;

export const CareCol = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;

  p {
    margin: 0;
    max-width: 56ch;
    color: #52525b;
    font-size: 14.5px;
    line-height: 1.7;
  }
`;

export const CommercialCard = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 18px;
  border-radius: 20px;
  background: #111215;
  color: #f4f4f5;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 28px 56px -20px rgba(17, 18, 21, 0.35);

  @media (max-width: 480px) {
    padding: 14px;
    border-radius: 18px;
  }
`;

export const LiveThumbFrame = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9.5;
  overflow: hidden;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: #1c1d22;

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
    transition: transform 500ms cubic-bezier(0.2, 0.7, 0.2, 1);
  }

  ${CommercialCard}:hover & img {
    transform: scale(1.025);
  }

  .live-pill {
    position: absolute;
    top: 10px;
    left: 10px;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 5px 10px;
    border-radius: 999px;
    background: rgba(17, 18, 21, 0.82);
    backdrop-filter: blur(8px);
    border: 1px solid rgba(255, 255, 255, 0.16);
    color: #f4f4f5;
    font-family: 'Space Grotesk', monospace, sans-serif;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;

    &[data-placeholder="true"] {
      color: #e4e4e7;
      border-color: rgba(255, 255, 255, 0.2);
    }
  }

  .seal-corner {
    position: absolute;
    right: 10px;
    bottom: 10px;
    z-index: 2;
  }
`;

export const CommercialFooter = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;

  @media (max-width: 480px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

export const LiveCtaButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 44px;
  padding: 0 20px;
  border-radius: 999px;
  background: #ffffff;
  color: #111215;
  font-size: 13.5px;
  font-weight: 700;
  letter-spacing: -0.01em;
  text-decoration: none;
  transition:
    background-color 200ms ease,
    color 200ms ease,
    transform 200ms ease;

  svg {
    transition: transform 200ms ease;
    flex-shrink: 0;
  }

  &:hover {
    background: var(--portfolio-accent-soft, #a78bfa);
    color: #0b0b0e;
    transform: translateY(-1px);

    svg {
      transform: translate(2px, -2px);
    }
  }

  &:focus-visible {
    outline: 2px solid var(--portfolio-focus-on-dark, #a78bfa);
    outline-offset: 3px;
  }
`;

export const PrivateRepoNote = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  color: #a1a1aa;
  font-family: 'Space Grotesk', monospace, sans-serif;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.04em;
`;

export const ReservedStatus = styled.span`
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: #d4d4d8;
  font-family: 'Space Grotesk', monospace, sans-serif;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.04em;
  line-height: 1.5;
`;

export const MobileShowcaseBlock = styled.figure`
  width: 100%;
  min-width: 0;
  margin: 32px 0 0;
  padding: 0;

  @media (min-width: 768px) {
    margin-top: 40px;
  }
`;

export const MobileShowcaseHeading = styled.figcaption`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 6px 12px;
  margin-bottom: 14px;

  span {
    color: #52525b;
    font: 700 10px 'Space Grotesk', monospace, sans-serif;
    letter-spacing: .12em;
  }

  p {
    margin: 0;
    color: #52525b;
    font-size: 13px;
    line-height: 1.5;
  }
`;

export const MobileShowcaseFrame = styled.div`
  position: relative;
  width: 100%;
  height: 360px;
  overflow: hidden;
  border: 1px solid rgba(21, 21, 21, 0.1);
  border-radius: 18px;
  background: #f4f3ef;
  box-shadow: 0 20px 44px -18px rgba(17, 18, 21, 0.16);

  @media (min-width: 640px) { height: 440px; }
  @media (min-width: 768px) { height: 520px; }
  @media (min-width: 1024px) { height: 580px; }

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
  }
`;
