import marcoPhoto from "../../assets/marco.jpg";
import {
  Circle,
  CreditCard,
  Eraser,
  Layers3,
  Minus,
  MousePointer2,
  Paintbrush,
  PaintBucket,
  Pencil,
  Pipette,
  Search,
  Settings2,
  Smartphone,
  Sparkles,
  Square,
  Type,
} from "lucide-react";
import { useLanguage } from "../../i18n/useLanguage";
import {
  AboutSection,
  AboutInner,
  DesktopComposition,
  PaintWindow,
  PaintTitlebar,
  PaintMenu,
  PaintWorkspace,
  PaintToolbar,
  PaintCanvas,
  PaintPhoto,
  PaintFallback,
  PaintStatusbar,
  GlassPanel,
  GlassHeader,
  SectionTag,
  SectionTitle,
  SectionSubtitle,
  ColumnsGrid,
  InfoColumn,
  ColumnHeading,
  PlainList,
  LanguagesBlock,
  MinorHeading,
  BuildCard,
  StackCard,
  OtherCard,
  StackChips,
  Chip,
  LanguageRows,
  LanguageRow,
  InterestTags,
  PaintPalette,
  PaintColor,
} from "./style";

const buildIcons = [Layers3, Smartphone, Settings2, Sparkles, CreditCard];
const paintTools = [MousePointer2, Square, Eraser, PaintBucket, Pipette, Search, Pencil, Paintbrush, Type, Minus, Square, Circle];
const paintColors = [
  "#000000", "#7f7f7f", "#880015", "#ed1c24", "#ff7f27", "#fff200", "#22b14c", "#00a2e8", "#3f48cc", "#a349a4",
  "#ffffff", "#c3c3c3", "#b97a57", "#ffaec9", "#ffc90e", "#efe4b0", "#b5e61d", "#99d9ea", "#7092be", "#c8bfe7",
];

// Altere este caminho ao substituir a fotografia de perfil.
export const PHOTO_SRC = marcoPhoto;

export function About() {
  const { t } = useLanguage();
  const a = t.about;
  const s = t.skills;
  const c = t.contact;

  return (
    <AboutSection id="biografia" aria-labelledby="biography-title">
      <span id="sobre" className="about-alias" aria-hidden="true" />
      <AboutInner>
        <DesktopComposition>
          <PaintWindow role="group" aria-label={`Paint — ${a.name}`}>
            <PaintTitlebar>
              <span className="paint-mark" aria-hidden="true">▧</span>
              <strong>untitled - Paint</strong>
              <span className="window-controls" aria-hidden="true"><i>_</i><i>□</i><i>×</i></span>
            </PaintTitlebar>
            <PaintMenu aria-hidden="true"><span>File</span><span>Edit</span><span>View</span><span>Image</span><span>Colors</span><span>Help</span></PaintMenu>
            <PaintWorkspace>
              <PaintToolbar aria-hidden="true">
                {paintTools.map((Tool, index) => (
                  <span key={`${index}-${Tool.displayName}`}><Tool size={17} strokeWidth={1.8} /></span>
                ))}
              </PaintToolbar>
              <PaintCanvas data-photo-fallback="false">
                <PaintPhoto
                  src={PHOTO_SRC}
                  alt="Retrato de Marco"
                  loading="lazy"
                  decoding="async"
                  onError={(event) => {
                    event.currentTarget.hidden = true;
                    event.currentTarget.parentElement?.setAttribute("data-photo-fallback", "true");
                  }}
                />
                <PaintFallback aria-hidden="true">{a.name}</PaintFallback>
              </PaintCanvas>
            </PaintWorkspace>
            <PaintStatusbar><span>100%</span><span>{c.location}</span><strong>{a.name}</strong></PaintStatusbar>
            <PaintPalette role="group" aria-label="Paleta de cores clássica do Paint">
              {paintColors.map((color, index) => <PaintColor key={`${color}-${index}`} $color={color} />)}
            </PaintPalette>
          </PaintWindow>

          <GlassPanel id="skills">
            <GlassHeader>
              <SectionTag>{a.sectionTag}</SectionTag>
              <SectionTitle id="biography-title">{s.title}</SectionTitle>
              <SectionSubtitle>{a.description}</SectionSubtitle>
            </GlassHeader>

            <ColumnsGrid>
              <InfoColumn>
                <ColumnHeading>{s.buildTitle}</ColumnHeading>
                <BuildCard><PlainList>{s.buildItems.map((item, index) => {
                  const Icon = buildIcons[index] ?? Layers3;
                  return <li key={item.label}><Icon aria-hidden="true" size={19} strokeWidth={1.7} />{item.label}</li>;
                })}</PlainList></BuildCard>
              </InfoColumn>

              <InfoColumn>
                <ColumnHeading>{s.stackTitle}</ColumnHeading>
                <StackCard><StackChips>{s.stackItems.map((item) => <Chip key={item.name}>{item.name}</Chip>)}</StackChips></StackCard>
                <LanguagesBlock>
                  <MinorHeading>{s.languagesTitle}</MinorHeading>
                  <LanguageRows>{s.languages.map((item) => <LanguageRow key={item.name}><strong>{item.name}</strong><span>{item.level}</span></LanguageRow>)}</LanguageRows>
                </LanguagesBlock>
              </InfoColumn>

              <InfoColumn>
                <ColumnHeading>{s.otherTitle}</ColumnHeading>
                <OtherCard><PlainList>{s.otherItems.map((item) => <li key={item}>{item}</li>)}</PlainList></OtherCard>
                <LanguagesBlock>
                  <MinorHeading>{s.inspireTitle}</MinorHeading>
                  <InterestTags>{s.inspireItems.map((item) => <span key={item}>{item}</span>)}</InterestTags>
                </LanguagesBlock>
              </InfoColumn>
            </ColumnsGrid>
          </GlassPanel>
        </DesktopComposition>
      </AboutInner>
    </AboutSection>
  );
}

export default About;
