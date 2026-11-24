import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { LanguageContext } from "./LanguageContext";
import { translations, type Lang } from "./translations";

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Idioma inicial: português
  const [lang, setLang] = useState<Lang>("pt");

  const toggleLang = useCallback(() => {
    setLang((current) => (current === "pt" ? "en" : "pt"));
  }, []);

  const t = translations[lang];

  // Mantém o idioma do documento, título e metadados sociais sincronizados.
  useEffect(() => {
    document.documentElement.lang = t.meta.htmlLang;
    document.title = t.meta.title;
    const updateMeta = (selector: string, content: string) => {
      document.querySelector<HTMLMetaElement>(selector)?.setAttribute("content", content);
    };
    updateMeta('meta[name="description"]', t.meta.description);
    updateMeta('meta[property="og:title"]', t.meta.title);
    updateMeta('meta[property="og:description"]', t.meta.description);
    updateMeta('meta[property="og:locale"]', t.meta.ogLocale);
    updateMeta('meta[name="twitter:title"]', t.meta.title);
    updateMeta('meta[name="twitter:description"]', t.meta.description);
  }, [t]);

  const value = useMemo(() => ({ lang, t, toggleLang }), [lang, t, toggleLang]);

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}
