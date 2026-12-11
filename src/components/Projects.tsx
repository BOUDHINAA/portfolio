import * as Dialog from "@radix-ui/react-dialog";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Brain,
  Briefcase,
  Building2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  Github,
  Globe,
  Leaf,
  Rocket,
  X,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDesignMotion } from "./DesignMotion";
import "../projects-refresh.css";

type Project = {
  key: string;
  images: string[];
  tech: string[];
  github?: string;
  demo?: string;
  icon: LucideIcon;
};

type CategoryKey = "websites" | "ai";

type ProjectCategory = {
  icon: LucideIcon;
  projects: Project[];
};

type GalleryDirection = -1 | 0 | 1;
type GalleryFrame = { index: number; direction: GalleryDirection };

const asset = (filename: string) => `${import.meta.env.BASE_URL}${filename}`;

const projectCategories: Record<CategoryKey, ProjectCategory> = {
  websites: {
    icon: Code2,
    projects: [
      {
        key: "nexits",
        images: [3, 4, 1, 2, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map(
          (number) => asset(`Nexits${number}.jpeg`),
        ),
        tech: ["Next.js", "TypeScript", "tRPC", "PostgreSQL", "Zod", "shadcn/ui"],
        github: "https://github.com/BOUDHINAA",
        icon: Globe,
      },
      {
        key: "opportunify",
        images: [3, 2, 1, 4, 5].map((number) => asset(`Opportunify-${number}.png`)),
        tech: ["React", "Node.js", "Express.js", "MongoDB", "OCR"],
        github: "https://github.com/BOUDHINAA/Opportunify_FrontEnd.git",
        icon: Briefcase,
      },
      {
        key: "dorm",
        images: [asset("Dorm.png")],
        tech: ["Angular", "Spring Boot", "SQL"],
        github: "https://github.com/BOUDHINAA",
        icon: Building2,
      },
      {
        key: "carbon",
        images: [asset("Carbon.png")],
        tech: ["Laravel", "PHP", "Blade", "MySQL", "PDF Export"],
        github: "https://github.com/BOUDHINAA",
        icon: Leaf,
      },
    ],
  },
  ai: {
    icon: Brain,
    projects: [
      {
        key: "cxMaturity",
        images: [
          asset("EY-Simulaitor.png"),
          ...[1, 2, 3, 4, 5].map((number) => asset(`Simulaitor${number}.png`)),
        ],
        tech: ["Next.js", "TypeScript", "Gamification", "UX Design", "AI Workflows"],
        github: "https://github.com/BOUDHINAA",
        icon: Rocket,
      },
    ],
  },
};

const categoryKeys: CategoryKey[] = ["websites", "ai"];
const revealEase: [number, number, number, number] = [0.22, 1, 0.36, 1];
const firstFrame: GalleryFrame = { index: 0, direction: 0 };

function ProjectImage({ project, frame, title }: {
  project: Project;
  frame: GalleryFrame;
  title: string;
}) {
  const { t } = useTranslation();
  const { still } = useDesignMotion();
  const { index, direction } = frame;
  const source = project.images[index];
  const imageEntry = direction === 1 ? "inset(0 0 0 18%)" : "inset(0 18% 0 0)";

  if (!source) {
    return (
      <div className="work-image-fallback">
        <project.icon size={29} aria-hidden="true" />
        <span>{t("projects.previewComingSoon")}</span>
      </div>
    );
  }

  return (
    <motion.img
      key={source}
      src={source}
      alt={t("projects.imageAlt", { title, index: index + 1 })}
      loading="lazy"
      decoding="async"
      initial={still || direction === 0 ? false : {
        opacity: 0.35,
        x: direction * 18,
        clipPath: imageEntry,
      }}
      animate={{ opacity: 1, x: 0, clipPath: "inset(0 0 0 0)" }}
      transition={{ duration: still ? 0 : 0.44, ease: revealEase }}
    />
  );
}

function GalleryArrows({ title, index, count, onStep, onSelect }: {
  title: string;
  index: number;
  count: number;
  onStep: (direction: -1 | 1) => void;
  onSelect?: (index: number) => void;
}) {
  const { t } = useTranslation();

  return (
    <div className="work-gallery-arrows">
      <button type="button" aria-label={t("projects.previousImageFor", { title })} onClick={() => onStep(-1)}>
        <ChevronLeft size={16} aria-hidden="true" />
      </button>
      <span className={onSelect ? "sr-only" : undefined} aria-live="polite" aria-atomic="true">
        {index + 1} / {count}
      </span>
      {onSelect && (
        <span className="work-gallery-select">
          <select
            aria-label={t("projects.imageAlt", { title, index: index + 1 })}
            value={index}
            onChange={(event) => onSelect(Number(event.target.value))}
          >
            {Array.from({ length: count }, (_, position) => (
              <option key={position} value={position}>{position + 1} / {count}</option>
            ))}
          </select>
          <ChevronDown size={11} aria-hidden="true" />
        </span>
      )}
      <button type="button" aria-label={t("projects.nextImageFor", { title })} onClick={() => onStep(1)}>
        <ChevronRight size={16} aria-hidden="true" />
      </button>
    </div>
  );
}

function GalleryDots({ title, index, count, onSelect }: {
  title: string;
  index: number;
  count: number;
  onSelect: (index: number) => void;
}) {
  const { t } = useTranslation();

  return (
    <div className="work-gallery-dots">
      {Array.from({ length: count }, (_, imageIndex) => (
        <button
          key={imageIndex}
          type="button"
          aria-label={t("projects.showImageFor", { title, index: imageIndex + 1 })}
          aria-current={imageIndex === index ? "true" : undefined}
          onClick={() => onSelect(imageIndex)}
        />
      ))}
    </div>
  );
}

function ProjectTags({ tech }: { tech: string[] }) {
  return (
    <ul className="work-tags">
      {tech.map((technology) => <li key={technology}>{technology}</li>)}
    </ul>
  );
}

export default function Projects() {
  const { t } = useTranslation();
  const { still } = useDesignMotion();
  const [activeCategory, setActiveCategory] = useState<CategoryKey>(
    () => window.location.hash === "#ai" ? "ai" : "websites",
  );
  const [galleryFrames, setGalleryFrames] = useState<Record<string, GalleryFrame>>({});
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const detailTrigger = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const syncCategory = () => {
      setActiveCategory(window.location.hash === "#ai" ? "ai" : "websites");
    };
    window.addEventListener("hashchange", syncCategory);
    return () => window.removeEventListener("hashchange", syncCategory);
  }, []);

  function stepImage(project: Project, direction: -1 | 1) {
    const count = project.images.length;
    setGalleryFrames((current) => ({
      ...current,
      [project.key]: {
        index: ((current[project.key]?.index ?? 0) + direction + count) % count,
        direction,
      },
    }));
  }

  function selectImage(project: Project, index: number) {
    setGalleryFrames((current) => {
      const currentIndex = current[project.key]?.index ?? 0;
      if (index === currentIndex) return current;
      return { ...current, [project.key]: { index, direction: index > currentIndex ? 1 : -1 } };
    });
  }

  const selectedTitle = selectedProject ? t(`projects.items.${selectedProject.key}.title`) : "";
  const selectedFrame = selectedProject ? galleryFrames[selectedProject.key] ?? firstFrame : firstFrame;

  return (
    <section id="projects" className="work-showcase" aria-labelledby="work-heading">
      <span id="ai" className="work-ai-anchor" aria-hidden="true" />
      <div className="section-shell">
        <motion.div
          className="work-heading"
          initial={still ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: revealEase }}
        >
          <h2 id="work-heading">
            {t("projects.sectionTitleFirst")} <em>{t("projects.sectionTitleLast")}</em>
          </h2>
          <p>{t("projects.sectionSubtitle")}</p>
        </motion.div>

        <div className="work-filters" role="group" aria-label={t("nav.projects")}>
          {categoryKeys.map((category) => {
            const { icon: Icon, projects } = projectCategories[category];
            const active = category === activeCategory;

            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveCategory(category)}
              >
                {active && <motion.span
                  className="work-filter-active"
                  layoutId={still ? undefined : "work-filter-active"}
                  transition={{ duration: still ? 0 : 0.35, ease: revealEase }}
                  aria-hidden="true"
                />}
                <Icon size={16} aria-hidden="true" />
                <span>{t(`projects.categories.${category}.title`)}</span>
                <span className="work-filter-count">{projects.length}</span>
              </button>
            );
          })}
        </div>

        <div className="work-grid">
          {projectCategories[activeCategory].projects.map((project, position) => {
            const frame = galleryFrames[project.key] ?? firstFrame;
            const { index } = frame;
            const count = project.images.length;
            const title = t(`projects.items.${project.key}.title`);

            return (
              <motion.article
                key={project.key}
                className={position === 0 ? "work-card work-card-featured" : "work-card"}
                data-project={project.key}
                initial={still ? false : "hidden"}
                whileInView="visible"
                viewport={{ once: true, amount: 0.11 }}
                variants={{
                  hidden: { opacity: 0, y: 26 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.7, delay: still ? 0 : position * 0.065, ease: revealEase },
                  },
                }}
              >
                <div className="work-cover">
                  <span className="work-cover-orbit" aria-hidden="true" />
                  <motion.div
                    className="work-cover-stage"
                    variants={still ? undefined : {
                      hidden: { scale: 0.84, rotate: -4 },
                      visible: {
                        scale: 1,
                        rotate: 0,
                        transition: { type: "spring", stiffness: 150, damping: 18, delay: 0.09 + position * 0.065 },
                      },
                    }}
                  >
                    <div className="work-cover-sheet" aria-hidden="true" />
                    <div className="work-cover-screen">
                      <ProjectImage project={project} frame={frame} title={title} />
                    </div>
                  </motion.div>

                  {count > 1 && (
                    <GalleryArrows
                      title={title}
                      index={index}
                      count={count}
                      onStep={(direction) => stepImage(project, direction)}
                      onSelect={(imageIndex) => selectImage(project, imageIndex)}
                    />
                  )}
                </div>

                <div className="work-card-copy">
                  <h3>{title}</h3>
                  <p>{t(`projects.items.${project.key}.shortDescription`)}</p>
                  <ProjectTags tech={project.tech} />

                  <div className="work-card-actions">
                    <button
                      className="work-open-project"
                      type="button"
                      aria-haspopup="dialog"
                      aria-label={`${t("projects.viewProject")} — ${title}`}
                      onClick={(event) => {
                        detailTrigger.current = event.currentTarget;
                        setSelectedProject(project);
                      }}
                    >
                      {t("projects.viewProject")}
                      <ArrowUpRight size={17} aria-hidden="true" />
                    </button>
                    {project.github && (
                      <a className="work-card-github" href={project.github} target="_blank" rel="noopener noreferrer" aria-label={t("projects.openGithubFor", { title })}>
                        <Github size={18} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <Dialog.Root open={selectedProject !== null} onOpenChange={(open) => { if (!open) setSelectedProject(null); }}>
        {selectedProject && (
          <Dialog.Portal>
            <Dialog.Overlay className="work-detail-overlay" />
            <Dialog.Content
              className="work-detail"
              onCloseAutoFocus={(event) => {
                event.preventDefault();
                detailTrigger.current?.focus({ preventScroll: true });
              }}
              onKeyDown={(event) => {
                if (selectedProject.images.length < 2) return;
                if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                  event.preventDefault();
                  stepImage(selectedProject, event.key === "ArrowRight" ? 1 : -1);
                }
              }}
            >
              <header className="work-detail-heading">
                <Dialog.Title>{selectedTitle}</Dialog.Title>
                <Dialog.Close className="work-detail-close" aria-label={t("projects.closeProjectDetails")}>
                  <X size={20} aria-hidden="true" />
                </Dialog.Close>
              </header>

              <div className="work-detail-main">
                <div className="work-detail-gallery">
                  <div className="work-detail-image">
                    <ProjectImage project={selectedProject} frame={selectedFrame} title={selectedTitle} />
                  </div>
                  {selectedProject.images.length > 1 && (
                    <div className="work-detail-controls">
                      <GalleryArrows
                        title={selectedTitle}
                        index={selectedFrame.index}
                        count={selectedProject.images.length}
                        onStep={(direction) => stepImage(selectedProject, direction)}
                      />
                      <GalleryDots
                        title={selectedTitle}
                        index={selectedFrame.index}
                        count={selectedProject.images.length}
                        onSelect={(index) => selectImage(selectedProject, index)}
                      />
                    </div>
                  )}
                </div>
                <div className="work-detail-copy">
                  <h3>{t("projects.overview")}</h3>
                  <Dialog.Description>{t(`projects.items.${selectedProject.key}.description`)}</Dialog.Description>
                  <h3>{t("projects.technologies")}</h3>
                  <ProjectTags tech={selectedProject.tech} />
                  {(selectedProject.github || selectedProject.demo) && (
                    <div className="work-detail-links">
                      {selectedProject.github && (
                        <a href={selectedProject.github} target="_blank" rel="noopener noreferrer">
                          <Github size={17} aria-hidden="true" /> GitHub
                        </a>
                      )}
                      {selectedProject.demo && (
                        <a href={selectedProject.demo} target="_blank" rel="noopener noreferrer">
                          <ExternalLink size={17} aria-hidden="true" /> {t("projects.viewProject")}
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </Dialog.Root>
    </section>
  );
}
