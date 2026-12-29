import rotaMobileShowcase from "../../assets/rota-mobile-showcase.jpeg";
import placasShowcase from "../../assets/placas-connect-showcase.jpg";
import placasMobile from "../../assets/placas-connect-mobile.jpg";
import placasProduct from "../../assets/placas-connect-produto.jpeg";
import placasProductShowcase from "../../assets/placas-connect-plataforma.png";
import { useLanguage } from "../../i18n/useLanguage";
import { ScrollReveal } from "../ScrollReveal";
import { ProjectCaseStudy } from "./ProjectCaseStudy";
import {
  ProjectsInner,
  ProjectsList,
  ProjectsSection,
  SectionHeader,
  SectionSubtitle,
  SectionTag,
  SectionTitle,
} from "./style";

export function Projects() {
  const { t } = useLanguage();
  const projects = t.projects;
  const rota = projects.rota;
  const placas = projects.placasConnect;
  const rotaDesktop = "/rota-desktop.png";
  const rotaMobile = "/rota-mobile.png";

  return (
    <ProjectsSection id="projetos">
      <ProjectsInner>
        <ScrollReveal>
          <SectionHeader>
            <SectionTag>{projects.sectionTag}</SectionTag>
            <SectionTitle>{projects.title}</SectionTitle>
            <SectionSubtitle>{projects.subtitle}</SectionSubtitle>
          </SectionHeader>
        </ScrollReveal>

        <ProjectsList>
          <ProjectCaseStudy
            id="rota"
            name={rota.name}
            pitch={rota.pitch}
            description={rota.description}
            link={rota.link}
            section1Marker={rota.section1Marker}
            specs={rota.specs}
            section2Marker={rota.section2Marker}
            ideaHeading={rota.ideaHeading}
            ideaBody={rota.ideaBody}
            pillars={rota.pillars}
            section3Marker={rota.section3Marker}
            careHeading={rota.careHeading}
            careBody={rota.careBody}
            liveCtaLabel={rota.liveCtaLabel}
            privateRepoNote={projects.privateRepoNote}
            galleryItems={[
              {
                src: rotaDesktop,
                alt: `${rota.name} — ${rota.previewLabels.desktop}`,
                label: rota.previewLabels.desktop,
                slot: "hero",
              },
              {
                src: rotaMobileShowcase,
                alt: `${rota.name} — ${rota.previewLabels.tablet}`,
                label: rota.previewLabels.tablet,
                slot: "support",
              },
            ]}
            mobileImageSrc={rotaMobile}
            mobileFrameMode="phone"
            previewLabels={rota.previewLabels}
          />

          <ProjectCaseStudy
            id="placas-connect"
            name={placas.name}
            pitch={placas.pitch}
            description={placas.description}
            link={placas.link}
            section1Marker={placas.section1Marker}
            specs={placas.specs}
            section2Marker={placas.section2Marker}
            ideaHeading={placas.ideaHeading}
            ideaBody={placas.ideaBody}
            pillars={placas.pillars}
            section3Marker={placas.section3Marker}
            careHeading={placas.careHeading}
            careBody={placas.careBody}
            liveCtaLabel={placas.liveCtaLabel}
            privateRepoNote={projects.activeDeployNote}
            isPublicDeploy
            galleryItems={[
              {
                src: placasShowcase,
                alt: `${placas.name} — ${placas.previewLabels.desktop}`,
                label: placas.previewLabels.desktop,
                slot: "hero",
              },
              {
                src: placasProductShowcase,
                alt: `${placas.name} — ${placas.previewLabels.tablet}`,
                label: placas.previewLabels.tablet,
                slot: "support",
              },
              {
                src: placasProduct,
                alt: "Placas preta e azul do Placas Connect com QR Code e NFC em uso",
                label: placas.previewLabels.mobile,
                slot: "support",
              },
            ]}
            mobileImageSrc={placasMobile}
            mobileFrameMode="phone"
            previewLabels={placas.previewLabels}
          />
        </ProjectsList>
      </ProjectsInner>
    </ProjectsSection>
  );
}

export default Projects;
