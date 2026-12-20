import { createContext, useContext, useLayoutEffect, useMemo, useState } from "react";
import { copy } from "../i18n/translations.js";

const LanguageContext = createContext(null);
const STORAGE_KEY = "desert-sands-language";

function readStoredLang() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === "fa" || stored === "en" ? stored : "fa";
  } catch {
    return "fa";
  }
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(readStoredLang);

  useLayoutEffect(() => {
    const root = document.documentElement;
    const dir = lang === "fa" ? "rtl" : "ltr";
    root.lang = lang;
    root.dir = dir;
    document.title = copy[lang].meta.title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", copy[lang].meta.description);
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* storage unavailable — the language still switches for this session */
    }
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      dir: lang === "fa" ? "rtl" : "ltr",
      t: copy[lang],
      setLang,
      toggleLang: () => setLang((current) => (current === "en" ? "fa" : "en")),
    }),
    [lang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside a LanguageProvider");
  return context;
}
