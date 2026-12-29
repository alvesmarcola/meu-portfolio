import styled from "styled-components";
import { AlertTriangle, Check, ShieldCheck } from "lucide-react";
import marcoPixelLaptop from "../assets/icon-marco.png";
import { useLanguage } from "../i18n/useLanguage";
import { ScrollReveal } from "./ScrollReveal";

const Section = styled.section`
  position: relative;
  isolation: isolate;
  width: 100%;
  overflow-x: clip;
  padding: clamp(64px, 8vw, 112px) 0;
  color: #eef1f7;
  background-color: #0d1016;
  background-image:
    radial-gradient(ellipse at 50% 52%, rgba(38, 62, 104, .21), transparent 52%),
    linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px);
  background-size: auto, 28px 28px, 28px 28px;
`;
const Inner = styled.div`width: 100%; max-width: 1480px; margin: 0 auto; padding: 0 24px; @media(min-width:768px){padding:0 40px;} @media(min-width:1024px){padding:0 56px;}`;
const Head = styled.header`max-width: 930px; margin: 0 auto 42px; text-align: center;`;
const Tag = styled.div`font: 700 11px 'Space Grotesk',sans-serif; letter-spacing:.16em; color:#aeb8c9; text-transform:uppercase;`;
const Title = styled.h2`margin:12px 0; color:#f7f8fb; font-size:clamp(29px,4.5vw,58px); line-height:1.05; letter-spacing:-.045em; font-weight:750; text-wrap:balance;`;
const Subtitle = styled.p`max-width:760px; margin:0 auto; color:#aeb7c5; font-size:clamp(14px,1.5vw,17px); line-height:1.65;`;
const Comparison = styled.div`
  display:grid;grid-template-columns:minmax(0,1fr);justify-items:center;align-items:center;gap:24px;
  @media(min-width:1184px){grid-template-columns:minmax(300px,1fr) minmax(360px,520px) minmax(300px,1fr);justify-content:center;gap:24px;}
  @media(min-width:1280px){gap:32px;}
`;
const Folder = styled.article<{ $good: boolean }>`
  width:100%;max-width:420px;min-width:0;justify-self:center;color:#22242a;background:#f9f7f0;border:1px solid #fff;box-shadow:0 20px 48px rgba(0,0,0,.34);
  border-radius:3px; overflow:hidden;
`;
const WindowBar = styled.div`
  display:flex; align-items:center; gap:9px; min-height:38px; padding:6px 8px;
  color:#fff; background:linear-gradient(90deg,#003b9d,#0877df); border-bottom:1px solid #002d7a;
  .app-icon{display:grid;place-items:center;width:20px;height:20px;color:#14233a;background:#e9eef8;border:1px solid #fff;font:700 12px Arial,sans-serif;}
  strong{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:600 12px Arial,sans-serif;text-shadow:1px 1px #234;}
  .close{display:grid;place-items:center;margin-left:auto;width:24px;height:22px;border:2px outset #f1d2d2;background:#e65b5b;color:#fff;font:bold 16px/1 Arial,sans-serif;}
`;
const Paper = styled.div`padding:clamp(20px,2.2vw,30px);`;
const Stamp = styled.div<{ $good: boolean }>`
  display:inline-flex;align-items:center;gap:6px;margin-bottom:15px;padding:6px 9px;border-radius:4px;
  color:${p=>p.$good?"#185b37":"#8f2929"};background:${p=>p.$good?"#dff2e5":"#f9e1df"};
  font:800 10px 'Space Grotesk',sans-serif;letter-spacing:.08em;text-transform:uppercase;
`;
const FolderTitle = styled.h3`margin:0 0 14px;color:#20232a;font-size:clamp(19px,2vw,25px);line-height:1.15;letter-spacing:-.025em;`;
const Item = styled.div<{ $good: boolean }>`
  display:grid;grid-template-columns:20px minmax(0,1fr);gap:10px;padding:11px 0;border-top:1px solid #24283320;
  .item-icon{margin-top:1px;color:${p=>p.$good?"#23834b":"#c33d39"};}
  strong{display:block;color:#292b31;font-size:12px;line-height:1.45;}
  p{margin:4px 0 0;color:#555861;font-size:11px;line-height:1.5;}
`;
const SpriteStage = styled.div`
  position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;
  width:100%;min-width:0;
  @media(min-width:1184px){min-height:500px;}
`;
const Sprite = styled.img`
  display:block;width:240px;height:auto;max-width:100%;object-fit:contain;object-position:center bottom;
  image-rendering:pixelated;filter:drop-shadow(0 18px 26px rgba(0,0,0,.42));
  @media(min-width:640px){width:280px;}
  @media(min-width:1024px){width:340px;}
  @media(min-width:1280px){width:390px;}
`;
const BubbleStack = styled.div`
  display:flex;flex-direction:row;flex-wrap:wrap;justify-content:center;gap:8px;margin-bottom:10px;
  width:100%;min-width:0;position:relative;z-index:1;
  @media(min-width:1184px){flex-direction:column;flex-wrap:nowrap;align-items:center;gap:12px;width:min(100%,190px);margin-bottom:4px;}
`;
const FloatLabel = styled.span`
  position:relative;display:flex;align-items:center;justify-content:center;flex:0 1 calc(50% - 4px);min-width:0;
  padding:8px 9px;border:2px solid #020617;background:#f9f7f0;color:#020617;
  box-shadow:3px 3px 0 #020617;font:700 12px/1.3 monospace;letter-spacing:-.025em;text-align:center;
  &::before,&::after{content:"";position:absolute;left:50%;transform:translateX(-50%);width:0;height:0;}
  &::before{bottom:-11px;border-top:9px solid #020617;border-left:8px solid transparent;border-right:8px solid transparent;}
  &::after{bottom:-7px;border-top:7px solid #f9f7f0;border-left:6px solid transparent;border-right:6px solid transparent;}
  @media(min-width:640px){font-size:14px;padding:8px 12px;}
  @media(min-width:1184px){width:100%;max-width:190px;flex:none;}
`;

export function EngineeringDossiers() {
  const { t } = useLanguage();
  const c = t.about.comparison;
  const dossiers = [
    { data: c.generic, good: false, title: "Relatório de riscos — IA" },
    { data: c.engineered, good: true, title: "Engenharia assistida — produção" },
  ] as const;

  return (
    <Section id="tese-engenharia" aria-labelledby="engineering-dossiers-title">
      <Inner>
        <ScrollReveal>
          <Head>
            <Tag>04 // Tese de Engenharia</Tag>
            <Title id="engineering-dossiers-title">{c.title}</Title>
            <Subtitle>{c.subtitle}</Subtitle>
          </Head>
          <Comparison>
            {dossiers.slice(0, 1).map(({ data, good, title }) => (
              <Folder key={data.title} $good={good}>
                <WindowBar><span className="app-icon" aria-hidden="true">▣</span><strong>{title}</strong><span className="close" aria-hidden="true">×</span></WindowBar>
                <Paper>
                  <Stamp $good={good}><AlertTriangle size={13} aria-hidden="true" />Reprovado / Risco Crítico</Stamp>
                  <FolderTitle>{data.title}</FolderTitle>
                  {data.items.map((item) => <Item key={item.title} $good={good}><AlertTriangle className="item-icon" size={17} aria-hidden="true" /><div><strong>{item.title}</strong><p>{item.description}</p></div></Item>)}
                </Paper>
              </Folder>
            ))}

            <SpriteStage role="group" aria-label="Engenheiro no centro da comparação">
              <BubbleStack>
                <FloatLabel>O ENGENHEIRO<br />NO CONTROLE</FloatLabel>
                <FloatLabel>A DECISÃO<br />É HUMANA</FloatLabel>
              </BubbleStack>
              <Sprite src={marcoPixelLaptop} alt="Marco em pixel art, segurando um laptop com adesivos" />
            </SpriteStage>

            {dossiers.slice(1).map(({ data, good, title }) => (
              <Folder key={data.title} $good={good}>
                <WindowBar><span className="app-icon" aria-hidden="true">▣</span><strong>{title}</strong><span className="close" aria-hidden="true">×</span></WindowBar>
                <Paper>
                  <Stamp $good={good}><ShieldCheck size={13} aria-hidden="true" />Aprovado / Produção</Stamp>
                  <FolderTitle>{data.title}</FolderTitle>
                  {data.items.map((item) => <Item key={item.title} $good={good}><Check className="item-icon" size={17} aria-hidden="true" /><div><strong>{item.title}</strong><p>{item.description}</p></div></Item>)}
                </Paper>
              </Folder>
            ))}
          </Comparison>
        </ScrollReveal>
      </Inner>
    </Section>
  );
}
