import styled from "styled-components";

export const NavContainer = styled.nav`
  position: fixed;
  inset: 0 0 auto;
  width: 100%;
  z-index: 100;
  background: rgba(11, 11, 14, 0.94);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  transition: background 0.3s ease, border-color 0.3s ease;

  &[data-scrolled="true"] {
    background: rgba(11, 11, 14, 0.78);
    border-bottom-color: rgba(255, 255, 255, 0.07);
  }

  a:focus-visible,
  button:focus-visible {
    outline: 2px solid var(--portfolio-focus-on-dark);
    outline-offset: 4px;
  }
`;

export const NavInner = styled.div`
  max-width: 1440px;
  min-height: 72px;
  margin: 0 auto;
  padding: 14px 48px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;

  @media (max-width: 768px) {
    min-height: 64px;
    padding: 12px 20px;
  }
`;

export const Brand = styled.a`
  display: flex;
  flex-direction: column;
  gap: 3px;
  flex: 0 0 auto;
  text-decoration: none;
  color: #f8f8fa;

  strong {
    font-size: 13px;
    font-weight: 800;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  span {
    font-size: 9px;
    font-family: 'Space Grotesk', monospace, sans-serif;
    color: #92929b;
    letter-spacing: 0.05em;
  }

  @media (max-width: 640px) {
    span { display: none; }
  }
`;

export const NavLinks = styled.div<{ $mobileOpen?: boolean }>`
  display: flex;
  align-items: center;
  gap: clamp(14px, 2.1vw, 32px);

  @media (max-width: 900px) {
    display: ${({ $mobileOpen }) => $mobileOpen ? "flex" : "none"};
    position: absolute;
    top: calc(100% + 1px);
    left: 0;
    right: 0;
    padding: 14px 22px 20px;
    flex-direction: column;
    align-items: stretch;
    gap: 2px;
    background: rgba(11, 11, 14, 0.98);
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    box-shadow: 0 18px 28px rgba(0, 0, 0, 0.2);
  }

  &[hidden] { display: none; }
`;

export const NavLink = styled.a<{ $active?: boolean }>`
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.035em;
  color: ${({ $active }) => $active ? "#fff" : "#b0b0b8"};
  text-decoration: none;
  position: relative;
  transition: color 0.2s ease, background 0.2s ease;

  span.mono {
    font-family: 'Space Grotesk', monospace, sans-serif;
    font-size: 9px;
    color: #777780;
    margin-right: 5px;
  }

  &::after {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    bottom: -8px;
    height: 1px;
    background: var(--portfolio-accent);
    transform: scaleX(${({ $active }) => $active ? 1 : 0});
    transform-origin: left;
    transition: transform 0.2s ease;
  }

  &:hover { color: #fff; }
  &:hover::after { transform: scaleX(1); }

  @media (max-width: 900px) {
    padding: 12px 8px;
    font-size: 14px;
    &::after { bottom: 6px; right: auto; width: 32px; }
  }
`;

export const NavActions = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 0 0 auto;

  @media (max-width: 480px) { gap: 8px; }
`;

export const LangToggle = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 11px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(255, 255, 255, 0.04);
  font-family: 'Space Grotesk', monospace, sans-serif;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: #d4d4d8;
  cursor: pointer;
  transition: border-color 0.2s ease, background 0.2s ease, color 0.2s ease;

  span.active { color: #fff; font-weight: 700; }
  span.inactive { color: #777780; }
  &:hover { border-color: var(--portfolio-accent-border); background: var(--portfolio-accent-glow); }
`;

export const MobileContactBtn = styled.a`
  display: none;
  @media (max-width: 900px) {
    display: inline-flex;
    align-items: center;
    padding: 7px 12px;
    border-radius: 999px;
    border: 1px solid var(--portfolio-accent-border);
    background: var(--portfolio-accent-glow);
    color: #fff;
    font-size: 11px;
    font-weight: 600;
    text-decoration: none;
    transition: background 0.2s ease;
    &:hover { background: rgba(139, 92, 246, 0.24); }
  }

  @media (max-width: 360px) { display: none; }
`;

export const MenuToggle = styled.button`
  display: none;
  @media (max-width: 900px) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    border: 1px solid rgba(255, 255, 255, 0.16);
    border-radius: 50%;
    color: #f8f8fa;
    background: rgba(255, 255, 255, 0.04);
    cursor: pointer;
    &:hover { border-color: var(--portfolio-accent-border); color: var(--portfolio-accent-soft); }
  }
`;
