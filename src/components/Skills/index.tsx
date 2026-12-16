import { useEffect, type PointerEvent } from "react";
import { BrainCircuit, CodeXml, PanelsTopLeft, Sparkles } from "lucide-react";
import { useLanguage } from "../../i18n/useLanguage";
import { LiquidChromeScene } from "../Hero/LiquidChromeScene";
import irisPreview from "../../assets/download.png";
import {
  SkillsSection,
  SkillsInner,
  SectionHeader,
  SectionTag,
  SectionTitle,
  SectionSubtitle,
  ChromeOrnament,
  SpecialtiesGrid,
  PillarCard,
  PillarTop,
  PillarTitle,
  PillarDescription,
  CapabilityList,
  TagCloud,
  SkillItem,
  HonorableMention,
  HonorableCopy,
  HonorableEyebrow,
  HonorableTitle,
  HonorableDescription,
  HonorableStack,
  HonorableModelNote,
  HonorableDetails,
  HonorableDetail,
  HonorableDetailTitle,
  HonorableDetailList,
  HonorableVisual,
} from "./style";

const specialtyIcons = [CodeXml, PanelsTopLeft, Sparkles];

function updateCardLight(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") return;
  const bounds = event.currentTarget.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width;
  const y = (event.clientY - bounds.top) / bounds.height;
  event.currentTarget.style.setProperty("--pointer-x", `${x * 100}%`);
  event.currentTarget.style.setProperty("--pointer-y", `${y * 100}%`);
  event.currentTarget.style.setProperty("--tilt-x", `${(0.5 - y) * 3}deg`);
  event.currentTarget.style.setProperty("--tilt-y", `${(x - 0.5) * 3}deg`);
}

function resetCardLight(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.setProperty("--pointer-x", "50%");
  event.currentTarget.style.setProperty("--pointer-y", "50%");
  event.currentTarget.style.setProperty("--tilt-x", "0deg");
  event.currentTarget.style.setProperty("--tilt-y", "0deg");
}

export function Skills() {
  const { t } = useLanguage();
  const s = t.skills;

  useEffect(() => {
    const cards = Array.from(
      document.querySelectorAll<HTMLElement>("[data-skill-reveal]"),
    );
    const revealAll = () => cards.forEach((card) => card.dataset.revealed = "true");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)) {
      revealAll();
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        (entry.target as HTMLElement).dataset.revealed = "true";
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <SkillsSection id="habilidades">
      <ChromeOrnament aria-hidden="true">
        <LiquidChromeScene variant="ambient" />
      </ChromeOrnament>

      <SkillsInner>
        <SectionHeader>
          <SectionTag>{s.sectionTag}</SectionTag>
          <SectionTitle>{s.title}</SectionTitle>
          <SectionSubtitle>{s.subtitle}</SectionSubtitle>
        </SectionHeader>

        <SpecialtiesGrid>
          {s.specialties.map((specialty, index) => {
            const Icon = specialtyIcons[index];
            return (
              <PillarCard
                key={specialty.number}
                data-skill-reveal
                data-revealed="false"
                tabIndex={0}
                onPointerMove={updateCardLight}
                onPointerLeave={resetCardLight}
              >
                <PillarTop>
                  <span className="number">{specialty.number}</span>
                  <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
                </PillarTop>
                <PillarTitle>{specialty.category}</PillarTitle>
                <PillarDescription>{specialty.description}</PillarDescription>
                <CapabilityList>
                  {specialty.capabilities.map((capability) => (
                    <li key={capability}>{capability}</li>
                  ))}
                </CapabilityList>
                <TagCloud aria-label={s.technologiesLabel}>
                  {specialty.skills.map((skill) => (
                    <SkillItem key={skill}>{skill}</SkillItem>
                  ))}
                </TagCloud>
              </PillarCard>
            );
          })}
        </SpecialtiesGrid>

        <HonorableMention data-skill-reveal data-revealed="false">
          <HonorableCopy>
            <HonorableEyebrow>
              <BrainCircuit size={15} aria-hidden="true" />
              {s.honorableLabel}
            </HonorableEyebrow>
            <HonorableTitle>{s.honorableTitle}</HonorableTitle>
            <HonorableDescription>{s.honorableDescription}</HonorableDescription>
            <HonorableStack aria-label={s.technologiesLabel}>
              <span>{s.localLabel}</span>
              {s.honorableStack.map((item) => <span key={item}>{item}</span>)}
            </HonorableStack>
            <HonorableModelNote>{s.honorableModelNote}</HonorableModelNote>
          </HonorableCopy>
          <HonorableVisual role="img" aria-label={s.honorableImageAlt}>
            <span className="preview-frame" aria-hidden="true">
              <span className="preview-topbar">
                <i /><i /><i /><b>{s.honorableWindowLabel}</b>
              </span>
              <img
                className="preview-image"
                src={irisPreview}
                alt=""
                width={2048}
                height={1229}
                loading="lazy"
                decoding="async"
              />
            </span>
            <span className="visual-label">{s.honorableImageLabel}</span>
            <span className="visual-pending">{s.honorableImageCaption}</span>
          </HonorableVisual>
          <HonorableDetails>
            <HonorableDetail>
              <HonorableDetailTitle>{s.honorableFeatureTitle}</HonorableDetailTitle>
              <HonorableDetailList>{s.honorableFeatures.map((feature) => <li key={feature}>{feature}</li>)}</HonorableDetailList>
            </HonorableDetail>
            <HonorableDetail>
              <HonorableDetailTitle>{s.honorableExperimentTitle}</HonorableDetailTitle>
              <HonorableDetailList>{s.honorableExperiments.map((feature) => <li key={feature}>{feature}</li>)}</HonorableDetailList>
            </HonorableDetail>
            <HonorableDetail>
              <HonorableDetailTitle>{s.honorableLimitsTitle}</HonorableDetailTitle>
              <HonorableDetailList>{s.honorableLimits.map((feature) => <li key={feature}>{feature}</li>)}</HonorableDetailList>
            </HonorableDetail>
          </HonorableDetails>
        </HonorableMention>
      </SkillsInner>
    </SkillsSection>
  );
}

export default Skills;
