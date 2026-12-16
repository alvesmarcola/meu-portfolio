import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { useProjectMotion } from "./useProjectMotion";
import {
  Laptop,
  Phone,
  ProjectCopy,
  ProjectDescription,
  ProjectDetail,
  ProjectDetails,
  ProjectEyebrow,
  ProjectHighlight,
  ProjectLink,
  ProjectName,
  ProjectShowcaseCard,
  ProjectStage,
  ScreenPlaceholder,
} from "./style";

export type ProjectImage = {
  src: string;
  width: number;
  height: number;
  fit?: "cover" | "contain";
};

export type ProjectShowcaseProps = {
  number: string;
  name: string;
  category: string;
  categoryLabel: string;
  type: string;
  highlight: string;
  description: string;
  highlights: string[];
  highlightsLabel: string;
  activity: string[];
  activityLabel: string;
  technologies: string[];
  technologiesLabel: string;
  technologiesFallback: string;
  projectLabel: string;
  projectLinkLabel: string;
  link: string;
  linkLabel: string;
  imageAlt: string;
  desktopImage?: ProjectImage;
  mobileImage: ProjectImage;
  alignment: "left" | "right";
  direction: "left" | "right";
  mobileFocus?: boolean;
  motionIntensity?: number;
  desktopPendingLabel: string;
};

export function ProjectShowcase({
  number,
  name,
  category,
  categoryLabel,
  type,
  highlight,
  description,
  highlights,
  highlightsLabel,
  activity,
  activityLabel,
  technologies,
  technologiesLabel,
  technologiesFallback,
  projectLabel,
  projectLinkLabel,
  link,
  linkLabel,
  imageAlt,
  desktopImage,
  mobileImage,
  alignment,
  direction,
  mobileFocus = false,
  motionIntensity = 0.65,
  desktopPendingLabel,
}: ProjectShowcaseProps) {
  const intensity = Math.min(1, Math.max(0, motionIntensity));
  const { rootRef, isVisible } = useProjectMotion(intensity);

  return (
    <ProjectShowcaseCard
      ref={rootRef}
      data-alignment={alignment}
      data-revealed={isVisible}
      style={{ "--motion-intensity": intensity } as CSSProperties}
    >
      <ProjectCopy>
        <ProjectEyebrow>
          <span className="number">{number}</span>
          <span className="category" aria-label={`${categoryLabel}: ${category}`}>
            {category}
          </span>
        </ProjectEyebrow>
        <ProjectName>{name}</ProjectName>
        <ProjectHighlight>{highlight}</ProjectHighlight>
        <ProjectDescription>{description}</ProjectDescription>
        <ProjectLink
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${projectLinkLabel}: ${name}`}
        >
          {linkLabel}
          <ArrowUpRight size={15} aria-hidden="true" />
        </ProjectLink>
      </ProjectCopy>

      <ProjectDetails>
        <ProjectDetail>
          <h4>{projectLabel}</h4>
          <p>{type}</p>
        </ProjectDetail>
        {highlights.length > 0 && (
          <ProjectDetail>
            <h4>{highlightsLabel}</h4>
            <ul>
              {highlights.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </ProjectDetail>
        )}
        {activity.length > 0 && (
          <ProjectDetail>
            <h4>{activityLabel}</h4>
            <ul>
              {activity.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </ProjectDetail>
        )}
        <ProjectDetail>
          <h4>{technologiesLabel}</h4>
          {technologies.length > 0 ? (
            <ul>
              {technologies.map((item) => <li key={item}>{item}</li>)}
            </ul>
          ) : (
            <p>{technologiesFallback}</p>
          )}
        </ProjectDetail>
      </ProjectDetails>

      <ProjectStage
        data-project-scene
        data-revealed={isVisible}
        data-direction={direction}
        data-mobile-focus={mobileFocus}
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={imageAlt}
        tabIndex={isVisible ? undefined : -1}
      >
        <div className="laptop" aria-hidden="true">
          <Laptop
            data-screen={desktopImage ? "desktop" : "pending"}
            data-fit={desktopImage?.fit}
          >
            <div className="laptop-screen-frame">
              <div className="laptop-screen">
                {desktopImage ? (
                  <img
                    className="screen-image"
                    src={desktopImage.src}
                    width={desktopImage.width}
                    height={desktopImage.height}
                    data-fit={desktopImage.fit}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <ScreenPlaceholder>
                    <span>{projectLabel} {number} · DESKTOP</span>
                    <span>{desktopPendingLabel}</span>
                  </ScreenPlaceholder>
                )}
              </div>
            </div>
            <div className="laptop-base" />
          </Laptop>
        </div>
        <div className="phone" aria-hidden="true">
          <Phone data-fit={mobileImage.fit}>
            <div className="phone-screen">
              <span className="phone-notch" />
              <img
                className="screen-image"
                src={mobileImage.src}
                width={mobileImage.width}
                height={mobileImage.height}
                data-fit={mobileImage.fit}
                alt=""
                loading="lazy"
                decoding="async"
              />
            </div>
          </Phone>
        </div>
      </ProjectStage>
    </ProjectShowcaseCard>
  );
}
