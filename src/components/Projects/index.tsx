import rotaMobileShowcase from "../../assets/project1-img.jpeg";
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
  const rota = projects.project1;
  const mbruno = projects.project2;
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
            imageAlt={rota.alt}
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
            liveBadge={projects.liveBadge}
            privateRepoNote={projects.privateRepoNote}
            authorStampLabel={projects.authorStampLabel}
            desktopImageSrc={rotaDesktop}
            mobileImageSrc={rotaMobile}
            mobileFrameMode="phone"
            mobileShowcaseSrc={rotaMobileShowcase}
            mobileShowcaseAlt="Showcase isométrico em smartphones das telas mobile do aplicativo Rota"
            mobileShowcaseCaption={rota.mobileShowcaseCaption}
            tabletFocus="50% 84%"
            tabletZoom={1.52}
            previewLabels={rota.previewLabels}
          />

          <ProjectCaseStudy
            id="nova-saas-b2c"
            name={mbruno.name}
            pitch={mbruno.pitch}
            description={mbruno.description}
            link={mbruno.link}
            imageAlt={mbruno.alt}
            section1Marker={mbruno.section1Marker}
            specs={mbruno.specs}
            section2Marker={mbruno.section2Marker}
            ideaHeading={mbruno.ideaHeading}
            ideaBody={mbruno.ideaBody}
            pillars={mbruno.pillars}
            section3Marker={mbruno.section3Marker}
            careHeading={mbruno.careHeading}
            careBody={mbruno.careBody}
            liveCtaLabel={mbruno.liveCtaLabel}
            liveBadge={projects.liveBadge}
            privateRepoNote={projects.privateRepoNote}
            authorStampLabel={projects.authorStampLabel}
            previewPlaceholder={mbruno.previewPlaceholder}
            placeholderStatus={mbruno.placeholderStatus}
            previewLabels={mbruno.previewLabels}
          />
        </ProjectsList>
      </ProjectsInner>
    </ProjectsSection>
  );
}

export default Projects;
