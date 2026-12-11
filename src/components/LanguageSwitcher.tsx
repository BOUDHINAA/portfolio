import { useTranslation } from "react-i18next";

const languages = ["en", "fr"] as const;

export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const current = i18n.resolvedLanguage ?? i18n.language ?? "en";

  return (
    <div className="portfolio-language" role="group" aria-label={t("nav.languageSwitcher")}>
      {languages.map(language => (
        <button
          key={language}
          type="button"
          lang={language}
          aria-label={t(language === "en" ? "nav.languageEnglish" : "nav.languageFrench")}
          aria-pressed={current.startsWith(language)}
          onClick={() => void i18n.changeLanguage(language)}
        >
          {language.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
