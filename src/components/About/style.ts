import styled from "styled-components";

export const AboutSection = styled.section`
  width: 100%;
  padding: 120px 48px;
  background: var(--portfolio-paper, #fafafa);
  color: #111215;
  border-top: 1px solid rgba(0, 0, 0, 0.08);

  @media (max-width: 768px) {
    padding: 80px 20px;
  }
`;

export const AboutInner = styled.div`
  max-width: 1440px;
  margin: 0 auto;
`;

export const SectionHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 70px;
  padding-bottom: 32px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);

  @media (max-width: 768px) {
    margin-bottom: 45px;
  }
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

  span.accent {
    font-weight: 300;
    color: #52525b;
  }
`;

export const AboutGrid = styled.div`
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: 80px;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
    gap: 50px;
  }
`;

export const NarrativeCol = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const LeadText = styled.p`
  margin: 0;
  font-size: clamp(18px, 2vw, 22px);
  font-weight: 500;
  line-height: 1.5;
  color: #18181b;
  letter-spacing: -0.01em;
`;

export const BodyText = styled.p`
  margin: 0;
  font-size: 15px;
  line-height: 1.7;
  color: #52525b;
`;

export const PillarsCol = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const PillarCard = styled.div`
  padding: 28px;
  background: #ffffff;
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: all 0.3s ease;

  &:hover {
    border-color: rgba(0, 0, 0, 0.2);
    transform: translateY(-2px);
    box-shadow: 0 12px 28px -10px rgba(0, 0, 0, 0.06);
  }

  span.number {
    font-family: 'Space Grotesk', monospace, sans-serif;
    font-size: 12px;
    font-weight: 700;
    color: #a1a1aa;
    letter-spacing: 0.05em;
  }

  h4 {
    margin: 0;
    font-size: 18px;
    font-weight: 700;
    color: #111215;
    letter-spacing: -0.02em;
  }

  p {
    margin: 0;
    font-size: 13.5px;
    line-height: 1.6;
    color: #52525b;
  }

  @media (max-width: 640px) {
    padding: 22px 18px;
  }
`;

export const ComparisonSection = styled.section`
  margin-top: clamp(72px, 10vw, 136px);
  min-width: 0;
`;

export const ComparisonHeader = styled.header`
  max-width: 780px;
  margin-bottom: 32px;

  h3 {
    margin: 0 0 14px;
    color: #111215;
    font-size: clamp(26px, 4vw, 44px);
    font-weight: 650;
    letter-spacing: -0.045em;
    line-height: 1.08;
    text-wrap: balance;
  }

  p {
    max-width: 62ch;
    margin: 0;
    color: #52525b;
    font-size: 15px;
    line-height: 1.7;
  }
`;

export const ComparisonGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: stretch;
  gap: 20px;

  @media (max-width: 760px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
  }
`;

export const ComparisonCard = styled.article`
  min-width: 0;
  padding: clamp(22px, 3.2vw, 36px);
  border: 1px solid rgba(17, 18, 21, 0.1);
  border-radius: 18px;
  background: #ffffff;
  box-shadow: 0 18px 48px -36px rgba(17, 18, 21, 0.22);

  &[data-tone="risk"] {
    background: linear-gradient(160deg, #fffafa, #ffffff 40%);

    .badge {
      color: #a33232;
      background: #fff0ef;
      border-color: rgba(163, 50, 50, 0.17);
    }

    .item-number { color: #b66c6c; }
  }

  &[data-tone="engineering"] {
    border-color: rgba(109, 40, 217, 0.2);
    background: linear-gradient(160deg, #faf8ff, #ffffff 42%);

    .badge {
      color: #5b21b6;
      background: #f2ebff;
      border-color: rgba(109, 40, 217, 0.18);
    }

    .item-number { color: #7c55ba; }
  }

  .badge {
    display: inline-flex;
    max-width: 100%;
    align-items: center;
    margin-bottom: 18px;
    padding: 8px 11px;
    border: 1px solid transparent;
    border-radius: 999px;
    font-family: 'Space Grotesk', monospace, sans-serif;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.035em;
    line-height: 1.4;
    overflow-wrap: anywhere;
  }

  h4 {
    margin: 0 0 24px;
    color: #111215;
    font-size: clamp(20px, 2.4vw, 27px);
    font-weight: 700;
    letter-spacing: -0.035em;
    line-height: 1.15;
    text-wrap: balance;
  }

  ul {
    display: grid;
    gap: 18px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li {
    display: grid;
    grid-template-columns: 26px minmax(0, 1fr);
    gap: 10px;
    min-width: 0;
  }

  .item-number {
    padding-top: 2px;
    font-family: 'Space Grotesk', monospace, sans-serif;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.04em;
  }

  .item-copy {
    min-width: 0;
  }

  h5 {
    margin: 0 0 5px;
    color: #222228;
    font-size: 13px;
    font-weight: 700;
    line-height: 1.45;
    overflow-wrap: anywhere;
  }

  li p {
    margin: 0;
    color: #5a5a63;
    font-size: 12px;
    line-height: 1.65;
    overflow-wrap: anywhere;
  }
`;
