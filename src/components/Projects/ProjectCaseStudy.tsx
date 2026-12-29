import {
  ArrowUpRight,
  Building2,
  Compass,
  Globe,
  Lock,
  MessageSquare,
  QrCode,
  Route,
  ShieldCheck,
  SlidersHorizontal,
  Star,
} from "lucide-react";
import { ScrollReveal } from "../ScrollReveal";
import {
  CareCol,
  CaseStudyArticle,
  CommercialCard,
  CommercialFooter,
  CommercialMeta,
  DarkPhoneMockup,
  FramedMobileCard,
  LiveCtaButton,
  MosaicCol,
  PreviewCard,
  PreviewGrid,
  PreviewImageFrame,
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
  StackValue,
  SubSectionBody,
  SubSectionTitle,
  ThesisCol,
} from "./caseStudyStyles";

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

export type ProjectGalleryItem = {
  src?: string;
  alt: string;
  label: string;
  slot?: "hero" | "support";
};

export type ProjectCaseStudyProps = {
  id?: string;
  name: string;
  pitch: string;
  description: string;
  link: string;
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
  privateRepoNote: string;
  isPublicDeploy?: boolean;
  galleryItems: readonly ProjectGalleryItem[];
  mobileImageSrc: string;
  mobileFrameMode?: "phone" | "photo";
  previewLabels: {
    phone: string;
    desktop: string;
    tablet: string;
    mobile: string;
  };
};

type ProjectPreviewProps = {
  src: string;
  alt: string;
};

function ProjectPreview({ src, alt }: ProjectPreviewProps) {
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
    case "qr":
      return <QrCode size={17} strokeWidth={1.75} aria-hidden="true" />;
    case "star":
      return <Star size={17} strokeWidth={1.75} aria-hidden="true" />;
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
  privateRepoNote,
  isPublicDeploy = false,
  galleryItems,
  mobileImageSrc,
  mobileFrameMode = "phone",
  previewLabels,
}: ProjectCaseStudyProps) {
  const visibleGalleryItems = galleryItems.filter(
    (item) => typeof item.src === "string" && item.src.trim().length > 0,
  );
  const status = specs.find((spec) => spec.isStatus)?.value ?? "Online";
  const stack = specs.find((spec) => spec.label.toLowerCase() === "stack");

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
                  />
                </PhoneScreenFrame>
              </DarkPhoneMockup>
            ) : (
              <FramedMobileCard>
                <ProjectPreview
                  src={mobileImageSrc}
                  alt={`${name} — ${previewLabels.phone}`}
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
            <PreviewGrid data-gallery-count={visibleGalleryItems.length}>
              {visibleGalleryItems.map((item, index) => {
                const slot = item.slot ?? (index === 0 ? "hero" : "support");

                return (
                  <PreviewCard key={item.label + item.src} data-slot={slot}>
                    <div className="browser-chrome" aria-hidden="true">
                      <span className="dots"><i /><i /><i /></span>
                      <span className="chip-label">{item.label}</span>
                    </div>
                    <PreviewImageFrame data-slot={slot}>
                      <ProjectPreview src={item.src!} alt={item.alt} />
                    </PreviewImageFrame>
                  </PreviewCard>
                );
              })}
            </PreviewGrid>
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
            <CommercialMeta>
              <div className="status-line">
                <StatusDot aria-hidden="true" />
                <span>{status}</span>
              </div>
              {stack && (
                <>
                  <h5>{stack.label}</h5>
                  <StackValue>{stack.value}</StackValue>
                </>
              )}
            </CommercialMeta>

            <CommercialFooter>
              <LiveCtaButton
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${name}: ${liveCtaLabel}`}
              >
                <span>{liveCtaLabel}</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </LiveCtaButton>

              <PrivateRepoNote>
                {isPublicDeploy ? (
                  <Globe size={12} aria-hidden="true" />
                ) : (
                  <Lock size={12} aria-hidden="true" />
                )}
                <span>{privateRepoNote}</span>
              </PrivateRepoNote>
            </CommercialFooter>
          </CommercialCard>
        </SectionThreeContainer>
      </ScrollReveal>
    </CaseStudyArticle>
  );
}
