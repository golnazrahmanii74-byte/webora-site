import { useLanguage } from "../context/LanguageContext.jsx";
import "./LangToggle.css";

export default function LangToggle({ className = "" }) {
  const { lang, toggleLang, t } = useLanguage();

  return (
    <button
      type="button"
      className={`lang-toggle ${className}`.trim()}
      onClick={toggleLang}
      aria-label={t.language.aria}
      title={t.language.aria}
    >
      {lang === "en" ? (
        <span lang="fa" dir="rtl">
          فارسی
        </span>
      ) : (
        <span lang="en" dir="ltr">
          EN
        </span>
      )}
    </button>
  );
}
