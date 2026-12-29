import styled from "styled-components";

export const ProjectsSection = styled.section`
  scroll-margin-top: 88px;
  position: relative;
  isolation: isolate;
  width: 100%;
  overflow: hidden;
  padding: clamp(88px, 10vw, 150px) 48px 80px;
  background: var(--portfolio-paper-alt, #fbfbfa);
  color: var(--portfolio-surface-dark, #151515);

  @media (max-width: 768px) {
    padding: 80px 20px 50px;
  }

  @media (prefers-reduced-motion: reduce) {
    &,
    & * {
      scroll-behavior: auto !important;
      transition-duration: 0.01ms !important;
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
    }
  }
`;

export const ProjectsInner = styled.div`
  position: relative;
  max-width: 1440px;
  margin: 0 auto;
`;

export const SectionHeader = styled.header`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(220px, 0.48fr);
  align-items: end;
  gap: 28px 9vw;
  margin-bottom: clamp(64px, 9vw, 120px);

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 18px;
    margin-bottom: 55px;
  }
`;

export const SectionTag = styled.span`
  grid-column: 1 / -1;
  color: #777773;
  font-family: 'Space Grotesk', monospace, sans-serif;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
`;

export const SectionTitle = styled.h2`
  margin: 0;
  color: #181818;
  font-size: clamp(48px, 8.8vw, 120px);
  font-weight: 500;
  letter-spacing: -0.075em;
  line-height: 0.86;
  text-transform: uppercase;
  text-wrap: balance;

  @media (max-width: 768px) {
    font-size: clamp(44px, 12.8vw, 74px);
    line-height: 0.94;
  }
`;

export const SectionSubtitle = styled.p`
  max-width: 440px;
  margin: 0 0 2px;
  color: #747470;
  font-size: clamp(14px, 1.3vw, 16px);
  line-height: 1.7;

  @media (max-width: 768px) {
    max-width: 38ch;
    font-size: 14px;
  }
`;

export const ProjectsList = styled.div`
  position: relative;

  &::before {
    position: absolute;
    z-index: -1;
    inset: 0;
    background-image: linear-gradient(
      90deg,
      transparent calc(25% - 0.5px),
      rgba(21, 21, 21, 0.055) calc(25% - 0.5px),
      rgba(21, 21, 21, 0.055) calc(25% + 0.5px),
      transparent calc(25% + 0.5px),
      transparent calc(50% - 0.5px),
      rgba(21, 21, 21, 0.055) calc(50% - 0.5px),
      rgba(21, 21, 21, 0.055) calc(50% + 0.5px),
      transparent calc(50% + 0.5px),
      transparent calc(75% - 0.5px),
      rgba(21, 21, 21, 0.055) calc(75% - 0.5px),
      rgba(21, 21, 21, 0.055) calc(75% + 0.5px),
      transparent calc(75% + 0.5px)
    );
    content: "";
    pointer-events: none;
  }
`;
