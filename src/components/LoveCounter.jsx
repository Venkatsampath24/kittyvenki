import { motion } from "framer-motion";
import { FaClock } from "react-icons/fa";
import { couple } from "../data/anniversaryData.js";
import { useLoveCounter } from "../hooks/useLoveCounter.js";
import SectionHeader from "./SectionHeader.jsx";

export default function LoveCounter() {
  const duration = useLoveCounter(couple.weddingDate);
  const stats = [
    ["Years", duration.years],
    ["Months", duration.months],
    ["Days", duration.days],
    ["Hours", duration.hours],
    ["Minutes", duration.minutes],
  ];

  return (
    <section className="page-section" id="counter">
      <SectionHeader
        eyebrow="Love Counter"
        title="Every minute has been ours"
        copy="Counting from the day Venki and Kitty became forever."
      />
      <div className="counter-grid">
        {stats.map(([label, value], index) => (
          <motion.div
            className="counter-card glass-panel"
            key={label}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: index * 0.08 }}
          >
            <FaClock aria-hidden="true" />
            <strong>{String(value).padStart(2, "0")}</strong>
            <span>{label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
