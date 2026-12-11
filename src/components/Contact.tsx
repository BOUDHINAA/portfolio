import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Github, Linkedin, Send } from "lucide-react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import emailjs from "@emailjs/browser";
import { Reveal, useDesignMotion } from "./DesignMotion";
import { motion } from "framer-motion";

export default function Contact() {
  const { t } = useTranslation();
  const { still } = useDesignMotion();
  const formRef = useRef<HTMLFormElement>(null);
  const [isSending, setIsSending] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  useEffect(() => {
    emailjs.init({
      publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      blockHeadless: true,
      limitRate: { id: "contact-form", throttle: 10000 },
    });
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!formRef.current || isSending) return;

    try {
      setIsSending(true);
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
      );
      toast.success(t("studio.sent"));
      setFormData({ name: "", email: "", message: "" });
    } catch {
      toast.error(t("studio.sendError"));
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="outreach-section section-shell" aria-labelledby="outreach-heading">
      <div className="outreach-panel">
        <motion.div
          aria-hidden="true"
          className="outreach-signal"
          initial={false}
          whileInView={still ? undefined : { opacity: [0.15, 0.82, 0.58], rotate: [-32, 12, 4] }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 1.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="outreach-signal-dot" />
          <span className="outreach-signal-dot" />
        </motion.div>
        <Reveal className="outreach-copy">
          <p className="portfolio-section-kicker">{t("nav.contact")}</p>
          <h2 className="portfolio-section-heading" id="outreach-heading">
            {t("studio.contactTitle")} <em>{t("studio.contactEmphasis")}</em>
          </h2>
          <p className="outreach-description">{t("studio.contactDescription")}</p>
          <a href="mailto:ahmedboudhina@live.com" className="outreach-email">
            ahmedboudhina@live.com
            <ArrowUpRight size={19} aria-hidden="true" />
          </a>
          <div className="outreach-socials">
            <a href="https://github.com/BOUDHINAA" target="_blank" rel="noreferrer">
              <Github size={16} aria-hidden="true" /> GitHub
            </a>
            <a href="https://www.linkedin.com/in/ahmed-boudhina/" target="_blank" rel="noreferrer">
              <Linkedin size={16} aria-hidden="true" /> LinkedIn
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.11}>
          <form ref={formRef} id="contact-form" onSubmit={handleSubmit} className="outreach-form" aria-busy={isSending}>
            <input type="hidden" name="time" value={new Date().toLocaleString()} />
            <div className="outreach-field">
              <label htmlFor="contact-name">{t("studio.nameLabel")}</label>
              <input
                id="contact-name"
                name="name"
                autoComplete="name"
                value={formData.name}
                onChange={event => setFormData({ ...formData, name: event.target.value })}
                placeholder={t("studio.namePlaceholder")}
                required
              />
            </div>
            <div className="outreach-field">
              <label htmlFor="contact-email">{t("studio.emailLabel")}</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                value={formData.email}
                onChange={event => setFormData({ ...formData, email: event.target.value })}
                placeholder="you@example.com"
                required
              />
            </div>
            <div className="outreach-field">
              <label htmlFor="contact-message">{t("studio.messageLabel")}</label>
              <textarea
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={event => setFormData({ ...formData, message: event.target.value })}
                placeholder={t("studio.messagePlaceholder")}
                rows={3}
                required
              />
            </div>
            <button type="submit" className="outreach-send" disabled={isSending}>
              {t(isSending ? "studio.sending" : "studio.send")}
              <span className="outreach-send-icon" aria-hidden="true">
                <Send size={17} /><Send size={17} />
              </span>
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
