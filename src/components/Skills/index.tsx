import { Cpu, CreditCard, Layers, Smartphone, Sparkles } from "lucide-react";
import { useLanguage } from "../../i18n/useLanguage";
import { ScrollReveal } from "../ScrollReveal";
import {
  BuildItem,
  BuildList,
  ColumnBlock,
  ColumnHeading,
  EditorialGrid,
  GridColumn,
  InspirePill,
  InspirePills,
  LanguageRow,
  LanguagesList,
  PlainList,
  PlainListItem,
  SectionEyebrow,
  SectionHeading,
  SkillsHeader,
  SkillsInner,
  SkillsSection,
  StackList,
  StackRow,
} from "./style";

function renderBuildIcon(icon: string) {
  switch (icon) {
    case "layers":
      return <Layers size={15} strokeWidth={1.65} aria-hidden="true" />;
    case "smartphone":
      return <Smartphone size={15} strokeWidth={1.65} aria-hidden="true" />;
    case "cpu":
      return <Cpu size={15} strokeWidth={1.65} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles size={15} strokeWidth={1.65} aria-hidden="true" />;
    case "card":
      return <CreditCard size={15} strokeWidth={1.65} aria-hidden="true" />;
    default:
      return <Layers size={15} strokeWidth={1.65} aria-hidden="true" />;
  }
}

export function Skills() {
  const { t } = useLanguage();
  const s = t.skills;

  return (
    <SkillsSection id="skills" aria-labelledby="skills-heading">
      <SkillsInner>
        <ScrollReveal>
          <SkillsHeader>
            <SectionEyebrow>{s.sectionTag}</SectionEyebrow>
            <SectionHeading id="skills-heading">{s.title}</SectionHeading>
          </SkillsHeader>
        </ScrollReveal>

        <EditorialGrid>
          {/* Coluna 1 — O que eu construo * */}
          <GridColumn>
            <ScrollReveal>
              <ColumnBlock>
                <ColumnHeading>
                  <span>{s.buildTitle}</span>
                  <span className="asterisk" aria-hidden="true">
                    *
                  </span>
                </ColumnHeading>

                <BuildList>
                  {s.buildItems.map((item) => (
                    <BuildItem key={item.label}>
                      <span className="icon-frame">{renderBuildIcon(item.icon)}</span>
                      <span>{item.label}</span>
                    </BuildItem>
                  ))}
                </BuildList>
              </ColumnBlock>
            </ScrollReveal>
          </GridColumn>

          {/* Coluna 2 — Stack & Ferramentas + Idiomas */}
          <GridColumn>
            <ScrollReveal delay={70}>
              <ColumnBlock>
                <ColumnHeading>{s.stackTitle}</ColumnHeading>
                <StackList>
                  {s.stackItems.map((item) => (
                    <StackRow key={item.name}>
                      <div className="stack-meta">
                        <span className="stack-name">{item.name}</span>
                      </div>
                      <div
                        className="stack-track"
                        role="progressbar"
                        aria-label={item.name}
                        aria-valuenow={item.level}
                        aria-valuemin={0}
                        aria-valuemax={100}
                      >
                        <div
                          className="stack-fill"
                          style={{ width: `${item.level}%` }}
                        />
                      </div>
                    </StackRow>
                  ))}
                </StackList>
              </ColumnBlock>

              <ColumnBlock>
                <ColumnHeading>{s.languagesTitle}</ColumnHeading>
                <LanguagesList>
                  {s.languages.map((lang) => (
                    <LanguageRow key={lang.name}>
                      <span className="lang-name">{lang.name}</span>
                      <span className="lang-level">{lang.level}</span>
                    </LanguageRow>
                  ))}
                </LanguagesList>
              </ColumnBlock>
            </ScrollReveal>
          </GridColumn>

          {/* Coluna 3 — Outras Skills + O que me inspira */}
          <GridColumn>
            <ScrollReveal delay={140}>
              <ColumnBlock>
                <ColumnHeading>{s.otherTitle}</ColumnHeading>
                <PlainList>
                  {s.otherItems.map((item) => (
                    <PlainListItem key={item}>{item}</PlainListItem>
                  ))}
                </PlainList>
              </ColumnBlock>

              <ColumnBlock>
                <ColumnHeading>{s.inspireTitle}</ColumnHeading>
                <InspirePills>
                  {s.inspireItems.map((item) => (
                    <InspirePill key={item}>{item}</InspirePill>
                  ))}
                </InspirePills>
              </ColumnBlock>
            </ScrollReveal>
          </GridColumn>
        </EditorialGrid>
      </SkillsInner>
    </SkillsSection>
  );
}

export default Skills;
