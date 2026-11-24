import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../../i18n/useLanguage";
import {
  NavContainer,
  NavInner,
  Brand,
  NavLinks,
  NavLink,
  NavActions,
  LangToggle,
  MobileContactBtn,
  MenuToggle,
} from "./style";

export function Navbar() {
  const { t, lang, toggleLang } = useLanguage();
  const n = t.nav;
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = ["projetos", "sobre", "habilidades", "curriculo", "contato"]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));
    const updateScroll = () => {
      setScrolled(window.scrollY > 12);
      const referenceY = Math.min(window.innerHeight * 0.35, 300);
      const visible = sections.find((section) => {
        const bounds = section.getBoundingClientRect();
        return bounds.top <= referenceY && bounds.bottom > referenceY;
      });
      if (visible) setActiveSection(visible.id);
      else if (sections[0] && sections[0].getBoundingClientRect().top > referenceY) setActiveSection("");
    };
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <NavContainer aria-label={n.navigationLabel} data-scrolled={scrolled}>
      <NavInner>
        <Brand href="#inicio" aria-label={n.homeLabel}>
          <strong>{n.logo}</strong>
          <span>{n.role}</span>
        </Brand>

        <NavLinks id="primary-navigation" $mobileOpen={menuOpen}>
          <NavLink href="#projetos" $active={activeSection === "projetos"} aria-current={activeSection === "projetos" ? "location" : undefined} onClick={closeMenu}>
            <span className="mono">[ 01 ]</span>
            {n.projects}
          </NavLink>
          <NavLink href="#sobre" $active={activeSection === "sobre"} aria-current={activeSection === "sobre" ? "location" : undefined} onClick={closeMenu}>
            <span className="mono">[ 02 ]</span>
            {n.about}
          </NavLink>
          <NavLink href="#habilidades" $active={activeSection === "habilidades"} aria-current={activeSection === "habilidades" ? "location" : undefined} onClick={closeMenu}>
            <span className="mono">[ 03 ]</span>
            {n.skills}
          </NavLink>
          <NavLink href="#curriculo" $active={activeSection === "curriculo"} aria-current={activeSection === "curriculo" ? "location" : undefined} onClick={closeMenu}>
            <span className="mono">[ 04 ]</span>
            {n.resume}
          </NavLink>
          <NavLink href="#contato" $active={activeSection === "contato"} aria-current={activeSection === "contato" ? "location" : undefined} onClick={closeMenu}>
            <span className="mono">[ 05 ]</span>
            {n.contact}
          </NavLink>
        </NavLinks>

        <NavActions>
          <LangToggle
            type="button"
            onClick={toggleLang}
            aria-label={n.switchLabel}
          >
            <span className={lang === "pt" ? "active" : "inactive"}>PT</span>
            <span style={{ color: "#d4d4d8" }}>/</span>
            <span className={lang === "en" ? "active" : "inactive"}>EN</span>
          </LangToggle>

          <MobileContactBtn href="#contato">
            {n.contact}
          </MobileContactBtn>
          <MenuToggle
            ref={menuButtonRef}
            type="button"
            aria-label={menuOpen ? n.menuCloseLabel : n.menuOpenLabel}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span aria-hidden="true">{menuOpen ? "×" : "☰"}</span>
          </MenuToggle>
        </NavActions>
      </NavInner>
    </NavContainer>
  );
}
