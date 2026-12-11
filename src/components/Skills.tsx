import { useRef } from "react";
import { useInView } from "framer-motion";
import { Braces, Database, GitBranch, PanelsTopLeft } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Reveal } from "./DesignMotion";
import SkillIllustration from "./SkillIllustration";

const categories = [
  { key: "frontend", Icon: PanelsTopLeft, skills: ["React", "Next.js", "Angular", "Tailwind CSS", "HTML / CSS"] },
  { key: "backend", Icon: Database, skills: ["Node.js", "Express.js", "Spring Boot", "PostgreSQL", "MongoDB"] },
  { key: "coreLanguages", Icon: Braces, skills: ["JavaScript", "TypeScript", "Java", "C++"] },
  { key: "devops", Icon: GitBranch, skills: ["Docker", "Jenkins", "Grafana", "Prometheus", "Git / GitHub"] },
];

const additionalTools = ["Figma", "Postman", "Linux", "Zod", "tRPC", "shadcn/ui", "Jira"];

function ToolkitCard({ category, delay }: { category: (typeof categories)[number]; delay: number }) {
  const { t } = useTranslation();
  const scene = useRef<HTMLDivElement>(null);
  const inView = useInView(scene, { once: true, amount: 0.65 });
  const { key, Icon, skills } = category;

  return (
    <li className={`toolkit-tile toolkit-tile--${key}`}>
      <Reveal className="toolkit-card" delay={delay}>
        <div className="toolkit-visual" ref={scene} data-in-view={inView} aria-hidden="true">
          <SkillIllustration type={key} />
        </div>
        <div className="toolkit-card-content">
          <h3><Icon size={21} strokeWidth={1.8} aria-hidden="true" />{t(`skills.categories.${key}`)}</h3>
          <ul className="toolkit-tags" role="list">
            {skills.map(skill => <li key={skill}>{skill}</li>)}
          </ul>
        </div>
      </Reveal>
    </li>
  );
}

export default function Skills() {
  const { t } = useTranslation();

  return (
    <section id="skills" className="toolkit-section section-shell" aria-labelledby="toolkit-heading">
      <Reveal className="toolkit-intro">
        <div>
          <p className="portfolio-section-kicker">{t("nav.skills")}</p>
          <h2 className="portfolio-section-heading" id="toolkit-heading">
            {t("studio.toolboxTitle")} <em>{t("studio.toolboxEmphasis")}</em>
          </h2>
        </div>
        <p className="toolkit-description">{t("skills.sectionSubtitle")}</p>
      </Reveal>

      <ul className="toolkit-grid" role="list">
        {categories.map((category, index) => <ToolkitCard key={category.key} category={category} delay={index * 0.07} />)}
      </ul>

      <Reveal className="toolkit-tools" delay={0.1}>
        <h3>{t("studio.alsoUsing")}</h3>
        <ul role="list">
          {additionalTools.map(tool => <li key={tool}>{tool}</li>)}
        </ul>
      </Reveal>
    </section>
  );
}
