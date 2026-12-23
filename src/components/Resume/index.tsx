import { useState } from "react";
import { Download, ExternalLink } from "lucide-react";
import briefcaseImage from "../../assets/maleta.png";
import { useLanguage } from "../../i18n/useLanguage";
import { ScrollReveal } from "../ScrollReveal";
import {
  BriefcasePhoto,
  BriefcaseStage,
  BriefcaseTrigger,
  ButtonRow,
  DownloadBtn,
  FolderHintText,
  FormatBadge,
  ResumeCard,
  ResumeInner,
  ResumePreview,
  ResumeSection as Section,
  SectionHeader,
  SectionSubtitle,
  SectionTag,
  SectionTitle,
  ViewOnlineBtn,
} from "./style";

// Centralize os assets reais aqui para facilitar substituições futuras.
export const BRIEFCASE_IMAGE_URL = briefcaseImage;
export const RESUME_PDF_URL = "/curriculo-marco-alves.pdf";
export const RESUME_PDF_FILENAME = "Curriculo-Marco-Antonio-Alves.pdf";

export function Resume() {
  const { t } = useLanguage();
  const r = t.resume;
  const [isBriefcaseOpen, setIsBriefcaseOpen] = useState(false);

  return (
    <Section id="curriculo">
      <ResumeInner>
        <ScrollReveal>
          <SectionHeader>
            <SectionTag>{r.sectionTag}</SectionTag>
            <SectionTitle>{r.title}</SectionTitle>
            <SectionSubtitle>{r.subtitle}</SectionSubtitle>
          </SectionHeader>
        </ScrollReveal>

        <ScrollReveal delay={80}>
          <ResumeCard>
            <BriefcaseTrigger
              type="button"
              data-open={isBriefcaseOpen}
              aria-expanded={isBriefcaseOpen}
              aria-label={r.folderHint}
              onClick={() => setIsBriefcaseOpen((open) => !open)}
            >
              <BriefcaseStage>
                <BriefcasePhoto
                  src={BRIEFCASE_IMAGE_URL}
                  alt="Maleta de couro com documentos"
                  loading="lazy"
                  decoding="async"
                  onError={(event) => {
                    event.currentTarget.hidden = true;
                    event.currentTarget.parentElement?.setAttribute("data-image-missing", "true");
                  }}
                />
              </BriefcaseStage>
            </BriefcaseTrigger>
            {isBriefcaseOpen && (
              <ResumePreview>
                <iframe
                  src={`${RESUME_PDF_URL}#toolbar=0&navpanes=0&view=FitH`}
                  title={r.pdfLabel}
                />
              </ResumePreview>
            )}

            <FolderHintText>{r.folderHint}</FolderHintText>

            <ButtonRow>
              <DownloadBtn
                href={RESUME_PDF_URL}
                download={RESUME_PDF_FILENAME}
                aria-label={r.downloadButton}
              >
                <span>{r.downloadButton}</span>
                <Download size={16} aria-hidden="true" />
              </DownloadBtn>
              <ViewOnlineBtn
                href={RESUME_PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={r.viewButton}
              >
                <span>{r.viewButton}</span>
                <ExternalLink size={15} aria-hidden="true" />
              </ViewOnlineBtn>
            </ButtonRow>

            <FormatBadge>{r.badge}</FormatBadge>
          </ResumeCard>
        </ScrollReveal>
      </ResumeInner>
    </Section>
  );
}

export default Resume;
