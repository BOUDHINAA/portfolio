import { ArrowUp } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="portfolio-footer section-shell">
      <div className="portfolio-footer-inner">
        <small>© {new Date().getFullYear()} Ahmed Boudhina</small>
        <a href="#home" className="portfolio-back-top">
          {t("studio.backTop")}
          <span><ArrowUp size={16} aria-hidden="true" /></span>
        </a>
      </div>
    </footer>
  );
}
