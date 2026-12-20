import { createContext, useContext, useLayoutEffect, useMemo } from "react";
import { copy } from "../i18n/translations.js";

const LanguageContext = createContext(null);
const LANG = "en";

export function LanguageProvider({ children }) {
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.lang = LANG;
    root.dir = "ltr";
    document.title = copy.en.meta.title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", copy.en.meta.description);
  }, []);

  const value = useMemo(
    () => ({
      lang: LANG,
      dir: "ltr",
      t: copy.en,
    }),
    []
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside a LanguageProvider");
  return context;
}
