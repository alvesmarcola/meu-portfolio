import type { CSSProperties } from "react";
import {
  ArrowUpRight,
  Building2,
  Compass,
  Lock,
  MessageSquare,
  Route,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";
import { ScrollReveal } from "../ScrollReveal";
import { LegoAuthorSeal } from "./LegoAuthorSeal";
import {
  CareCol,
  CaseStudyArticle,
  CommercialCard,
  CommercialFooter,
  DarkPhoneMockup,
  FramedMobileCard,
  LiveCtaButton,
  LiveThumbFrame,
  MosaicCol,
  MosaicDesktopCard,
  MosaicMobileCard,
  MosaicSecondaryGrid,
  MosaicTabletCard,
  MobileShowcaseBlock,
  MobileShowcaseHeading,
  MobileShowcaseFrame,
  OverviewCol,
  PhoneDynamicIsland,
  PhoneScreenFrame,
  PhoneShowcaseCol,
  PillarMiniCard,
  PillarsList,
  PrivateRepoNote,
  ProjectBody,
  ProjectHeading,
  ProjectPitch,
  ReservedStatus,
  SectionMarker,
  SectionOneGrid,
  SectionThreeContainer,
  SectionTwoGrid,
  SpecRow,
  SpecTable,
  SpecTerm,
  SpecValue,
  StageCaption,
  StatusDot,
  SubSectionBody,
  SubSectionTitle,
  ThesisCol,
} from "./caseStudyStyles";
import { ScreenPlaceholder } from "./style";

export type ProjectSpecItem = {
  label: string;
  value: string;
  isStatus?: boolean;
};

export type ProjectPillarItem = {
  icon: string;
  title: string;
  description: string;
};

export type ProjectCaseStudyProps = {
  id?: string;
  name: string;
  pitch: string;
  description: string;
  link: string;
  imageAlt: string;
  section1Marker: string;
  specs: readonly ProjectSpecItem[];
  section2Marker: string;
  ideaHeading: string;
  ideaBody: string;
  pillars: readonly ProjectPillarItem[];
  section3Marker: string;
  careHeading: string;
  careBody: string;
  liveCtaLabel: string;
  liveBadge: string;
  privateRepoNote: string;
  authorStampLabel: string;
  desktopImageSrc?: string;
  mobileImageSrc?: string;
  mobileFrameMode?: "phone" | "photo";
  mobileShowcaseSrc?: string;
  mobileShowcaseAlt?: string;
  mobileShowcaseCaption?: { tag: string; description: string };
  tabletFocus?: string;
  tabletZoom?: number;
  previewLabels: {
    phone: string;
    desktop: string;
    tablet: string;
    mobile: string;
  };
  previewPlaceholder?: {
    label: string;
    description: string;
  };
  placeholderStatus?: string;
};

type ProjectPreviewProps = {
  src?: string;
  alt: string;
  placeholder?: ProjectCaseStudyProps["previewPlaceholder"];
};

function ProjectPreview({ src, alt, placeholder }: ProjectPreviewProps) {
  if (placeholder) {
    return (
      <ScreenPlaceholder>
        <span>{placeholder.label}</span>
        <span>{placeholder.description}</span>
      </ScreenPlaceholder>
    );
  }

  if (!src) {
    throw new Error("Project preview images are required when no placeholder is provided.");
  }

  return <img src={src} alt={alt} loading="lazy" decoding="async" />;
}

function renderPillarIcon(icon: string) {
  switch (icon) {
    case "route":
      return <Route size={17} strokeWidth={1.75} aria-hidden="true" />;
    case "compass":
      return <Compass size={17} strokeWidth={1.75} aria-hidden="true" />;
    case "building":
      return <Building2 size={17} strokeWidth={1.75} aria-hidden="true" />;
    case "sliders":
      return <SlidersHorizontal size={17} strokeWidth={1.75} aria-hidden="true" />;
    case "shield":
      return <ShieldCheck size={17} strokeWidth={1.75} aria-hidden="true" />;
    case "message":
      return <MessageSquare size={17} strokeWidth={1.75} aria-hidden="true" />;
    default:
      return <Compass size={17} strokeWidth={1.75} aria-hidden="true" />;
  }
}

export function ProjectCaseStudy({
  id,
  name,
  pitch,
  description,
  link,
  imageAlt,
  section1Marker,
  specs,
  section2Marker,
  ideaHeading,
  ideaBody,
  pillars,
  section3Marker,
  careHeading,
  careBody,
  liveCtaLabel,
  liveBadge,
  privateRepoNote,
  authorStampLabel,
  desktopImageSrc,
  mobileImageSrc,
  mobileFrameMode = "phone",
  mobileShowcaseSrc,
  mobileShowcaseAlt,
  mobileShowcaseCaption,
  tabletFocus = "50% 82%",
  tabletZoom = 1.38,
  previewLabels,
  previewPlaceholder,
  placeholderStatus,
}: ProjectCaseStudyProps) {
  return (
    <CaseStudyArticle id={id} aria-label={name}>
      {/* SEÇÃO [1]: VISÃO GERAL & FICHA TÉCNICA (INVERTIDO) */}
      <ScrollReveal>
        <SectionOneGrid>
          <PhoneShowcaseCol>
            {mobileFrameMode === "phone" ? (
              <DarkPhoneMockup>
                <PhoneDynamicIsland aria-hidden="true" />
                <PhoneScreenFrame>
                  <ProjectPreview
                    src={mobileImageSrc}
                    alt={`${name} — ${previewLabels.phone}`}
                    placeholder={previewPlaceholder}
                  />
                </PhoneScreenFrame>
              </DarkPhoneMockup>
            ) : (
              <FramedMobileCard>
                <ProjectPreview
                  src={mobileImageSrc}
                  alt={`${name} — ${previewLabels.phone}`}
                  placeholder={previewPlaceholder}
                />
              </FramedMobileCard>
            )}
            <StageCaption>{previewLabels.phone}</StageCaption>
          </PhoneShowcaseCol>

          <OverviewCol>
            <SectionMarker>{section1Marker}</SectionMarker>
            <ProjectHeading>{name}</ProjectHeading>
            <ProjectPitch>{pitch}</ProjectPitch>
            <ProjectBody>{description}</ProjectBody>

            <SpecTable>
              {specs.map((spec) => (
                <SpecRow key={spec.label}>
                  <SpecTerm>{spec.label}</SpecTerm>
                  <SpecValue data-status={spec.isStatus ? "true" : undefined}>
                    {spec.isStatus && <StatusDot aria-hidden="true" />}
                    <span>{spec.value}</span>
                  </SpecValue>
                </SpecRow>
              ))}
            </SpecTable>
          </OverviewCol>
        </SectionOneGrid>
      </ScrollReveal>

      {/* SEÇÃO [2]: TESE, FLUXO & MULTIPAINÉIS */}
      <ScrollReveal delay={60}>
        <SectionTwoGrid>
          <MosaicCol>
            <MosaicDesktopCard>
              <div className="browser-chrome" aria-hidden="true">
                <span className="dots">
                  <span />
                  <span />
                  <span />
                </span>
                <span className="chip-label">{previewLabels.desktop}</span>
              </div>
              <div className="screen-wrap">
                <ProjectPreview
                  src={desktopImageSrc}
                  alt={imageAlt}
                  placeholder={previewPlaceholder}
                />
              </div>
            </MosaicDesktopCard>

            <MosaicSecondaryGrid data-mobile-showcase={Boolean(mobileShowcaseSrc)}>
              <MosaicTabletCard
                style={
                  {
                    "--tablet-focus": tabletFocus,
                    "--tablet-zoom": tabletZoom,
                  } as CSSProperties
                }
              >
                <div className="screen-wrap">
                  <ProjectPreview
                    src={desktopImageSrc}
                    alt={`${name} — ${previewLabels.tablet}`}
                    placeholder={previewPlaceholder}
                  />
                </div>
                <figcaption>{previewLabels.tablet}</figcaption>
              </MosaicTabletCard>

              {!mobileShowcaseSrc && (
                <MosaicMobileCard>
                  <div className="screen-wrap">
                    <ProjectPreview
                      src={mobileImageSrc}
                      alt={`${name} — ${previewLabels.mobile}`}
                      placeholder={previewPlaceholder}
                    />
                  </div>
                </MosaicMobileCard>
              )}
            </MosaicSecondaryGrid>
          </MosaicCol>

          <ThesisCol>
            <SectionMarker>{section2Marker}</SectionMarker>
            <SubSectionTitle>{ideaHeading}</SubSectionTitle>
            <SubSectionBody>{ideaBody}</SubSectionBody>

            <PillarsList>
              {pillars.map((pillar) => (
                <PillarMiniCard key={pillar.title}>
                  <span className="icon-box">{renderPillarIcon(pillar.icon)}</span>
                  <div>
                    <h5>{pillar.title}</h5>
                    <p>{pillar.description}</p>
                  </div>
                </PillarMiniCard>
              ))}
            </PillarsList>
          </ThesisCol>
        </SectionTwoGrid>
      </ScrollReveal>

      {/* SEÇÃO [3]: SEGURANÇA, CUIDADOS & COMERCIAL */}
      <ScrollReveal delay={100}>
        <SectionThreeContainer>
          <CareCol>
            <SectionMarker>{section3Marker}</SectionMarker>
            <SubSectionTitle>{careHeading}</SubSectionTitle>
            <p>{careBody}</p>
          </CareCol>

          <CommercialCard>
            <LiveThumbFrame>
              <ProjectPreview
                src={desktopImageSrc}
                alt={imageAlt}
                placeholder={previewPlaceholder}
              />
              <span className="live-pill" data-placeholder={Boolean(previewPlaceholder)}>
                {!previewPlaceholder && <StatusDot aria-hidden="true" />}
                {previewPlaceholder?.label ?? liveBadge}
              </span>
              <div className="seal-corner">
                <LegoAuthorSeal label={authorStampLabel} />
              </div>
            </LiveThumbFrame>

            <CommercialFooter>
              {placeholderStatus ? (
                <ReservedStatus>{placeholderStatus}</ReservedStatus>
              ) : (
                <>
                  <LiveCtaButton
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${liveCtaLabel} — ${name}`}
                  >
                    <span>{liveCtaLabel}</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </LiveCtaButton>

                  <PrivateRepoNote>
                    <Lock size={12} aria-hidden="true" />
                    <span>{privateRepoNote}</span>
                  </PrivateRepoNote>
                </>
              )}
            </CommercialFooter>
          </CommercialCard>
        </SectionThreeContainer>
        {mobileShowcaseSrc && mobileShowcaseAlt && mobileShowcaseCaption && (
          <MobileShowcaseBlock>
            <MobileShowcaseHeading>
              <span>{mobileShowcaseCaption.tag}</span>
              <p>{mobileShowcaseCaption.description}</p>
            </MobileShowcaseHeading>
            <MobileShowcaseFrame>
              <img src={mobileShowcaseSrc} alt={mobileShowcaseAlt} loading="lazy" decoding="async" />
            </MobileShowcaseFrame>
          </MobileShowcaseBlock>
        )}
      </ScrollReveal>
    </CaseStudyArticle>
  );
}
