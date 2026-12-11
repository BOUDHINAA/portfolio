import { useEffect } from "react";
import { motion, useScroll } from "framer-motion";
import { useTranslation } from "react-i18next";
import About from "@/components/About";
import Contact from "@/components/Contact";
import { DesignMotion, useDesignMotion } from "@/components/DesignMotion";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navigation from "@/components/Navigation";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import WorkspacePreview from "@/components/WorkspacePreview";
import "@/portfolio.css";

function ReadingProgress() {
  const { still } = useDesignMotion();
  const { scrollYProgress } = useScroll();
  return still ? null : <motion.div className="portfolio-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />;
}

export default function Index() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.documentElement.lang = i18n.resolvedLanguage || "en";
  }, [i18n.resolvedLanguage]);

  return (
    <DesignMotion>
      <a className="portfolio-skip" href="#main-content">{t("studio.skipContent")}</a>
      <Navigation />
      <ReadingProgress />
      <main id="main-content" tabIndex={-1} className="portfolio-main">
        <Hero workspace={<WorkspacePreview />} />
        <Projects />
        <About />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </DesignMotion>
  );
}
