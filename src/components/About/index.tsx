import { useLanguage } from "../../i18n/useLanguage";
import { ScrollReveal } from "../ScrollReveal";
import {
  AboutSection,
  AboutInner,
  SectionHeader,
  SectionTag,
  SectionTitle,
  AboutGrid,
  NarrativeCol,
  LeadText,
  BodyText,
  PillarsCol,
  PillarCard,
  ComparisonSection,
  ComparisonHeader,
  ComparisonGrid,
  ComparisonCard,
} from "./style";

export function About() {
  const { t } = useLanguage();
  const a = t.about;
  const comparison = a.comparison;

  return (
    <AboutSection id="sobre">
      <AboutInner>
        <SectionHeader>
          <SectionTag>{a.sectionTag}</SectionTag>
          <SectionTitle>
            {a.titleLine1} <br />
            <span className="accent">{a.titleLine2}</span>
          </SectionTitle>
        </SectionHeader>

        <AboutGrid>
          <NarrativeCol>
            <LeadText>{a.paragraph1}</LeadText>
            <BodyText>{a.paragraph2}</BodyText>
          </NarrativeCol>

          <PillarsCol>
            {a.cards.map((card) => (
              <PillarCard key={card.number}>
                <span className="number">[{card.number}]</span>
                <h4>{card.title}</h4>
                <p>{card.desc}</p>
              </PillarCard>
            ))}
          </PillarsCol>
        </AboutGrid>

        <ComparisonSection aria-labelledby="about-comparison-title">
          <ComparisonHeader>
            <h3 id="about-comparison-title">{comparison.title}</h3>
            <p>{comparison.subtitle}</p>
          </ComparisonHeader>

          <ComparisonGrid>
            {[comparison.generic, comparison.engineered].map((scenario, index) => (
              <ScrollReveal key={scenario.title} delay={index * 100}>
                <ComparisonCard data-tone={index === 0 ? "risk" : "engineering"}>
                  <span className="badge">{scenario.badge}</span>
                  <h4>{scenario.title}</h4>
                  <ul>
                    {scenario.items.map((item, itemIndex) => (
                      <li key={item.title}>
                        <span className="item-number">
                          {String(itemIndex + 1).padStart(2, "0")}
                        </span>
                        <div className="item-copy">
                          <h5>{item.title}</h5>
                          <p>{item.description}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </ComparisonCard>
              </ScrollReveal>
            ))}
          </ComparisonGrid>
        </ComparisonSection>
      </AboutInner>
    </AboutSection>
  );
}

export default About;
