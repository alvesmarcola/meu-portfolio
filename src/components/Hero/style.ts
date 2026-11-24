import styled, { keyframes } from "styled-components";

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
`;

export const HeroSection = styled.header`
  isolation: isolate;
  position: relative;
  display: flex;
  width: 100%;
  min-height: 100vh;
  min-height: 100svh;
  overflow: hidden;
  padding: 130px 48px 50px;
  background: var(--portfolio-ink, #0b0b0e);
  color: #f4f4f5;

  &::after {
    position: absolute;
    z-index: 3;
    right: 0;
    bottom: 0;
    left: 0;
    height: 1px;
    content: "";
    background: linear-gradient(90deg, transparent, var(--portfolio-accent-border), transparent);
    pointer-events: none;
  }

  @media (prefers-reduced-motion: reduce) {
    * {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }

  @media (max-width: 768px) {
    min-height: 100svh;
    padding: 105px 20px 40px;
  }
`;

export const HeroInner = styled.div`
  position: relative;
  z-index: 2;
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: space-between;
  width: 100%;
  max-width: 1440px;
  margin: 0 auto;
  pointer-events: none;
`;

export const TopMeta = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  width: 100%;
  padding-bottom: 24px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
  color: #a1a1aa;
  font-family: 'Space Grotesk', monospace, sans-serif;
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  animation: ${fadeIn} 0.8s ease both;

  span.status {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: #f4f4f5;
    font-weight: 600;

    &::before {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--portfolio-accent-soft);
      box-shadow: 0 0 0 3px var(--portfolio-accent-glow);
      content: "";
    }
  }

  @media (max-width: 640px) {
    span.location { display: none; }
    font-size: 9px;
    letter-spacing: 0.05em;
  }
`;

export const HeroMain = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: min(68%, 850px);
  padding: 44px 0 54px;
  background: radial-gradient(
    ellipse 105% 115% at 26% 50%,
    rgba(9, 9, 11, 0.96) 0%,
    rgba(9, 9, 11, 0.78) 56%,
    rgba(9, 9, 11, 0) 100%
  );
  animation: ${fadeIn} 1s ease 0.15s both;

  @media (max-width: 768px) {
    width: 100%;
    padding: 42px 0 34px;
  }
`;

export const SubHeading = styled.span`
  display: block;
  margin-bottom: 18px;
  color: #b6b6bf;
  font-family: 'Space Grotesk', monospace, sans-serif;
  font-size: clamp(12px, 1.4vw, 14px);
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
`;

export const MainTitle = styled.h1`
  margin: 0 0 24px;
  color: #f4f4f5;
  font-size: clamp(44px, 7.4vw, 104px);
  font-weight: 800;
  line-height: 0.96;
  letter-spacing: -0.055em;
  text-transform: uppercase;
  text-wrap: balance;

  span.light {
    color: #aeb1bb;
    font-weight: 300;
  }

  @media (max-width: 768px) {
    max-width: 720px;
    font-size: clamp(42px, 10.8vw, 72px);
    line-height: 1;
    margin-bottom: 20px;
  }

  @media (max-width: 360px) {
    font-size: clamp(34px, 10.6vw, 38px);
  }
`;

export const HeroDescription = styled.p`
  max-width: 570px;
  margin: 0 0 34px;
  color: #c4c4cc;
  font-size: clamp(15px, 1.6vw, 18px);
  font-weight: 400;
  line-height: 1.65;

  @media (max-width: 768px) {
    max-width: 480px;
    margin-bottom: 28px;
  }
`;

export const ButtonGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
  pointer-events: auto;

  @media (max-width: 500px) {
    flex-direction: column;
    align-items: stretch;
    width: min(100%, 360px);
  }
`;

export const PrimaryButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 16px 28px;
  border: 1px solid #f4f4f5;
  border-radius: 999px;
  background: #f4f4f5;
  box-shadow: 0 10px 30px -12px rgba(255, 255, 255, 0.25);
  color: #111215;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.02em;
  text-decoration: none;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);

  svg { transition: transform 0.25s ease; }

  &:hover {
    transform: translateY(-2px);
    border-color: var(--portfolio-accent-soft);
    background: var(--portfolio-accent-soft);
    box-shadow: 0 16px 35px -12px var(--portfolio-accent-glow);
    svg { transform: translateY(2px); }
  }

  &:active { transform: translateY(0); }
  &:focus-visible { outline: 2px solid var(--portfolio-focus-on-dark); outline-offset: 4px; }
`;

export const SecondaryButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 16px 25px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 999px;
  background: rgba(9, 9, 11, 0.45);
  color: #f4f4f5;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.02em;
  text-decoration: none;
  transition: all 0.3s ease;

  svg { transition: transform 0.25s ease; }

  &:hover {
    transform: translateY(-2px);
    border-color: var(--portfolio-accent-border);
    background: var(--portfolio-accent-glow);
    svg { transform: translate(2px, -2px); }
  }

  &:active { transform: translateY(0); }
  &:focus-visible { outline: 2px solid var(--portfolio-focus-on-dark); outline-offset: 4px; }
`;

export const BottomMeta = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px;
  width: min(100%, 900px);
  padding-top: 24px;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  animation: ${fadeIn} 1.2s ease 0.3s both;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 18px;
  }

  @media (max-width: 500px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px 12px;
  }
`;

export const MetaBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;

  span.label {
    color: #85858e;
    font-family: 'Space Grotesk', monospace, sans-serif;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }

  span.value {
    overflow-wrap: anywhere;
    color: #e4e4e7;
    font-size: 13px;
    font-weight: 600;
    letter-spacing: -0.01em;
  }
`;

export const LiquidChromeLayer = styled.div`
  position: absolute;
  z-index: 1;
  top: 8%;
  bottom: 4%;
  right: -5%;
  width: min(67vw, 980px);
  pointer-events: none;

  .liquid-chrome-scene {
    position: relative;
    width: 100%;
    height: 100%;
    pointer-events: auto;
    touch-action: pan-y;
  }

  canvas,
  .liquid-chrome-fallback {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }

  canvas {
    display: block;
    cursor: grab;
    opacity: 1;
    touch-action: pan-y;
    transition: opacity 0.35s ease;
  }

  canvas.is-hidden { opacity: 0; }

  canvas:active { cursor: grabbing; }

  .liquid-chrome-fallback {
    overflow: visible;
    opacity: 1;
    transition: opacity 0.8s ease;
  }

  .liquid-chrome-fallback.is-hidden { opacity: 0; }

  .interaction-hint {
    position: absolute;
    right: 10%;
    bottom: 13%;
    color: rgba(244, 244, 245, 0.58);
    font-family: 'Space Grotesk', monospace, sans-serif;
    font-size: 9px;
    letter-spacing: 0.16em;
    pointer-events: none;
  }

  @media (max-width: 900px) {
    right: -16%;
    width: 73vw;
    opacity: 0.82;
  }

  @media (max-width: 768px) {
    top: 23%;
    bottom: 19%;
    right: -29%;
    width: 112vw;
    opacity: 0.62;

    .interaction-hint { display: none; }
  }

  @media (max-width: 480px) {
    top: 25%;
    bottom: 17%;
    right: -42%;
    width: 138vw;
    opacity: 0.48;
  }

  @media (prefers-reduced-motion: reduce) {
    .liquid-chrome-fallback { transition: none; }
  }
`;
