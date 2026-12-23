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

export const ProjectShowcaseCard = styled.article`
  --motion-intensity: 0.7;

  position: relative;
  display: grid;
  grid-template-areas: "copy stage" "details stage";
  grid-template-columns: minmax(280px, 0.78fr) minmax(0, 1.22fr);
  align-items: center;
  column-gap: clamp(28px, 5.5vw, 82px);
  row-gap: 26px;
  min-height: 650px;
  padding: 54px 0 76px;
  border-top: 1px solid rgba(21, 21, 21, 0.16);

  &:last-child { border-bottom: 1px solid rgba(21, 21, 21, 0.16); }

  &[data-alignment="left"] {
    grid-template-areas: "stage copy" "stage details";
    grid-template-columns: minmax(0, 1.22fr) minmax(280px, 0.78fr);
  }

  @media (max-width: 900px) {
    grid-template-columns: minmax(230px, 0.75fr) minmax(0, 1fr);
    column-gap: 24px;
    min-height: 580px;
    padding: 46px 0 62px;

    &[data-alignment="left"] {
      grid-template-columns: minmax(0, 1fr) minmax(230px, 0.75fr);
    }
  }

  @media (max-width: 700px) {
    grid-template-areas: "copy" "stage" "details" !important;
    grid-template-columns: minmax(0, 1fr) !important;
    min-height: 0;
    padding: 38px 0 54px;
    row-gap: 12px;
  }
`;

export const ProjectCopy = styled.div`
  grid-area: copy;
  position: relative;
  z-index: 2;
  min-width: 0;
`;

export const ProjectEyebrow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin-bottom: clamp(28px, 4vw, 52px);
  color: #777773;
  font-family: 'Space Grotesk', monospace, sans-serif;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.09em;
  text-transform: uppercase;

  .number { color: #1a1a1a; font-size: 14px; }
  .category {
    max-width: calc(100% - 48px);
    min-width: 0;
    line-height: 1.5;
    text-align: right;
    overflow-wrap: anywhere;
  }
`;

export const ProjectName = styled.h3`
  margin: 0 0 18px;
  color: #171717;
  font-size: clamp(40px, 5.25vw, 74px);
  font-weight: 500;
  letter-spacing: -0.07em;
  line-height: 0.94;
  text-wrap: balance;

  @media (max-width: 700px) {
    max-width: 15ch;
    font-size: clamp(42px, 11.4vw, 66px);
  }
`;

export const ProjectHighlight = styled.p`
  margin: 0 0 16px;
  color: #73736e;
  font-size: clamp(17px, 1.8vw, 23px);
  font-weight: 500;
  letter-spacing: -0.035em;
  line-height: 1.2;
`;

export const ProjectDescription = styled.p`
  max-width: 490px;
  margin: 0;
  color: #555550;
  font-size: clamp(13px, 1.25vw, 15px);
  line-height: 1.7;
`;

export const ProjectLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-top: 26px;
  padding: 0 0 7px;
  border-bottom: 1px solid rgba(21, 21, 21, 0.46);
  color: #171717;
  font-size: 12px;
  font-weight: 650;
  letter-spacing: 0.035em;
  text-decoration: none;
  transition: color 220ms ease, border-color 220ms ease;

  svg { transition: transform 220ms ease; }

  &:hover {
    border-color: var(--portfolio-accent-strong);
    color: var(--portfolio-accent-strong);
    svg { transform: translate(3px, -3px); }
  }

  &:focus-visible {
    outline: 2px solid var(--portfolio-accent-strong);
    outline-offset: 5px;
  }
`;

export const ProjectDetails = styled.div`
  grid-area: details;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px 30px;
  align-self: start;
  min-width: 0;
  padding-top: 10px;

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
  }

  @media (max-width: 700px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 22px 18px;
    padding-top: 8px;
  }

  @media (max-width: 400px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const ProjectDetail = styled.div`
  min-width: 0;
  color: #43433f;

  h4 {
    margin: 0 0 11px;
    color: #85857f;
    font-family: 'Space Grotesk', monospace, sans-serif;
    font-size: 9px;
    font-weight: 600;
    letter-spacing: 0.11em;
    text-transform: uppercase;
  }

  ul {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 12px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li,
  p {
    margin: 0;
    color: #41413d;
    font-size: 11px;
    line-height: 1.55;
  }

  li::before {
    margin-right: 6px;
    color: #aaa49b;
    content: "—";
  }
`;

export const ProjectStage = styled.a`
  --rotate-x: 0deg;
  --rotate-y: 0deg;
  --parallax-x: 0px;
  --parallax-y: 0px;
  --window-x: 0px;
  --window-y: 0px;
  --phone-x: 0px;
  --phone-y: 0px;

  position: relative;
  display: block;
  grid-area: stage;
  width: 100%;
  aspect-ratio: 1.38 / 1;
  min-height: 380px;
  max-height: 590px;
  align-self: center;
  overflow: visible;
  outline: none;
  isolation: isolate;
  perspective: 1400px;
  transform: translate3d(var(--parallax-x), var(--parallax-y), 0);
  transition: transform 650ms cubic-bezier(0.2, 0.7, 0.2, 1);
  -webkit-tap-highlight-color: transparent;

  &::before {
    position: absolute;
    z-index: -1;
    inset: 18% 7% 10%;
    border-radius: 50%;
    background: radial-gradient(ellipse, rgba(24, 24, 24, 0.15), transparent 69%);
    content: "";
    filter: blur(30px);
  }

  &[data-revealed="false"] .laptop,
  &[data-revealed="false"] .phone {
    opacity: 0;
  }

  &[data-revealed="false"][data-direction="left"] .laptop {
    transform: translate3d(calc(-34px * var(--motion-intensity)), 28px, 0) rotateY(-7deg) rotateX(2deg);
  }

  &[data-revealed="false"][data-direction="right"] .laptop {
    transform: translate3d(calc(34px * var(--motion-intensity)), 28px, 0) rotateY(7deg) rotateX(2deg);
  }

  &[data-revealed="false"] .phone {
    transform: translate3d(calc(18px * var(--motion-intensity)), 34px, 75px) rotateZ(2deg);
  }

  &[data-revealed="true"] .laptop,
  &[data-revealed="true"] .phone {
    opacity: 1;
  }

  &:focus-visible {
    border-radius: 12px;
    box-shadow: 0 0 0 2px var(--portfolio-accent-strong);
  }

  @media (max-width: 900px) {
    min-height: 330px;
  }

  @media (max-width: 700px) {
    width: 100%;
    min-height: 0;
    aspect-ratio: 1.16 / 1;
    margin: 16px 0 0;

    &[data-mobile-focus="true"] {
      aspect-ratio: 1.16 / 1;

      .laptop {
        display: none;
      }

      .phone > div {
        top: 50%;
        right: auto;
        bottom: auto;
        left: 50%;
        width: 38%;
        height: 92%;
        transform: translate3d(-50%, -50%, 70px);
      }
    }
  }

  @media (hover: none) {
    transform: none;
    transition: none;
  }

  @media (prefers-reduced-motion: reduce) {
    transform: none !important;
    transition: none !important;
    .laptop,
    .phone { transition: none !important; }
  }
`;

export const Laptop = styled.div`
  position: absolute;
  z-index: 1;
  top: 5%;
  left: 6%;
  width: 88%;
  height: 77%;
  transform: translate3d(var(--window-x), var(--window-y), 0) perspective(1400px)
    rotateX(calc(3deg + var(--rotate-x))) rotateY(calc(-7deg + var(--rotate-y)));
  transform-style: preserve-3d;
  transform-origin: center bottom;
  transition: opacity 700ms ease, transform 780ms cubic-bezier(0.2, 0.7, 0.2, 1);
  backface-visibility: hidden;

  .laptop-screen-frame {
    position: absolute;
    inset: 0 0 8% 0;
    padding: 1.2%;
    border: 1px solid rgba(255, 255, 255, 0.55);
    border-radius: 12px 12px 5px 5px;
    background: linear-gradient(135deg, #292a2d, #0d0d0e 42%, #353538);
    box-shadow: 0 26px 54px rgba(0, 0, 0, 0.2), inset 0 0 0 1px rgba(255, 255, 255, 0.12);
  }

  .laptop-screen {
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;
    border: 1px solid rgba(0, 0, 0, 0.8);
    border-radius: 5px 5px 2px 2px;
    background: #e9e8e4;
  }

  .laptop-base {
    position: absolute;
    right: -5%;
    bottom: 0;
    left: -5%;
    height: 9%;
    border-radius: 0 0 45% 45%;
    background: linear-gradient(180deg, #d8d9dc, #8f9195 45%, #c2c3c6 88%, #6a6b6f);
    box-shadow: 0 21px 28px rgba(0, 0, 0, 0.24), inset 0 2px 2px rgba(255, 255, 255, 0.7);
    clip-path: polygon(5% 0, 95% 0, 100% 85%, 92% 100%, 8% 100%, 0 85%);

    &::after {
      position: absolute;
      top: 0;
      left: 42%;
      width: 16%;
      height: 3px;
      border-radius: 0 0 5px 5px;
      background: rgba(55, 56, 59, 0.3);
      content: "";
    }
  }

  &[data-screen="desktop"] .screen-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: right center;
    transform: scale(1.18);
    transform-origin: right center;
  }

  &[data-screen="desktop"][data-fit="contain"] {
    top: 12%;
    left: 3%;
    width: 94%;
    height: 66%;

    .screen-image {
      object-fit: contain;
      object-position: center top;
      transform: none;
    }
  }

  @media (max-width: 700px) {
    top: 5%;
    left: 2%;
    width: 96%;
    height: 76%;
  }
`;

export const Phone = styled.div`
  position: absolute;
  z-index: 3;
  right: 7%;
  bottom: 2%;
  width: 19%;
  height: 57%;
  padding: 4px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.86);
  border-radius: clamp(18px, 2.4vw, 30px);
  background: linear-gradient(130deg, #343538, #09090a 52%, #4d4e50);
  box-shadow: 0 24px 42px rgba(0, 0, 0, 0.38), inset 0 0 0 1px rgba(255, 255, 255, 0.18);
  transform: translate3d(var(--phone-x), var(--phone-y), 70px) perspective(900px)
    rotateX(calc(-1deg + var(--rotate-x))) rotateY(calc(7deg + var(--rotate-y))) rotateZ(-5deg);
  transform-style: preserve-3d;
  transform-origin: center;
  transition: opacity 750ms ease 120ms, transform 780ms cubic-bezier(0.2, 0.7, 0.2, 1);
  backface-visibility: hidden;

  .phone-screen {
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;
    border: 1px solid rgba(0, 0, 0, 0.75);
    border-radius: clamp(15px, 2vw, 25px);
    background: #101010;
  }

  .phone-notch {
    position: absolute;
    z-index: 2;
    top: 2.4%;
    left: 50%;
    width: 34%;
    height: 2.2%;
    border-radius: 999px;
    background: #080809;
    transform: translateX(-50%);
  }

  .screen-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 55%;
    transform: scale(1.42);
    transform-origin: center 55%;
  }

  &[data-fit="contain"] {
    .phone-screen {
      background: #f3eff8;
    }

    .screen-image {
      object-fit: contain;
      object-position: center top;
      transform: none;
    }
  }

  @media (max-width: 700px) {
    right: 7%;
    bottom: 2%;
    width: 22%;
    height: 62%;
  }

  @media (max-width: 420px) {
    width: 23%;
    height: 58%;
  }
`;

export const ScreenPlaceholder = styled.div`
  display: flex;
  width: 100%;
  height: 100%;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 10px;
  background:
    radial-gradient(ellipse at 50% 38%, rgba(255, 255, 255, 0.1), transparent 58%),
    linear-gradient(140deg, #252525, #111111);
  color: #f2f0eb;
  font-family: 'Space Grotesk', monospace, sans-serif;
  text-align: center;

  span:first-child {
    color: #aaa69e;
    font-size: 9px;
    letter-spacing: 0.13em;
  }

  span:last-child {
    max-width: 23ch;
    font-size: clamp(12px, 1.6vw, 17px);
    line-height: 1.5;
  }
`;
