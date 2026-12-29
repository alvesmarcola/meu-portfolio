import styled, { keyframes } from "styled-components";

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(14px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const statusPulse = keyframes`
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.55;
    transform: scale(0.85);
  }
`;

export const HeroSection = styled.header`
  position: relative;
  isolation: isolate;
  width: 100%;
  min-height: 100vh;
  min-height: 100svh;
  overflow-x: clip;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 78px 16px 32px;
  background-color: #0c0f16;
  background-image:
    radial-gradient(ellipse 75% 50% at 50% 62%, rgba(56, 189, 248, 0.08), transparent 70%),
    linear-gradient(to right, #161b24 1px, transparent 1px),
    linear-gradient(to bottom, #161b24 1px, transparent 1px);
  background-size: 100% 100%, 56px 56px, 56px 56px;
  color: #f8fafc;

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at 50% 50%, transparent 45%, rgba(6, 8, 13, 0.65) 100%);
    pointer-events: none;
    z-index: 0;
  }

  @media (min-width: 640px) {
    padding: 88px 24px 40px;
  }

  @media (min-width: 1024px) {
    padding: 92px 24px 44px;
  }

  @media (prefers-reduced-motion: reduce) {
    * {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }
`;

export const HeroInner = styled.div`
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 1180px;
  min-width: 0;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 14px;

  @media (min-width: 640px) {
    gap: 18px;
  }
`;

export const HeroCopyBlock = styled.div`
  width: 100%;
  max-width: 740px;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  animation: ${fadeIn} 0.7s ease both;
`;

export const Eyebrow = styled.span`
  display: inline-block;
  margin-bottom: 10px;
  color: #8b95a7;
  font-family: 'Space Grotesk', monospace, sans-serif;
  font-size: clamp(10px, 1.1vw, 11.5px);
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  overflow-wrap: anywhere;
`;

export const MainTitle = styled.h1`
  margin: 0 0 12px;
  color: #f8fafc;
  font-size: clamp(2.25rem, 5.8vw, 4.35rem);
  font-weight: 800;
  line-height: 0.98;
  letter-spacing: -0.045em;
  text-wrap: balance;
  max-width: 100%;
  overflow-wrap: anywhere;

  span.accent {
    color: #60a5fa;
  }

  @media (max-width: 375px) {
    font-size: 2.15rem;
  }
`;

export const HeroSubtitle = styled.p`
  margin: 0 0 6px;
  max-width: 58ch;
  color: #e2e8f0;
  font-size: clamp(0.95rem, 1.45vw, 1.12rem);
  font-weight: 600;
  line-height: 1.4;
  letter-spacing: -0.01em;
`;

export const HeroComplement = styled.p`
  margin: 0 0 18px;
  max-width: 60ch;
  color: #94a3b8;
  font-size: clamp(0.85rem, 1.18vw, 0.96rem);
  font-weight: 400;
  line-height: 1.5;
`;

export const ButtonGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: 100%;
  margin-bottom: 14px;

  @media (max-width: 480px) {
    flex-direction: column;
    align-items: stretch;
    max-width: 320px;
  }
`;

export const PrimaryButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  min-height: 44px;
  padding: 11px 22px;
  border-radius: 12px;
  border: 1px solid rgba(56, 189, 248, 0.72);
  background: linear-gradient(180deg, rgba(16, 42, 67, 0.92) 0%, rgba(12, 26, 46, 0.96) 100%);
  box-shadow:
    0 0 24px -6px rgba(56, 189, 248, 0.35),
    inset 0 1px 0 rgba(186, 230, 253, 0.2);
  color: #f8fafc;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -0.01em;
  text-decoration: none;
  transition:
    transform 220ms ease,
    border-color 220ms ease,
    box-shadow 220ms ease;

  svg {
    transition: transform 200ms ease;
    flex-shrink: 0;
  }

  &:hover {
    transform: translateY(-2px);
    border-color: #7dd3fc;
    box-shadow:
      0 8px 28px -6px rgba(56, 189, 248, 0.48),
      inset 0 1px 0 rgba(186, 230, 253, 0.3);

    svg {
      transform: translateX(3px);
    }
  }

  &:focus-visible {
    outline: 2px solid #38bdf8;
    outline-offset: 3px;
  }
`;

export const SecondaryButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 44px;
  padding: 11px 20px;
  border-radius: 12px;
  border: 1px solid rgba(148, 163, 184, 0.26);
  background: rgba(18, 24, 36, 0.84);
  color: #e2e8f0;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -0.01em;
  text-decoration: none;
  transition:
    transform 220ms ease,
    border-color 220ms ease,
    background-color 220ms ease;

  svg {
    color: #94a3b8;
    flex-shrink: 0;
  }

  &:hover {
    transform: translateY(-2px);
    border-color: rgba(148, 163, 184, 0.5);
    background: rgba(26, 34, 50, 0.92);
  }

  &:focus-visible {
    outline: 2px solid #38bdf8;
    outline-offset: 3px;
  }
`;

export const MetaStrip = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 6px 14px;
  min-width: 0;
  color: #94a3b8;
  font-size: 12px;
  line-height: 1.45;

  .divider {
    color: rgba(148, 163, 184, 0.35);

    @media (max-width: 440px) {
      display: none;
    }
  }

  .meta-item {
    display: inline-flex;
    align-items: center;
    gap: 7px;
  }

  .spark {
    color: #64748b;
    font-size: 11px;
  }

  .status-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #22c55e;
    box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.2);
    animation: ${statusPulse} 2.4s ease-in-out infinite;
    flex-shrink: 0;
  }
`;

export const DioramaWrapper = styled.div`
  width: 100%;
  min-width: 0;
  display: flex;
  justify-content: center;
  animation: ${fadeIn} 0.9s ease 0.12s both;
`;
