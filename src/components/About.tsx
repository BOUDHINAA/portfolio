import { ArrowUpRight, Brain, Code2, MapPin, Sparkles, Workflow } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Reveal } from "./DesignMotion";
import "@/portfolio-sections.css";

const strengths = [
  { key: "fullStack", Icon: Code2 },
  { key: "ai", Icon: Brain },
  { key: "devops", Icon: Workflow },
  { key: "problemSolving", Icon: Sparkles },
];

export default function About() {
  const { t } = useTranslation();

  return (
    <section id="about" className="profile-section section-shell" aria-labelledby="profile-heading">
      <div className="profile-layout">
        <Reveal className="profile-heading">
          <p className="portfolio-section-kicker">{t("nav.about")}</p>
          <h2 className="portfolio-section-heading" id="profile-heading">
            {t("studio.aboutTitle")} <em>{t("studio.aboutEmphasis")}</em>
          </h2>
          <div className="profile-meta">
            <MapPin size={16} aria-hidden="true" />
            <span>{t("about.location")}</span>
          </div>
        </Reveal>

        <Reveal className="profile-story" delay={0.12}>
          <p className="profile-lead">{t("about.description")}</p>
          <div className="profile-focus">
            <h3>{t("about.currentFocusTitle")}</h3>
            <p>{t("about.currentFocusDescription")}</p>
          </div>
          <a href="#contact" className="profile-link">
            {t("studio.letsTalk")}
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </Reveal>
      </div>

      <ul className="profile-strengths" role="list">
        {strengths.map(({ key, Icon }, index) => (
          <li className={`profile-strength-tile profile-strength-tile--${key}`} key={key}>
            <Reveal className="profile-strength" delay={index * 0.06}>
              <span className="profile-strength-icon">
                <Icon size={21} strokeWidth={1.7} aria-hidden="true" />
              </span>
              <h3>{t(`about.domains.${key}.title`)}</h3>
              <p>{t(`about.domains.${key}.description`)}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
