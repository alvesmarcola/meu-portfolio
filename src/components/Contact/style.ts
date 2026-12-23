import styled, { keyframes } from "styled-components";

const nokiaVibrate = keyframes`
  0% { transform: rotate(-6deg) translate3d(0, 0, 0); }
  20% { transform: rotate(-4deg) translate3d(-1.5px, -1px, 0); }
  40% { transform: rotate(-7.5deg) translate3d(1.5px, 1px, 0); }
  60% { transform: rotate(-4.5deg) translate3d(-1px, 1px, 0); }
  80% { transform: rotate(-7deg) translate3d(1px, -1px, 0); }
  100% { transform: rotate(-5deg) translate3d(0, 0, 0); }
`;

export const ContactSection = styled.section`
  width: 100%;
  overflow-x: clip;
  padding: clamp(72px, 9vw, 128px) 48px clamp(64px, 8vw, 108px);
  background: var(--portfolio-paper, #ffffff);
  color: var(--portfolio-text, #111215);
  border-top: 1px solid rgba(0, 0, 0, 0.08);

  @media (max-width: 768px) {
    padding: 64px 20px 56px;
  }
`;

export const ContactInner = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`;

export const SectionTag = styled.span`
  font-family: 'Space Grotesk', monospace, sans-serif;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #71717a;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    margin-bottom: 18px;
  }
`;

export const EditorialComposition = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`;

export const MainHeadline = styled.h2`
  margin: 0;
  max-width: 16ch;
  font-size: clamp(1.75rem, 6vw, 4.5rem);
  font-weight: 800;
  letter-spacing: -0.04em;
  line-height: 0.98;
  text-transform: uppercase;
  color: var(--portfolio-text, #111215);
  text-wrap: balance;
`;

export const EditorialBridge = styled.p`
  margin: 18px 0 0;
  font-family: Georgia, "Times New Roman", serif;
  font-style: italic;
  font-weight: 400;
  font-size: clamp(1.2rem, 2.6vw, 2.1rem);
  line-height: 1.25;
  color: #52525b;

  @media (min-width: 768px) {
    position: relative;
    z-index: 2;
    margin-top: 22px;
    margin-bottom: -14px;
  }
`;

export const NokiaStage = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  margin: 20px 0 16px;
  background: transparent;

  @media (min-width: 768px) {
    margin: 6px 0 4px;
  }
`;

export const NokiaFrame = styled.div`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 6px;
  background: transparent;
  transform: rotate(-6deg);
  transition: transform 280ms cubic-bezier(0.2, 0.8, 0.2, 1);

  &:hover {
    transform: rotate(-4deg) scale(1.03);
    animation: ${nokiaVibrate} 0.45s ease-in-out;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    &:hover {
      transform: rotate(-6deg);
      animation: none;
    }
  }
`;

export const NokiaImage = styled.img`
  display: block;
  width: 9rem;
  height: auto;
  max-width: 100%;
  background: transparent;
  filter: grayscale(100%) contrast(1.22);
  user-select: none;
  pointer-events: none;

  @media (min-width: 640px) {
    width: 12rem;
  }

  @media (min-width: 768px) {
    width: 14rem;
  }

  @media (min-width: 1024px) {
    width: 16rem;
  }
`;

export const CalloutHeading = styled.p`
  margin: 0;
  font-size: clamp(1.5rem, 4.8vw, 3.4rem);
  font-weight: 800;
  letter-spacing: -0.035em;
  line-height: 1.02;
  text-transform: uppercase;
  color: var(--portfolio-text, #111215);

  span.asterisk {
    color: var(--portfolio-accent-strong, #6d28d9);
    font-weight: 700;
  }

  @media (min-width: 768px) {
    position: relative;
    z-index: 2;
    margin-top: -12px;
    text-shadow: 0 2px 18px rgba(255, 255, 255, 0.92);
  }
`;

export const ChannelsWrapper = styled.div`
  width: 100%;
  max-width: 760px;
  margin-top: 40px;
  padding-top: 32px;
  border-top: 1px solid rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;

  @media (max-width: 640px) {
    margin-top: 32px;
    padding-top: 26px;
  }
`;

export const ChannelsRow = styled.div`
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 12px;

  @media (max-width: 639px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

export const EmailCluster = styled.div`
  display: inline-flex;
  align-items: stretch;
  min-height: 44px;
  max-width: 100%;
  border-radius: 999px;
  background: var(--portfolio-text, #111215);
  color: #ffffff;
  border: 1px solid var(--portfolio-text, #111215);
  box-shadow: 0 10px 24px -10px rgba(0, 0, 0, 0.3);
  overflow: hidden;
  transition: transform 220ms ease, box-shadow 220ms ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 14px 28px -10px rgba(0, 0, 0, 0.36);
  }

  @media (max-width: 639px) {
    width: 100%;
    justify-content: space-between;
  }
`;

export const EmailActionLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  min-width: 0;
  padding: 0 16px 0 18px;
  color: #ffffff;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -0.01em;
  text-decoration: none;
  overflow-wrap: anywhere;
  transition: background-color 200ms ease;

  svg {
    flex-shrink: 0;
  }

  &:hover {
    background: #27272a;
  }

  &:focus-visible {
    outline: 2px solid var(--portfolio-focus-on-dark, #a78bfa);
    outline-offset: -3px;
    border-radius: 999px 0 0 999px;
  }

  @media (max-width: 639px) {
    flex: 1;
    font-size: 13px;
    padding: 0 12px 0 14px;
  }
`;

export const CopyEmailButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 44px;
  padding: 0 16px 0 14px;
  flex-shrink: 0;
  border-left: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(255, 255, 255, 0.06);
  color: #e4e4e7;
  font-family: 'Space Grotesk', monospace, sans-serif;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  cursor: pointer;
  transition: background-color 200ms ease, color 200ms ease;

  &[data-copied="true"] {
    background: var(--portfolio-accent-strong, #6d28d9);
    color: #ffffff;
  }

  &:hover:not([data-copied="true"]) {
    background: rgba(255, 255, 255, 0.16);
    color: #ffffff;
  }

  &:focus-visible {
    outline: 2px solid var(--portfolio-focus-on-dark, #a78bfa);
    outline-offset: -3px;
    border-radius: 0 999px 999px 0;
  }

  @media (max-width: 639px) {
    padding: 0 14px 0 12px;
    font-size: 11px;
  }
`;

export const SocialLinksGroup = styled.div`
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 12px;

  @media (max-width: 639px) {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    width: 100%;
    gap: 12px;
  }
`;

export const SocialChannelLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 44px;
  padding: 0 18px;
  border-radius: 999px;
  border: 1px solid rgba(0, 0, 0, 0.12);
  background: var(--portfolio-paper-alt, #fafafa);
  color: var(--portfolio-text, #111215);
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  transition:
    transform 220ms ease,
    border-color 220ms ease,
    background-color 220ms ease;

  svg.arrow {
    color: #71717a;
    transition: transform 200ms ease, color 200ms ease;
    flex-shrink: 0;
  }

  &:hover {
    transform: translateY(-2px);
    border-color: rgba(0, 0, 0, 0.28);
    background: var(--portfolio-paper, #ffffff);

    svg.arrow {
      color: var(--portfolio-text, #111215);
      transform: translate(2px, -2px);
    }
  }

  &:focus-visible {
    outline: 2px solid var(--portfolio-focus-ring, #6d28d9);
    outline-offset: 3px;
  }
`;

export const ClosingMeta = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  max-width: 52ch;
  color: #52525b;
  font-size: 13px;
  line-height: 1.55;

  p {
    margin: 0;
  }

  span.location {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    font-family: 'Space Grotesk', monospace, sans-serif;
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: #71717a;
  }
`;
