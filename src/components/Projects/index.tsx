import { useLanguage } from "../../i18n/useLanguage";
import alvesMobile from "../../assets/alves-store-showcase.png";
import mbrunoDesktop from "../../assets/projeto1.png";
import mbrunoMobile from "../../assets/mbruno-showcase.png";
import { ProjectShowcase } from "./ProjectShowcase";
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
  const importsAlves = projects.project1;
  const mbruno = projects.project2;

  return (
    <ProjectsSection id="projetos">
      <ProjectsInner>
        <SectionHeader>
          <SectionTag>{projects.sectionTag}</SectionTag>
          <SectionTitle>{projects.title}</SectionTitle>
          <SectionSubtitle>{projects.subtitle}</SectionSubtitle>
        </SectionHeader>

        <ProjectsList>
          <ProjectShowcase
            number={importsAlves.number}
            name={importsAlves.name}
            category={importsAlves.category}
            categoryLabel={projects.categoryTitle}
            type={importsAlves.type}
            highlight={importsAlves.features[0]}
            description={importsAlves.description}
            highlights={importsAlves.features.slice(1)}
            highlightsLabel={projects.featuresTitle}
            activity={[]}
            activityLabel={projects.activityTitle}
            technologies={importsAlves.tools}
            technologiesLabel={projects.technologiesTitle}
            technologiesFallback={projects.technologiesNotListed}
            projectLabel={projects.label}
            projectLinkLabel={projects.viewProject}
            link={importsAlves.link}
            linkLabel={projects.viewProject}
            imageAlt={importsAlves.alt}
            mobileImage={{ src: alvesMobile, width: 1200, height: 800 }}
            alignment="right"
            direction="left"
            motionIntensity={0.55}
            desktopPendingLabel={projects.desktopPending}
          />

          <ProjectShowcase
            number={mbruno.number}
            name={mbruno.name}
            category={mbruno.category}
            categoryLabel={projects.categoryTitle}
            type={mbruno.type}
            highlight={mbruno.features[0]}
            description={mbruno.description}
            highlights={mbruno.features.slice(1)}
            highlightsLabel={projects.featuresTitle}
            activity={mbruno.tools}
            activityLabel={projects.activityTitle}
            technologies={[]}
            technologiesLabel={projects.technologiesTitle}
            technologiesFallback={projects.technologiesNotListed}
            projectLabel={projects.label}
            projectLinkLabel={projects.viewProject}
            link={mbruno.link}
            linkLabel={projects.viewProject}
            imageAlt={mbruno.alt}
            desktopImage={{ src: mbrunoDesktop, width: 1824, height: 857 }}
            mobileImage={{ src: mbrunoMobile, width: 1200, height: 800 }}
            alignment="left"
            direction="right"
            motionIntensity={0.7}
            desktopPendingLabel={projects.desktopPending}
          />
        </ProjectsList>
      </ProjectsInner>
    </ProjectsSection>
  );
}

export default Projects;
