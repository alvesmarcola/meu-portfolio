import styled from "styled-components";

export const SkillsSection = styled.section`
  position: relative;
  isolation: isolate;
  width: 100%;
  overflow: hidden;
  scroll-margin-top: 84px;
  padding: clamp(88px, 10vw, 144px) 48px;
  background: var(--portfolio-ink);
  color: #f4f4f5;

  @media (max-width: 768px) { padding: 78px 20px 84px; }
  @media (max-width: 360px) { padding-inline: 16px; }

  @media (prefers-reduced-motion: reduce) {
    &, & * { scroll-behavior: auto !important; }
  }
`;

export const ChromeOrnament = styled.div`
  position: absolute;
  z-index: 0;
  top: 115px;
  right: -3%;
  width: min(54vw, 760px);
  height: min(48vw, 640px);
  opacity: 0.44;
  pointer-events: none;
  perspective: 1000px;

  .liquid-chrome-scene { position: relative; width: 100%; height: 100%; }
  canvas, .liquid-chrome-fallback { position: absolute; inset: 0; width: 100%; height: 100%; }
  canvas { display: block; opacity: 1; pointer-events: auto; }
  canvas.is-hidden, .liquid-chrome-fallback.is-hidden { opacity: 0; }
  .liquid-chrome-fallback { opacity: 1; transition: opacity 500ms ease; }

  @media (max-width: 768px) {
    top: 170px;
    right: -24%;
    width: 96vw;
    height: 560px;
    opacity: 0.24;
    canvas { pointer-events: none; }
  }

  @media (max-width: 480px) {
    top: 200px;
    right: -38%;
    width: 124vw;
    height: 490px;
    opacity: 0.16;
  }

  @media (prefers-reduced-motion: reduce) { .liquid-chrome-fallback { transition: none; } }
`;

export const SkillsInner = styled.div`
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 1440px;
  margin: 0 auto;
`;

export const SectionHeader = styled.header`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 18px;
  margin-bottom: clamp(38px, 6vw, 72px);
  padding-bottom: 30px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
`;

export const SectionTag = styled.span`
  color: var(--portfolio-accent-soft);
  font-family: 'Space Grotesk', monospace, sans-serif;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
`;

export const SectionTitle = styled.h2`
  max-width: 1000px;
  margin: 0;
  color: #f4f4f5;
  font-size: clamp(36px, 6vw, 78px);
  font-weight: 650;
  letter-spacing: -0.055em;
  line-height: 1.02;
  text-wrap: balance;
  overflow-wrap: anywhere;
`;

export const SectionSubtitle = styled.p`
  max-width: 690px;
  margin: 0;
  color: #a1a1aa;
  font-size: clamp(14px, 1.5vw, 17px);
  line-height: 1.7;
`;

export const SpecialtiesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  align-items: stretch;
  gap: 16px;

  @media (max-width: 1060px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    & > :last-child { grid-column: 1 / -1; }
  }

  @media (max-width: 680px) {
    grid-template-columns: minmax(0, 1fr);
    & > :last-child { grid-column: auto; }
    gap: 14px;
  }
`;

export const PillarCard = styled.article`
  --pointer-x: 50%;
  --pointer-y: 50%;
  --tilt-x: 0deg;
  --tilt-y: 0deg;
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 400px;
  padding: clamp(22px, 2.6vw, 34px);
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  background:
    radial-gradient(320px circle at var(--pointer-x) var(--pointer-y), var(--portfolio-accent-glow), transparent 70%),
    linear-gradient(145deg, rgba(31, 31, 35, 0.9), rgba(15, 15, 18, 0.94));
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.035);
  opacity: 0;
  transform: translate3d(0, 22px, 0);
  transition: opacity 650ms ease, transform 650ms cubic-bezier(0.2, 0.65, 0.3, 1), border-color 220ms ease, box-shadow 220ms ease;

  &[data-revealed="true"] { opacity: 1; transform: translate3d(0, 0, 0); }
  &[data-revealed="true"]:hover,
  &[data-revealed="true"]:focus-visible {
    border-color: var(--portfolio-accent-border);
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.06);
    transform: perspective(1000px) rotateX(var(--tilt-x)) rotateY(var(--tilt-y)) translate3d(0, -4px, 0);
  }

  &:focus-visible { outline: 2px solid var(--portfolio-focus-on-dark); outline-offset: 4px; }

  @media (max-width: 1060px) { min-height: 360px; }
  @media (max-width: 680px) { min-height: 0; padding: 24px 20px; }
  @media (prefers-reduced-motion: reduce) { transition: none; transform: none; }
`;

export const PillarTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: clamp(25px, 3vw, 40px);
  padding-bottom: 15px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  color: var(--portfolio-accent-soft);

  span.number {
    color: #8b8b94;
    font-family: 'Space Grotesk', monospace, sans-serif;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.12em;
  }
`;

export const PillarTitle = styled.h3`
  margin: 0 0 12px;
  color: #f4f4f5;
  font-size: clamp(21px, 2.2vw, 28px);
  font-weight: 650;
  letter-spacing: -0.04em;
  line-height: 1.15;
  text-wrap: balance;
`;

export const PillarDescription = styled.p`
  margin: 0 0 20px;
  color: #a1a1aa;
  font-size: 13px;
  line-height: 1.65;
`;

export const CapabilityList = styled.ul`
  display: grid;
  gap: 9px;
  margin: 0 0 24px;
  padding: 0;
  list-style: none;

  li {
    display: flex;
    align-items: flex-start;
    gap: 9px;
    color: #dedee2;
    font-size: 12px;
    line-height: 1.5;
  }

  li::before {
    flex: 0 0 5px;
    width: 5px;
    height: 5px;
    margin-top: 6px;
    border-radius: 50%;
    background: var(--portfolio-accent);
    content: "";
  }
`;

export const TagCloud = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin-top: auto;
`;

export const SkillItem = styled.span`
  display: inline-flex;
  align-items: center;
  max-width: 100%;
  padding: 6px 9px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.035);
  color: #c8c8cf;
  font-family: 'Space Grotesk', monospace, sans-serif;
  font-size: 10px;
  line-height: 1.3;
  overflow-wrap: anywhere;
`;

export const HonorableMention = styled.article`
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(280px, 0.85fr);
  align-items: start;
  gap: 28px clamp(28px, 5vw, 72px);
  margin-top: 24px;
  padding: clamp(25px, 4.5vw, 56px);
  border: 1px solid var(--portfolio-accent-border);
  border-radius: 22px;
  background:
    radial-gradient(ellipse at 12% 10%, var(--portfolio-accent-glow), transparent 45%),
    linear-gradient(120deg, rgba(25, 23, 24, 0.96), rgba(13, 13, 16, 0.98));
  opacity: 0;
  transform: translate3d(0, 22px, 0);
  transition: opacity 700ms ease, transform 700ms cubic-bezier(0.2, 0.65, 0.3, 1), border-color var(--portfolio-transition);

  &[data-revealed="true"] { opacity: 1; transform: translate3d(0, 0, 0); }
  &:hover { border-color: var(--portfolio-accent-soft); }

  @media (max-width: 760px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 28px;
  }
  @media (prefers-reduced-motion: reduce) { transition: none; transform: none; }
`;

export const HonorableCopy = styled.div`
  min-width: 0;
`;

export const HonorableEyebrow = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 20px;
  color: var(--portfolio-accent-soft);
  font-family: 'Space Grotesk', monospace, sans-serif;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.11em;
  line-height: 1.5;
`;

export const HonorableTitle = styled.h3`
  margin: 0 0 12px;
  color: #f4f4f5;
  font-size: clamp(24px, 3.4vw, 40px);
  font-weight: 650;
  letter-spacing: -0.045em;
  line-height: 1.1;
  text-wrap: balance;
`;

export const HonorableDescription = styled.p`
  max-width: 620px;
  margin: 0;
  color: #aaaab2;
  font-size: 14px;
  line-height: 1.75;
`;

export const HonorableStack = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 24px;

  span {
    padding: 7px 10px;
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 999px;
    color: #d0d0d6;
    font-family: 'Space Grotesk', monospace, sans-serif;
    font-size: 10px;
    line-height: 1.3;
  }

  span:not(:first-child) { border-color: rgba(255, 255, 255, 0.12); }

  span:first-child {
    border-color: var(--portfolio-accent-border);
    color: var(--portfolio-accent-soft);
  }
`;

export const HonorableModelNote = styled.p`
  margin: 12px 0 0;
  color: #8e8e98;
  font-size: 11px;
  line-height: 1.55;
`;

export const HonorableDetails = styled.div`
  display: grid;
  grid-column: 1 / -1;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
  padding-top: 24px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);

  @media (max-width: 900px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  @media (max-width: 620px) { grid-template-columns: minmax(0, 1fr); gap: 20px; }
`;

export const HonorableDetail = styled.section`
  min-width: 0;
`;

export const HonorableDetailTitle = styled.h4`
  margin: 0 0 12px;
  color: var(--portfolio-accent-soft);
  font-family: 'Space Grotesk', monospace, sans-serif;
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.12em;
  line-height: 1.5;
`;

export const HonorableDetailList = styled.ul`
  display: grid;
  gap: 9px;
  margin: 0;
  padding: 0;
  list-style: none;

  li {
    position: relative;
    padding-left: 13px;
    color: #c4c4cc;
    font-size: 11px;
    line-height: 1.6;
    overflow-wrap: anywhere;
  }

  li::before {
    position: absolute;
    top: 0.65em;
    left: 0;
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: var(--portfolio-accent);
    content: "";
  }
`;

export const HonorableVisual = styled.div`
  display: flex;
  min-width: 0;
  min-height: 270px;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 11px;
  padding: 18px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 18px;
  background:
    radial-gradient(ellipse at 50% 45%, var(--portfolio-accent-glow), transparent 50%),
    rgba(255, 255, 255, 0.018);
  text-align: center;

  .preview-frame {
    display: block;
    width: 100%;
    max-width: 420px;
    overflow: hidden;
    border: 1px solid rgba(255, 255, 255, 0.16);
    border-radius: 9px;
    background: #111115;
    box-shadow: 0 18px 45px rgba(0, 0, 0, 0.28), 0 0 32px var(--portfolio-accent-glow);
    transform: perspective(900px) rotateY(-4deg) rotateX(1deg);
    transition: transform var(--portfolio-transition), box-shadow var(--portfolio-transition);
  }

  &:hover .preview-frame { transform: perspective(900px) rotateY(-1deg) translateY(-2px); box-shadow: 0 22px 50px rgba(0, 0, 0, 0.32), 0 0 38px var(--portfolio-accent-glow); }

  .preview-topbar {
    display: flex;
    align-items: center;
    gap: 5px;
    height: 26px;
    padding: 0 9px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    color: #8d8d98;
    text-align: left;
  }
  .preview-topbar i { width: 5px; height: 5px; border-radius: 50%; background: #55545e; }
  .preview-topbar b { margin-left: 5px; font-family: 'Space Grotesk', monospace, sans-serif; font-size: 7px; font-weight: 500; letter-spacing: 0.12em; }
  .preview-empty {
    display: grid;
    min-height: 140px;
    place-items: center;
    color: var(--portfolio-accent-soft);
    background: radial-gradient(circle at 50% 48%, var(--portfolio-accent-glow), transparent 46%), linear-gradient(145deg, #17171c, #0e0e12);
  }

  .visual-label {
    color: var(--portfolio-accent-soft);
    font-family: 'Space Grotesk', monospace, sans-serif;
    font-size: 9px;
    letter-spacing: 0.12em;
  }
  .visual-pending {
    max-width: 26ch;
    color: #d4d4d8;
    font-size: 13px;
    line-height: 1.55;
  }

  .visual-hint { max-width: 42ch; color: #85858e; font-size: 10px; line-height: 1.5; }

  @media (max-width: 760px) { min-height: 220px; }
  @media (max-width: 620px) {
    min-height: 0;
    .preview-frame { transform: none; }
    &:hover .preview-frame { transform: translateY(-2px); }
  }
  @media (prefers-reduced-motion: reduce) { .preview-frame { transition: none; transform: none; } }
`;
