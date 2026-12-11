import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useDesignMotion } from "./DesignMotion";
import LanguageSwitcher from "./LanguageSwitcher";
import ThemeToggle from "./ThemeToggle";

const sections = ["home", "projects", "about", "skills", "contact"] as const;
type Section = (typeof sections)[number];

export default function Navigation() {
  const { t } = useTranslation();
  const { still } = useDesignMotion();
  const [active, setActive] = useState<Section>("home");
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame: number | undefined;
    const updateActiveSection = () => {
      frame = undefined;
      const marker = Math.min(190, window.innerHeight * 0.32);
      let current: Section = "home";
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && element.getBoundingClientRect().top <= marker) current = section;
      }
      const atPageEnd = window.scrollY > 0 &&
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
      if (atPageEnd) current = "contact";
      setActive(current);
    };
    const scheduleUpdate = () => {
      if (frame === undefined) frame = requestAnimationFrame(updateActiveSection);
    };
    updateActiveSection();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      if (frame !== undefined) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    const breakpoint = window.matchMedia("(min-width: 881px)");
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    breakpoint.addEventListener("change", closeOnDesktop);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      breakpoint.removeEventListener("change", closeOnDesktop);
    };
  }, [open]);

  return (
    <header className="portfolio-header">
      <div className="portfolio-header-inner section-shell">
        <a className="portfolio-brand" href="#home" onClick={() => setOpen(false)}>
          <span className="portfolio-brand-symbol" aria-hidden="true">ab<span>.</span></span>
          <span>{t("nav.brand")}</span>
        </a>

        <nav className="portfolio-desktop-nav" aria-label={t("studio.navigation")}>
          {(["projects", "about", "skills"] as const).map(section => (
            <a key={section} href={"#" + section} aria-current={active === section ? "location" : undefined}>
              {t("nav." + section)}
            </a>
          ))}
        </nav>

        <div className="portfolio-header-controls">
          <LanguageSwitcher />
          <ThemeToggle />
          <a className="portfolio-header-contact" href="#contact" aria-current={active === "contact" ? "location" : undefined}>
            {t("studio.letsTalk")} <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <button
            type="button"
            ref={menuButton}
            className="portfolio-menu-button"
            aria-expanded={open}
            aria-controls="portfolio-mobile-nav"
            aria-label={t(open ? "nav.closeMenu" : "nav.toggleMenu")}
            onClick={() => setOpen(value => !value)}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.nav
            id="portfolio-mobile-nav"
            className="portfolio-mobile-nav"
            aria-label={t("studio.navigation")}
            initial={still ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={still ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {sections.map(section => (
              <a
                key={section}
                href={"#" + section}
                aria-current={active === section ? "location" : undefined}
                onClick={() => setOpen(false)}
              >
                {t("nav." + section)} <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
