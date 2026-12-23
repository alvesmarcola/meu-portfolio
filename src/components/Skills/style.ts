import styled from "styled-components";

export const SkillsSection = styled.section`
  scroll-margin-top: 88px;
  width: 100%;
  overflow-x: clip;
  scroll-margin-top: 84px;
  padding: clamp(64px, 7.5vw, 108px) 48px;
  background: var(--portfolio-paper, #ffffff);
  color: var(--portfolio-text, #111215);
  border-top: 1px solid rgba(21, 21, 21, 0.12);

  @media (max-width: 768px) {
    padding: 52px 20px;
  }

  @media (max-width: 360px) {
    padding-inline: 16px;
  }
`;

export const SkillsInner = styled.div`
  max-width: 1440px;
  margin: 0 auto;
`;

export const SkillsHeader = styled.header`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
  padding-bottom: 20px;
  border-bottom: 1px solid rgba(21, 21, 21, 0.16);
`;

export const SectionEyebrow = styled.span`
  font-family: 'Space Grotesk', monospace, sans-serif;
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #71717a;
`;

export const SectionHeading = styled.h2`
  margin: 0;
  color: #111215;
  font-size: clamp(1.65rem, 3.2vw, 2.5rem);
  font-weight: 700;
  letter-spacing: -0.04em;
  line-height: 1.05;
  text-wrap: balance;
`;

export const EditorialGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  border-bottom: 1px solid rgba(21, 21, 21, 0.14);

  @media (max-width: 959px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 639px) {
    grid-template-columns: minmax(0, 1fr);
    border-bottom: none;
  }
`;

export const GridColumn = styled.div`
  min-width: 0;
  padding: 32px 28px;
  display: flex;
  flex-direction: column;

  &:first-child {
    padding-left: 0;
  }

  &:last-child {
    padding-right: 0;
  }

  &:not(:last-child) {
    border-right: 1px solid rgba(21, 21, 21, 0.14);
  }

  @media (max-width: 959px) {
    padding: 28px 20px;

    &:nth-child(odd) {
      padding-left: 0;
    }

    &:nth-child(even) {
      padding-right: 0;
      border-right: none;
    }

    &:last-child {
      grid-column: 1 / -1;
      padding-left: 0;
      padding-right: 0;
      border-right: none;
      border-top: 1px solid rgba(21, 21, 21, 0.14);
    }
  }

  @media (max-width: 639px) {
    padding: 24px 0 !important;
    border-right: none !important;
    border-top: none !important;
    border-bottom: 1px solid rgba(21, 21, 21, 0.14);

    &:last-child {
      grid-column: auto;
      padding-bottom: 0 !important;
      border-bottom: none;
    }
  }
`;

export const ColumnBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;

  & + & {
    margin-top: 28px;
    padding-top: 24px;
    border-top: 1px solid rgba(21, 21, 21, 0.12);
  }
`;

export const ColumnHeading = styled.h3`
  margin: 0;
  display: inline-flex;
  align-items: baseline;
  gap: 4px;
  color: #111215;
  font-family: 'Space Grotesk', monospace, sans-serif;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;

  span.asterisk {
    color: var(--portfolio-accent-strong, #6d28d9);
    font-size: 15px;
    line-height: 1;
  }
`;

export const BuildList = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

export const BuildItem = styled.li`
  display: grid;
  grid-template-columns: 28px minmax(0, 1fr);
  align-items: center;
  gap: 12px;
  color: #27272a;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.45;
  min-width: 0;

  .icon-frame {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    border-radius: 7px;
    border: 1px solid rgba(21, 21, 21, 0.14);
    background: #fafafa;
    color: #111215;
    flex-shrink: 0;
  }

  span {
    overflow-wrap: anywhere;
  }
`;

export const StackList = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const StackRow = styled.li`
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;

  .stack-meta {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
  }

  .stack-name {
    color: #18181b;
    font-size: 13.5px;
    font-weight: 500;
    line-height: 1.35;
    overflow-wrap: anywhere;
  }

  .stack-track {
    position: relative;
    width: 100%;
    height: 4px;
    background: rgba(17, 18, 21, 0.1);
    overflow: hidden;
  }

  .stack-fill {
    height: 100%;
    background: #111215;
    transition: width 600ms cubic-bezier(0.2, 0.7, 0.2, 1);
  }

  @media (prefers-reduced-motion: reduce) {
    .stack-fill {
      transition: none;
    }
  }
`;

export const LanguagesList = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const LanguageRow = styled.li`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  min-width: 0;
  padding-bottom: 8px;
  border-bottom: 1px dashed rgba(21, 21, 21, 0.1);

  &:last-child {
    padding-bottom: 0;
    border-bottom: none;
  }

  .lang-name {
    color: #18181b;
    font-size: 13.5px;
    font-weight: 600;
  }

  .lang-level {
    color: #52525b;
    font-family: 'Space Grotesk', monospace, sans-serif;
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.03em;
    text-align: right;
  }
`;

export const PlainList = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 11px;
`;

export const PlainListItem = styled.li`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  color: #27272a;
  font-size: 13.5px;
  font-weight: 500;
  line-height: 1.5;
  overflow-wrap: anywhere;

  &::before {
    content: "—";
    color: #71717a;
    flex-shrink: 0;
  }
`;

export const InspirePills = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

export const InspirePill = styled.li`
  padding: 7px 12px;
  border-radius: 999px;
  border: 1px solid rgba(21, 21, 21, 0.14);
  background: #fafafa;
  color: #18181b;
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1.3;
  max-width: 100%;
  overflow-wrap: anywhere;
`;
