import { useRef, useState, type PointerEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Code2, Download, Github, Linkedin, MapPin, Shuffle, Sparkle } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useDesignMotion } from "./DesignMotion";

const heroReveal = {
  hidden: { opacity: 0, y: 28, rotate: -1.5 },
  visible: { opacity: 1, y: 0, rotate: 0 },
};

const portraitPalettes = ["cobalt", "coral", "violet"] as const;
const portraitSparks = ["top", "upper-right", "right", "bottom", "lower-left", "left"] as const;

export default function Hero({ workspace }: { workspace: ReactNode }) {
  const { t } = useTranslation();
  const { still } = useDesignMotion();
  const [remix, setRemix] = useState(0);
  const palette = portraitPalettes[remix % portraitPalettes.length];
  const stage = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stage, offset: ["start 0.3", "end start"] });
  const orbitY = useTransform(scrollYProgress, [0, 1], [0, 68]);
  const x = useSpring(0, { stiffness: 105, damping: 19 });
  const y = useSpring(0, { stiffness: 105, damping: 19 });
  const patternX = useTransform(x, value => -value * 1.7);
  const patternY = useTransform(y, value => -value * 1.2);

  const movePortrait = (event: PointerEvent<HTMLDivElement>) => {
    if (still || event.pointerType !== "mouse" || !stage.current) return;
    const rect = stage.current.getBoundingClientRect();
    x.set(((event.clientX - rect.left) / rect.width - 0.5) * 20);
    y.set(((event.clientY - rect.top) / rect.height - 0.5) * 14);
  };

  const resetPortrait = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section id="home" className="portfolio-hero section-shell" aria-labelledby="hero-title">
      <div className="portfolio-hero-layout">
        <motion.div
          className="portfolio-hero-copy"
          initial={still ? false : "hidden"}
          animate="visible"
          transition={{ staggerChildren: 0.105 }}
        >
          <motion.p className="portfolio-hero-role" variants={heroReveal}>
            <Sparkle size={14} strokeWidth={2.4} aria-hidden="true" />
            {t("portfolio.role")}
          </motion.p>
          <motion.h1 id="hero-title" variants={heroReveal}>
            {t("hero.titleFirst")} <em>{t("hero.titleLast")}<span className="hero-name-dot" aria-hidden="true">.</span></em>
          </motion.h1>
          <motion.p className="portfolio-hero-description" variants={heroReveal}>
            {t("portfolio.description")}
          </motion.p>
          <motion.div className="portfolio-hero-actions" variants={heroReveal}>
            <a className="portfolio-button" href="#projects">
              {t("studio.viewWork")} <ArrowUpRight size={19} aria-hidden="true" />
            </a>
            <a className="portfolio-button portfolio-button--plain" href={import.meta.env.BASE_URL + "files/Ahmed_Boudhina_CV.pdf"} download>
              <Download size={17} aria-hidden="true" /> {t("hero.resume")}
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="portfolio-portrait"
          data-palette={palette}
          ref={stage}
          initial={still ? false : { opacity: 0, y: 27, scale: 0.96, rotate: 2.5 }}
          animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
          transition={{ duration: still ? 0 : 0.85, delay: still ? 0 : 0.12 }}
          onPointerMove={movePortrait}
          onPointerLeave={resetPortrait}
        >
          <AnimatePresence initial={false}>
            <motion.div
              key={palette}
              className="portrait-color-wash"
              data-palette={palette}
              initial={still ? false : { opacity: 0, scale: 1.11 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: still ? 0 : 0.52 }}
              aria-hidden="true"
            />
          </AnimatePresence>
          <motion.div className="portrait-orbit-depth" style={still ? undefined : { y: orbitY }} aria-hidden="true">
            <motion.div className="portrait-art" style={still ? undefined : { x: patternX, y: patternY }}>
              <div className="portrait-grid" />
              <div className="portrait-orbits"><span /><span /><span /></div>
              <Sparkle className="portrait-star portrait-star--left" />
              <Sparkle className="portrait-star portrait-star--right" />
              <span className="portrait-spark-dot" />
            </motion.div>
          </motion.div>
          <motion.img
            className="portrait-subject"
            src={import.meta.env.BASE_URL + "portrait.webp"}
            alt={t("hero.photoAlt")}
            width={960}
            height={960}
            fetchPriority="high"
            style={still ? undefined : { x, y }}
          />
          <div className="portrait-fade" aria-hidden="true" />
          <div className="portrait-symbol" aria-hidden="true"><Code2 size={25} strokeWidth={1.9} /></div>
          {remix > 0 && !still && (
            <div className="portrait-burst" key={remix} aria-hidden="true">
              {portraitSparks.map(spark => <span key={spark} className={"portrait-burst-" + spark} />)}
            </div>
          )}
          <button
            type="button"
            className="portrait-remix"
            aria-label={t("portfolio.remixLabel")}
            onClick={() => setRemix(value => value + 1)}
          >
            <Shuffle key={remix} className={remix > 0 ? "portrait-remix-shuffle" : undefined} size={17} aria-hidden="true" />
            {t("portfolio.remix")}
          </button>
          <span className="sr-only" aria-live="polite">{remix > 0 && t("portfolio.palette." + palette)}</span>
          <div className="portrait-caption-bar">
            <span className="portrait-status" aria-hidden="true" />
            {t("portfolio.availability")}
          </div>
        </motion.div>
      </div>

      <div className="portfolio-hero-meta">
        <a href="#projects" className="portfolio-scroll-link">
          <ArrowDown size={17} aria-hidden="true" />
          <span>{t("portfolio.scrollToWork")}</span>
        </a>
        <span className="portfolio-location"><MapPin size={15} aria-hidden="true" />{t("about.location")}</span>
        <div className="portfolio-hero-links">
          {workspace}
          <a href="https://github.com/BOUDHINAA" target="_blank" rel="noreferrer" aria-label={t("hero.githubLabel")}><Github size={18} aria-hidden="true" /></a>
          <a href="https://www.linkedin.com/in/ahmed-boudhina/" target="_blank" rel="noreferrer" aria-label={t("hero.linkedinLabel")}><Linkedin size={18} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
