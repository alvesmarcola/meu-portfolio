import { ArrowRight, FileText } from "lucide-react";
import { useLanguage } from "../../i18n/useLanguage";
import { HeroDiorama3D } from "./HeroDiorama3D";
import {
  ButtonGroup,
  DioramaWrapper,
  Eyebrow,
  HeroComplement,
  HeroCopyBlock,
  HeroInner,
  HeroSection,
  HeroSubtitle,
  MainTitle,
  MetaStrip,
  PrimaryButton,
  SecondaryButton,
} from "./style";

export function Hero() {
  const { t } = useLanguage();
  const h = t.hero;

  return (
    <HeroSection id="inicio">
      <HeroInner>
        <HeroCopyBlock>
          <Eyebrow>{h.eyebrow}</Eyebrow>

          <MainTitle>
            {h.firstName} <span className="accent">{h.lastName}</span>
          </MainTitle>

          <HeroSubtitle>{h.subtitle}</HeroSubtitle>
          <HeroComplement>{h.complement}</HeroComplement>

          <ButtonGroup>
            <PrimaryButton href="#projetos">
              <span>{h.ctaProjects}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </PrimaryButton>

            <SecondaryButton href="#curriculo">
              <span>{h.ctaResume}</span>
              <FileText size={15} aria-hidden="true" />
            </SecondaryButton>
          </ButtonGroup>

          <MetaStrip>
            <span className="meta-item">
              <span className="spark" aria-hidden="true">
                ✦
              </span>
              <span>{h.location}</span>
            </span>

            <span className="divider" aria-hidden="true">
              |
            </span>

            <span className="meta-item">
              <span>{h.status}</span>
              <span className="status-dot" aria-hidden="true" />
            </span>
          </MetaStrip>
        </HeroCopyBlock>

        <DioramaWrapper>
          <HeroDiorama3D
            caption={h.dioramaCaption}
            resetLabel={h.resetAngleLabel}
            fallbackAlt={h.dioramaFallbackAlt}
          />
        </DioramaWrapper>
      </HeroInner>
    </HeroSection>
  );
}

export default Hero;
