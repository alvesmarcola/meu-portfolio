import styled from "styled-components";

export const FooterSection = styled.footer`
  width: 100%;
  overflow-x: clip;
  padding: 28px 48px;
  background: var(--portfolio-paper-alt, #fafafa);
  color: #71717a;
  border-top: 1px solid rgba(0, 0, 0, 0.08);

  @media (max-width: 768px) {
    padding: 24px 20px;
  }
`;

export const FooterInner = styled.div`
  max-width: 1440px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  font-family: 'Space Grotesk', monospace, sans-serif;
  font-size: 11px;
  letter-spacing: 0.04em;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 12px;
  }
`;

export const Copyright = styled.span`
  color: #52525b;
  line-height: 1.5;

  strong {
    color: #111215;
    font-weight: 700;
  }
`;

export const FooterLinks = styled.nav`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 12px 24px;

  a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding: 0 4px;
    color: #71717a;
    text-decoration: none;
    transition: color 0.2s ease;

    &:hover {
      color: #111215;
    }

    &:focus-visible {
      outline: 2px solid var(--portfolio-focus-ring);
      outline-offset: 2px;
      border-radius: 4px;
    }
  }

  @media (max-width: 640px) {
    gap: 4px 12px;
  }
`;

export const BackToTopBtn = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 0 8px;
  gap: 6px;
  color: #111215;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: transform 0.2s ease;

  &:hover {
    transform: translateY(-2px);
  }

  &:focus-visible {
    outline: 2px solid var(--portfolio-focus-ring);
    outline-offset: 2px;
    border-radius: 4px;
  }
`;
