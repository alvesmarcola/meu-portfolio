import styled, { keyframes } from "styled-components";

type TrackProps = {
  $direction: "left" | "right";
  $speed: number;
};

const moveLeft = keyframes`
  from { transform: translate3d(0, 0, 0); }
  to { transform: translate3d(-50%, 0, 0); }
`;

const moveRight = keyframes`
  from { transform: translate3d(-50%, 0, 0); }
  to { transform: translate3d(0, 0, 0); }
`;

export const MarqueeContainer = styled.section`
  width: 100%;
  height: clamp(60px, 6vw, 82px);
  display: flex;
  align-items: center;
  overflow: hidden;
  background: var(--portfolio-surface-dark, #151515);
  color: #ffffff;
`;

export const MarqueeTrack = styled.div<TrackProps>`
  display: flex;
  width: max-content;
  flex: 0 0 auto;
  animation: ${({ $direction }) =>
      $direction === "left" ? moveLeft : moveRight}
    ${({ $speed }) => $speed}s linear infinite;
  will-change: transform;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    transform: none;

    > :nth-child(2) {
      display: none;
    }
  }
`;

export const MarqueeGroup = styled.div`
  display: flex;
  align-items: center;
  flex: 0 0 auto;
  gap: clamp(24px, 3.2vw, 48px);
  padding-right: clamp(24px, 3.2vw, 48px);
`;

export const MarqueeItem = styled.div`
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  gap: clamp(12px, 1.6vw, 24px);
  white-space: nowrap;
  font-size: clamp(16px, 1.8vw, 25px);
  line-height: 1.2;
  font-weight: 650;
  letter-spacing: -0.025em;

  .separator {
    color: #b8a2ff;
    font-size: 0.75em;
    line-height: 1;
  }
`;
