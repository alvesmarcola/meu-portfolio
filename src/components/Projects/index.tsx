import { useLanguage } from "../../i18n/useLanguage";
import { ScrollReveal } from "../ScrollReveal";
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
          <ScrollReveal>
            <ProjectShowcase
              number={rota.number}
              name={rota.name}
              category={rota.category}
              categoryLabel={projects.categoryTitle}
              type={rota.type}
              highlight={rota.features[0]}
              description={rota.description}
              highlights={rota.features.slice(1)}
              highlightsLabel={projects.featuresTitle}
              activity={[]}
              activityLabel={projects.activityTitle}
              technologies={rota.tools}
              technologiesLabel={projects.technologiesTitle}
              technologiesFallback={projects.technologiesNotListed}
              projectLabel={projects.label}
              projectLinkLabel={projects.viewProject}
              link={rota.link}
              linkLabel={projects.viewProject}
              imageAlt={rota.alt}
              desktopImage={{
                src: rotaDesktop,
                width: 1899,
                height: 879,
                fit: "contain",
              }}
              mobileImage={{
                src: rotaMobile,
                width: 430,
                height: 858,
                fit: "contain",
              }}
              alignment="right"
              direction="left"
              mobileFocus
              motionIntensity={0.55}
              desktopPendingLabel={projects.desktopPending}
            />
          </ScrollReveal>

          <ScrollReveal delay={100}>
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
          </ScrollReveal>
        </ProjectsList>
      </ProjectsInner>
    </ProjectsSection>
  );
}

export default Projects;
