import styled from "styled-components";

export const AboutSection = styled.section`
  position: relative;
  isolation: isolate;
  overflow-x: clip;
  display: flex;
  align-items: center;
  width: 100%;
  min-height: 100vh;
  min-height: 100svh;
  scroll-margin-top: 5rem;
  padding: 6rem 0 3rem;
  color: #142434;
  background-image: url("/assets/bliss-bg.jpg");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  .about-alias { position: absolute; inset-block-start: 0; scroll-margin-top: 5rem; }
  @media (max-width: 700px) { padding: 6rem 0 3rem; }
`;

export const AboutInner = styled.div`
  width: 100%; max-width: 1440px; margin: 0 auto; padding: 0 24px;
  @media (min-width: 768px) { padding: 0 40px; }
  @media (min-width: 1024px) { padding: 0 56px; }
`;

export const DesktopComposition = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: center;
  gap: 32px;
  @media (min-width: 1024px) { grid-template-columns: 360px minmax(0, 1fr); gap: 40px; }
  @media (min-width: 1280px) { grid-template-columns: 390px minmax(0, 1fr); }
`;

export const PaintWindow = styled.div`
  width: 100%; max-width: none; min-width: 0; overflow: hidden;
  border: 2px solid #808080; border-radius: 0;
  background: #c0c0c0;
  box-shadow: inset 2px 2px #fff, inset -2px -2px #404040, 5px 7px 0 rgba(0,0,0,.24);
`;
export const PaintTitlebar = styled.div`
  min-height: 34px; display: flex; align-items: center; gap: 7px; padding: 4px 5px;
  color: #fff; font-size: 12px; text-shadow: 1px 1px #333; background: linear-gradient(90deg,#000080,#1084d0);
  .paint-mark { display: grid; place-items: center; width: 21px; height: 21px; color: #111; background: linear-gradient(135deg,#fff,#aaa); font-size: 15px; text-shadow: none; }
  .window-controls { display: flex; gap: 3px; margin-left: auto; }
  .window-controls i { display: grid; place-items: center; width: 21px; height: 20px; border: 2px outset #eee; color: #111; background: #c0c0c0; font: bold 13px/1 Arial,sans-serif; font-style: normal; text-shadow: none; }
`;
export const PaintMenu = styled.div`
  display: flex; gap: 17px; padding: 6px 9px; color: #111; font-size: 11px; white-space: nowrap;
  background: #c0c0c0; border-bottom: 1px solid #777;
`;
export const PaintWorkspace = styled.div`
  display: grid; grid-template-columns: 58px minmax(0, 1fr); gap: 8px; padding: 8px;
  background: #c0c0c0;
`;
export const PaintToolbar = styled.div`
  display: grid; grid-template-columns: repeat(2, 1fr); align-content: start; gap: 3px; padding: 2px;
  span { aspect-ratio: 1; display: grid; place-items: center; color: #111; border: 2px outset #eee; background: #c0c0c0; }
`;
export const PaintCanvas = styled.div`
  position: relative; min-width: 0; aspect-ratio: 4 / 5; overflow: hidden;
  border: 2px inset #eee; background: #fff; box-shadow: inset 0 0 0 3px #fff;
  &[data-photo-fallback="true"]::after { content: "Retrato indisponível"; position: absolute; inset: 0; display: grid; place-items: center; padding: 20px; color: #657481; background: linear-gradient(145deg,#f4f7f8,#e4ebef); font-size: 12px; text-align: center; }
`;
export const PaintPhoto = styled.img`
  position: absolute; inset: 0; display: block; width: 100%; height: 100%;
  object-fit: cover; object-position: center top;
`;
export const PaintFallback = styled.span`display: none;`;
export const PaintStatusbar = styled.div`
  display: grid; grid-template-columns: .55fr 1.65fr 1fr; gap: 5px; padding: 4px 6px; border-top: 1px solid #777;
  color: #222; background: #c0c0c0; font-size: 9px;
  span, strong { min-width: 0; overflow: hidden; padding: 3px 5px; border: 1px inset #eee; white-space: nowrap; text-overflow: ellipsis; font-weight: 400; }
`;
export const PaintPalette = styled.div`
  display: grid; grid-template-columns: 30px repeat(10, minmax(0, 1fr)); grid-template-rows: repeat(2, 22px); gap: 3px;
  padding: 6px; border-top: 2px ridge #eee; background: #c0c0c0;
  &::before { content: ""; grid-row: 1 / 3; grid-column: 1; border: 2px outset #eee; background: linear-gradient(135deg,#fff 0 48%,#111 49% 100%); }
`;
export const PaintColor = styled.span<{ $color: string }>`
  background: ${({ $color }) => $color};
  border: 2px outset #eee;
`;

export const GlassPanel = styled.div`
  position: relative; min-width: 0; padding: clamp(64px, 5.2vw, 82px) clamp(24px, 3.2vw, 46px) clamp(24px, 3.2vw, 46px);
  border: 1px solid rgba(255,255,255,.78); border-radius: 20px;
  background: rgba(255,255,255,.61); color: #111827;
  box-shadow: 0 20px 56px rgba(25,68,89,.22), inset 0 1px 0 rgba(255,255,255,.92);
  backdrop-filter: blur(18px) saturate(140%); -webkit-backdrop-filter: blur(18px) saturate(140%);
  &::before { content: "—   □   ×"; position: absolute; top: 20px; right: 24px; color: #243847; font: 18px/1 Arial, sans-serif; letter-spacing: 5px; }
  @media (max-width: 480px) { padding: 58px 18px 23px; border-radius: 16px; &::before { top: 19px; right: 18px; font-size: 15px; } }
`;
export const GlassHeader = styled.header`
  padding-bottom: 22px; border-bottom: 1px solid rgba(28,57,72,.2);
`;
export const SectionTag = styled.span`
  display: block; margin-bottom: 10px; color: #486475;
  font: 700 10px 'Space Grotesk', sans-serif; letter-spacing: .13em; text-transform: uppercase;
`;
export const SectionTitle = styled.h2`
  margin: 0; color: #132638; font-size: clamp(30px, 4vw, 52px); font-weight: 800;
  letter-spacing: -.055em; line-height: 1.02;
`;
export const SectionSubtitle = styled.p`
  max-width: 60ch; margin: 12px 0 0; color: #344c5e; font-size: 13px; line-height: 1.65;
`;
export const ColumnsGrid = styled.div`
  display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(18px, 2.4vw, 34px);
  padding-top: 22px;
  @media (max-width: 1100px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  @media (max-width: 560px) { grid-template-columns: minmax(0, 1fr); gap: 22px; }
`;
export const InfoColumn = styled.section`
  min-width: 0;
  &:first-child > h3::after { content: " *"; color: #7825d8; }
  @media (max-width: 1100px) { &:nth-child(3) { grid-column: 1 / -1; } }
  @media (max-width: 560px) { &:nth-child(3) { grid-column: auto; } }
`;
export const ColumnHeading = styled.h3`
  margin: 0 0 15px; color: #173a51; font-size: 11px; font-weight: 800;
  letter-spacing: .09em; line-height: 1.4; text-transform: uppercase;
`;
export const PlainList = styled.ul`
  list-style: none; display: flex; flex-direction: column; gap: 9px; padding: 0; margin: 0;
  li { color: #243847; font-size: 12px; line-height: 1.5; overflow-wrap: anywhere; }
  li span { color: #5d7280; }
`;
const Card = styled.div`
  border: 1px solid rgba(255,255,255,.76); border-radius: 14px;
  background: rgba(255,255,255,.43); box-shadow: 0 5px 14px rgba(30,65,83,.08), inset 0 1px rgba(255,255,255,.65);
`;
export const BuildCard = styled(Card)`
  padding: 15px 16px;
  ${PlainList} { gap: 12px; }
  ${PlainList} li { display: flex; align-items: center; gap: 12px; font-size: 12px; }
  svg { flex: 0 0 auto; color: #455f72; }
`;
export const StackCard = styled(Card)`padding: 15px;`;
export const OtherCard = styled(Card)`
  padding: 15px 16px;
  ${PlainList} { gap: 11px; }
  ${PlainList} li { font-size: 12px; }
  ${PlainList} li::before { content: "—"; margin-right: 9px; color: #647989; }
`;
export const StackChips = styled.div`display: flex; flex-wrap: wrap; align-content: flex-start; gap: 8px;`;
export const Chip = styled.span`
  display: inline-flex; align-items: center; max-width: 100%; padding: 5px 9px;
  border: 1px solid rgba(76,101,119,.2); border-radius: 8px;
  background: rgba(255,255,255,.68); color: #243847; font-size: 11px; line-height: 1.35;
`;
export const LanguageRows = styled.div``;
export const LanguageRow = styled.div`
  display: flex; justify-content: space-between; align-items: baseline; gap: 8px; padding: 9px 0;
  border-bottom: 1px solid rgba(28,57,72,.14); color: #243847; font-size: 11px;
  &:last-child { border-bottom: 0; }
  span { color: #5d7280; text-align: right; }
`;
export const InterestTags = styled.div`
  display: flex; flex-wrap: wrap; gap: 7px;
  span { padding: 5px 9px; border: 1px solid rgba(255,255,255,.82); border-radius: 999px; background: rgba(255,255,255,.3); color: #243847; font-size: 11px; line-height: 1.35; }
`;
export const LanguagesBlock = styled.div`
  margin-top: 24px; padding-top: 16px; border-top: 1px solid rgba(28,57,72,.16);
`;
export const MinorHeading = styled.h4`
  margin: 0 0 12px; color: #35566a; font-size: 10px; font-weight: 800;
  letter-spacing: .1em; text-transform: uppercase;
`;
