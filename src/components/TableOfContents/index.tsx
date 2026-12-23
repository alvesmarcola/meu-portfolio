import type { MouseEvent } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useLanguage } from "../../i18n/useLanguage";
import {
  FlapFooter,
  FolderAnchor,
  FolderBack,
  FolderContents,
  FolderFrontFlap,
  FolderMeta,
  FoldersGrid,
  FolderStage,
  FolderTab,
  IndexSheet,
  PeekSheetLeft,
  PeekSheetRight,
  TocHeader,
  TocHeaderLeft,
  TocInner,
  TocSection,
  TocSubtitle,
  TocTag,
  TocTitle,
} from "./style";

type IndexFolder = {
  number: string;
  title: string;
  subtitle: string;
  href: string;
  kind: "rota" | "paper" | "external";
  ariaLabel: string;
};

export const CODE_LAB_URL = "https://github.com/omarcoalvess";

export const INDEX_FOLDERS: readonly IndexFolder[] = [
  { number: "01", title: "Rota", subtitle: "SaaS · Logística & Rotas", href: "#rota", kind: "rota", ariaLabel: "Ir para Rota, SaaS de logística e rotas" },
  { number: "02", title: "Nova SaaS B2C", subtitle: "Em desenvolvimento · Assinatura", href: "#nova-saas-b2c", kind: "paper", ariaLabel: "Ir para a Nova SaaS B2C em desenvolvimento" },
  { number: "03", title: "Código & Lab", subtitle: "GitHub · Repositórios", href: CODE_LAB_URL, kind: "external", ariaLabel: "Abrir o perfil GitHub de Marco Alves em nova aba" },
  { number: "04", title: "Skills & Repertório", subtitle: "Habilidades · Tecnologias", href: "#skills", kind: "paper", ariaLabel: "Ir para Skills e Repertório" },
  { number: "05", title: "Biografia", subtitle: "Trajetória · Sobre mim", href: "#biografia", kind: "paper", ariaLabel: "Ir para a biografia" },
  { number: "06", title: "Currículo", subtitle: "Download PDF · Padrão ATS", href: "#curriculo", kind: "paper", ariaLabel: "Ir para o currículo em PDF padrão ATS" },
];

export function TableOfContents() {
  const { t } = useLanguage();
  const toc = t.tableOfContents;

  const handleSmoothScroll = (href: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (!href.startsWith("#")) return;
    const target = document.getElementById(href.slice(1));
    if (!target) return;
    event.preventDefault();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    window.history.replaceState(null, "", href);
  };

  return (
    <TocSection id="indice" aria-labelledby="toc-heading">
      <TocInner>
        <TocHeader>
          <TocHeaderLeft>
            <TocTag>{toc.sectionTag}</TocTag>
            <TocTitle id="toc-heading">{toc.title}</TocTitle>
          </TocHeaderLeft>
          <TocSubtitle>{toc.subtitle}</TocSubtitle>
        </TocHeader>

        <FoldersGrid>
          {INDEX_FOLDERS.map((folder) => {
            const external = folder.kind === "external";
            const screenshot = folder.kind === "rota";
            return (
              <FolderAnchor
                key={folder.number}
                href={folder.href}
                onClick={handleSmoothScroll(folder.href)}
                aria-label={folder.ariaLabel}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
              >
                <FolderStage>
                  <FolderTab aria-hidden="true" />
                  <FolderBack aria-hidden="true" />
                  <FolderContents aria-hidden="true">
                    {screenshot ? (
                      <>
                        <PeekSheetLeft><img src="/rota-desktop.png" alt="" loading="lazy" decoding="async" /></PeekSheetLeft>
                        <PeekSheetRight><img src="/rota-mobile.png" alt="" loading="lazy" decoding="async" /></PeekSheetRight>
                      </>
                    ) : (
                      <>
                        <IndexSheet $side="left"><strong>{folder.number}</strong><span>{folder.title}</span><i /><i /><i /></IndexSheet>
                        <IndexSheet $side="right"><strong>01</strong><span>{folder.subtitle}</span><i /><i /></IndexSheet>
                      </>
                    )}
                  </FolderContents>
                  <FolderFrontFlap aria-hidden="true">
                    <FlapFooter>
                      <span className="folder-num">{folder.number}</span>
                      <span className="folder-action">
                        {external ? <><span>GitHub</span><ArrowUpRight size={13} /></> : <ArrowDown size={13} />}
                      </span>
                    </FlapFooter>
                  </FolderFrontFlap>
                </FolderStage>
                <FolderMeta>
                  <h3>{folder.title}</h3>
                  <p>{folder.subtitle}</p>
                </FolderMeta>
              </FolderAnchor>
            );
          })}
        </FoldersGrid>
      </TocInner>
    </TocSection>
  );
}

export default TableOfContents;
