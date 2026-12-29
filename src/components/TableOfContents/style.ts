import styled from "styled-components";

export const TocSection = styled.section`
  width: 100%;
  overflow-x: clip;
  padding: clamp(68px, 8vw, 112px) 48px clamp(64px, 7.5vw, 100px);
  background-color: var(--portfolio-paper-alt, #fbfbfa);
  background-image:
    linear-gradient(rgba(21, 21, 21, 0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(21, 21, 21, 0.04) 1px, transparent 1px);
  background-size: 36px 36px;
  color: var(--portfolio-text, #111215);
  border-top: 1px solid rgba(21, 21, 21, 0.08);

  @media (max-width: 768px) {
    padding: 56px 20px;
  }
`;

export const TocInner = styled.div`
  max-width: 1440px;
  margin: 0 auto;
`;

export const TocHeader = styled.header`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 18px 40px;
  margin-bottom: clamp(40px, 5vw, 64px);
`;

export const TocHeaderLeft = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const TocTag = styled.span`
  font-family: 'Space Grotesk', monospace, sans-serif;
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #71717a;
`;

export const TocTitle = styled.h2`
  margin: 0;
  color: #151515;
  font-size: clamp(2.4rem, 5.8vw, 4.75rem);
  font-weight: 600;
  letter-spacing: -0.06em;
  line-height: 0.92;
  text-transform: uppercase;
`;

export const TocSubtitle = styled.p`
  margin: 0;
  max-width: 38ch;
  color: #52525b;
  font-size: clamp(13.5px, 1.2vw, 15px);
  line-height: 1.6;
`;

export const FoldersGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(24px, 3vw, 44px);
  align-items: start;

  @media (max-width: 899px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 28px 20px;
  }

  @media (max-width: 479px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 30px;
  }
`;

export const FolderAnchor = styled.a`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  min-width: 0;
  min-height: 44px;
  padding: 16px 12px 12px;
  border-radius: 18px;
  text-decoration: none;
  color: inherit;
  transition: background-color 220ms ease;

  &:hover {
    background: rgba(255, 255, 255, 0.55);
  }

  &:focus-visible {
    outline: 2px solid var(--portfolio-focus-ring, #6d28d9);
    outline-offset: 4px;
  }
`;

export const FolderStage = styled.div`
  --folder-border: rgba(172, 126, 36, 0.62);
  --folder-back-grad: linear-gradient(180deg, #f3d780 0%, #d8a73d 100%);
  --folder-front-grad: linear-gradient(
    170deg,
    rgba(255, 246, 206, 0.94) 0%,
    rgba(244, 207, 108, 0.9) 50%,
    rgba(222, 171, 60, 0.95) 100%
  );
  --folder-ink: #5a4212;

  position: relative;
  width: min(100%, 272px);
  aspect-ratio: 1.24 / 1;
  margin-top: 10px;
  perspective: 950px;
  transition: transform 220ms ease, filter 220ms ease;

  ${FolderAnchor}:hover &,
  ${FolderAnchor}:focus-visible & {
    transform: translateY(-3px);
    filter: drop-shadow(0 8px 10px rgba(17, 18, 21, 0.12));
  }

  @media (prefers-reduced-motion: reduce) { transition: none; }

  &[data-tone="frost"] {
    --folder-border: rgba(132, 138, 150, 0.58);
    --folder-back-grad: linear-gradient(180deg, #e7e9ee 0%, #c6cbd6 100%);
    --folder-front-grad: linear-gradient(
      170deg,
      rgba(255, 255, 255, 0.93) 0%,
      rgba(228, 232, 240, 0.88) 54%,
      rgba(201, 207, 218, 0.94) 100%
    );
    --folder-ink: #3f434e;
  }

  &[data-tone="obsidian"] {
    --folder-border: rgba(24, 26, 32, 0.85);
    --folder-back-grad: linear-gradient(180deg, #323540 0%, #171920 100%);
    --folder-front-grad: linear-gradient(
      170deg,
      rgba(58, 62, 74, 0.92) 0%,
      rgba(29, 31, 39, 0.93) 54%,
      rgba(15, 16, 21, 0.96) 100%
    );
    --folder-ink: #e4e4e7;
  }

  @media (max-width: 479px) {
    width: min(100%, 248px);
  }
`;

export const IndexSheet = styled.div<{ $side: "left" | "right" }>`
  position: absolute;
  z-index: 2;
  top: ${(p) => (p.$side === "left" ? "7%" : "1%")};
  left: ${(p) => (p.$side === "left" ? "5%" : "auto")};
  right: ${(p) => (p.$side === "right" ? "6%" : "auto")};
  width: ${(p) => (p.$side === "left" ? "58%" : "43%")};
  aspect-ratio: ${(p) => (p.$side === "left" ? "16 / 11" : "4 / 5")};
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  overflow: hidden;
  border: 1px solid rgba(17, 18, 21, 0.16);
  border-radius: 8px;
  background: linear-gradient(145deg, #fff 0%, #f4f3ef 100%);
  box-shadow: 0 8px 20px -6px rgba(0, 0, 0, 0.22);
  transform: rotate(${(p) => (p.$side === "left" ? "-5deg" : "5deg")});
  transition: transform 340ms cubic-bezier(0.2, 0.8, 0.2, 1);

  strong { color: #8b6a1d; font-size: 9px; letter-spacing: .08em; }
  span { color: #252525; font-size: clamp(8px, .8vw, 11px); font-weight: 700; line-height: 1.15; }
  i { display: block; width: 82%; height: 3px; border-radius: 99px; background: #d7d7d4; }
  i:nth-of-type(2) { width: 67%; } i:nth-of-type(3) { width: 76%; }

  ${FolderAnchor}:hover &,
  ${FolderAnchor}:focus-visible & { transform: rotate(${(p) => (p.$side === "left" ? "-7deg" : "7deg")}) translateY(-3px); }
  @media (prefers-reduced-motion: reduce) { transition: none; }
`;

export const FolderTab = styled.span`
  position: absolute;
  top: 0;
  left: 0;
  width: 41%;
  height: 22px;
  border-radius: 10px 12px 0 0;
  border: 1px solid var(--folder-border);
  border-bottom: none;
  background: var(--folder-back-grad);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.72);
  pointer-events: none;
`;

export const FolderBack = styled.div`
  position: absolute;
  inset: 16px 0 0 0;
  border-radius: 0 14px 14px 14px;
  border: 1px solid var(--folder-border);
  background: var(--folder-back-grad);
  box-shadow:
    inset 0 3px 8px rgba(0, 0, 0, 0.14),
    0 18px 34px -18px rgba(17, 18, 21, 0.34);
  pointer-events: none;
`;

export const FolderContents = styled.div`
  position: absolute;
  z-index: 2;
  inset: 4px 12px 18px;
  pointer-events: none;
  transition: transform 340ms cubic-bezier(0.2, 0.8, 0.2, 1);

  ${FolderAnchor}:hover &,
  ${FolderAnchor}:focus-visible & {
    transform: translateY(-14px);
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    ${FolderAnchor}:hover &,
    ${FolderAnchor}:focus-visible & {
      transform: none;
    }
  }
`;

export const PeekSheetLeft = styled.div`
  position: absolute;
  left: 4%;
  top: 6%;
  width: 60%;
  aspect-ratio: 16 / 11;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid rgba(17, 18, 21, 0.16);
  background: #ffffff;
  box-shadow: 0 8px 20px -6px rgba(0, 0, 0, 0.24);
  transform: rotate(-5deg);
  transition: transform 340ms cubic-bezier(0.2, 0.8, 0.2, 1);

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
  }

  ${FolderAnchor}:hover &,
  ${FolderAnchor}:focus-visible & {
    transform: rotate(-7.5deg) translate(-3px, -3px);
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    ${FolderAnchor}:hover &,
    ${FolderAnchor}:focus-visible & {
      transform: rotate(-5deg);
    }
  }
`;

export const PeekSheetRight = styled.div`
  position: absolute;
  right: 5%;
  top: 0;
  width: 34%;
  aspect-ratio: 9 / 16;
  border-radius: 10px;
  overflow: hidden;
  border: 2px solid #18181b;
  background: #111215;
  box-shadow: 0 10px 22px -6px rgba(0, 0, 0, 0.28);
  transform: rotate(5deg);
  transition: transform 340ms cubic-bezier(0.2, 0.8, 0.2, 1);

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
  }

  ${FolderAnchor}:hover &,
  ${FolderAnchor}:focus-visible & {
    transform: rotate(7.5deg) translate(3px, -4px);
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    ${FolderAnchor}:hover &,
    ${FolderAnchor}:focus-visible & {
      transform: rotate(5deg);
    }
  }
`;

export const WipWireframeCard = styled.div<{ $side: "left" | "right" }>`
  position: absolute;
  top: ${(p) => (p.$side === "left" ? "8%" : "2%")};
  left: ${(p) => (p.$side === "left" ? "6%" : "auto")};
  right: ${(p) => (p.$side === "right" ? "6%" : "auto")};
  width: ${(p) => (p.$side === "left" ? "58%" : "44%")};
  aspect-ratio: ${(p) => (p.$side === "left" ? "16 / 11" : "4 / 5")};
  padding: 9px;
  border-radius: 9px;
  border: 1px dashed rgba(113, 113, 122, 0.45);
  background: rgba(255, 255, 255, 0.92);
  box-shadow: 0 8px 18px -6px rgba(17, 18, 21, 0.16);
  transform: rotate(${(p) => (p.$side === "left" ? "-4deg" : "5deg")});
  transition: transform 340ms cubic-bezier(0.2, 0.8, 0.2, 1);
  display: flex;
  flex-direction: column;
  gap: 6px;

  .skeleton-bar {
    height: 6px;
    border-radius: 999px;
    background: rgba(161, 161, 170, 0.35);
    filter: blur(0.4px);
  }

  .skeleton-block {
    flex: 1;
    border-radius: 5px;
    background: linear-gradient(135deg, rgba(139, 92, 246, 0.12), rgba(161, 161, 170, 0.16));
    filter: blur(0.6px);
  }

  .wip-pill {
    align-self: flex-start;
    padding: 2px 6px;
    border-radius: 999px;
    background: #18181b;
    color: #fafafa;
    font-family: 'Space Grotesk', monospace, sans-serif;
    font-size: 8px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  ${FolderAnchor}:hover &,
  ${FolderAnchor}:focus-visible & {
    transform: rotate(${(p) => (p.$side === "left" ? "-6.5deg" : "7.5deg")})
      translateY(-3px);
  }
`;

export const LabSnippetCard = styled.div<{ $side: "left" | "right" }>`
  position: absolute;
  top: ${(p) => (p.$side === "left" ? "7%" : "1%")};
  left: ${(p) => (p.$side === "left" ? "5%" : "auto")};
  right: ${(p) => (p.$side === "right" ? "6%" : "auto")};
  width: ${(p) => (p.$side === "left" ? "58%" : "44%")};
  aspect-ratio: ${(p) => (p.$side === "left" ? "16 / 11" : "4 / 5")};
  padding: 9px;
  border-radius: 9px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: ${(p) => (p.$side === "left" ? "#111217" : "#1b1d26")};
  color: #e4e4e7;
  box-shadow: 0 10px 22px -6px rgba(0, 0, 0, 0.34);
  transform: rotate(${(p) => (p.$side === "left" ? "-4.5deg" : "5deg")});
  transition: transform 340ms cubic-bezier(0.2, 0.8, 0.2, 1);
  display: flex;
  flex-direction: column;
  gap: 5px;
  text-align: left;

  .code-head {
    display: flex;
    align-items: center;
    gap: 4px;

    span {
      width: 5px;
      height: 5px;
      border-radius: 50%;
      background: #a78bfa;
    }
  }

  .code-line {
    height: 4px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.18);
  }

  .code-accent {
    width: 62%;
    height: 4px;
    border-radius: 999px;
    background: rgba(167, 139, 250, 0.65);
  }

  ${FolderAnchor}:hover &,
  ${FolderAnchor}:focus-visible & {
    transform: rotate(${(p) => (p.$side === "left" ? "-7deg" : "7.5deg")})
      translateY(-3px);
  }
`;

export const FolderFrontFlap = styled.div`
  position: absolute;
  z-index: 3;
  left: 0;
  right: 0;
  bottom: 0;
  height: 64%;
  padding: 14px 16px;
  border-radius: 6px 14px 14px 14px;
  border: 1px solid var(--folder-border);
  background: var(--folder-front-grad);
  backdrop-filter: blur(6px);
  box-shadow:
    inset 0 1.5px 0 rgba(255, 255, 255, 0.82),
    inset 0 -2px 6px rgba(0, 0, 0, 0.1),
    0 12px 24px -12px rgba(17, 18, 21, 0.3);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  transform-origin: bottom center;
  transition:
    transform 340ms cubic-bezier(0.2, 0.8, 0.2, 1),
    box-shadow 340ms ease;
  pointer-events: none;

  /* Windows 7 Aero diagonal specular sheen */
  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(
      125deg,
      rgba(255, 255, 255, 0.45) 0%,
      rgba(255, 255, 255, 0.1) 44%,
      rgba(255, 255, 255, 0) 45%,
      rgba(255, 255, 255, 0.2) 100%
    );
    pointer-events: none;
  }

  ${FolderAnchor}:hover &,
  ${FolderAnchor}:focus-visible & {
    transform: rotateX(-16deg) translateY(2px);
    box-shadow:
      inset 0 1.5px 0 rgba(255, 255, 255, 0.9),
      0 18px 30px -14px rgba(17, 18, 21, 0.36);
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    ${FolderAnchor}:hover &,
    ${FolderAnchor}:focus-visible & {
      transform: none;
    }
  }
`;

export const FlapFooter = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: var(--folder-ink);
  font-family: 'Space Grotesk', monospace, sans-serif;

  .folder-num {
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.08em;
  }

  .folder-action {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    opacity: 0.85;
  }
`;

export const FolderMeta = styled.div`
  margin-top: 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;

  h3 {
    margin: 0;
    color: #151515;
    font-size: clamp(1.1rem, 1.6vw, 1.35rem);
    font-weight: 700;
    letter-spacing: -0.025em;
  }

  p {
    margin: 0;
    color: #52525b;
    font-family: 'Space Grotesk', monospace, sans-serif;
    font-size: 11.5px;
    font-weight: 500;
    letter-spacing: 0.04em;
  }
`;
