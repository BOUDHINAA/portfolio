import { useRef } from "react";
import { motion, useReducedMotion, useSpring } from "framer-motion";
import { useTranslation } from "react-i18next";

export type RoomSection = "about" | "projects" | "skills" | "contact";
type Props = { onSelect: (section: RoomSection) => void };
const objects: { id: RoomSection; x: number; y: number; label: string }[] = [
  { id: "projects", x: 43, y: 43, label: "01" },
  { id: "skills", x: 79, y: 44, label: "02" },
  { id: "about", x: 27, y: 83, label: "03" },
  { id: "contact", x: 64, y: 40, label: "04" },
];

export default function DeveloperRoom({ onSelect }: Props) {
  const { t, i18n } = useTranslation();
  const reduced = useReducedMotion();
  const bounds = useRef<HTMLDivElement>(null);
  const rotateX = useSpring(0, { stiffness: 65, damping: 25 });
  const rotateY = useSpring(0, { stiffness: 65, damping: 25 });
  return <div className="photo-room" ref={bounds} onPointerMove={event => {
    if (reduced || event.pointerType !== "mouse" || !bounds.current) return;
    const rect = bounds.current.getBoundingClientRect();
    rotateY.set(((event.clientX - rect.left) / rect.width - .5) * 2);
    rotateX.set(-((event.clientY - rect.top) / rect.height - .5) * 1.5);
  }} onPointerLeave={() => { rotateX.set(0); rotateY.set(0); }}>
    <motion.div className="photo-room-stage" style={{ rotateX, rotateY, transformPerspective: 1400 }}>
      <img className="photo-room-image" src={`${import.meta.env.BASE_URL}developer-desk.png`} alt={i18n.language.startsWith("fr") ? "Bureau avec trois écrans, un PC éclairé et un carnet" : "Developer desk with three monitors, an illuminated PC and a notebook"} fetchPriority="high" />
      <div className="desk-light desk-light-cyan" aria-hidden="true" /><div className="desk-light desk-light-violet" aria-hidden="true" />
      {objects.map(object => <button key={object.id} className={`desk-hotspot desk-hotspot-${object.id}`} style={{ left: `${object.x}%`, top: `${object.y}%` }} onClick={() => onSelect(object.id)} aria-label={t(`nav.${object.id}`)}>
        <span className="desk-hotspot-dot" aria-hidden="true">+</span><span className="desk-hotspot-label"><small>{object.label} /</small>{t(`nav.${object.id}`)}<span aria-hidden="true">↗</span></span>
      </button>)}
    </motion.div>
  </div>;
}
