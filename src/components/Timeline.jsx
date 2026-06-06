import { motion } from "framer-motion";
import { FaCalendarAlt, FaHeart } from "react-icons/fa";
import { timelineItems } from "../data/anniversaryData.js";
import SectionHeader from "./SectionHeader.jsx";

export default function Timeline() {
  return (
    <section className="page-section" id="timeline">
      <SectionHeader
        eyebrow="Timeline"
        title="The year that made us us"
        copy="Five chapters from our love story, with many more waiting."
      />
      <div className="timeline-list">
        {timelineItems.map((item, index) => (
          <motion.article
            className="timeline-card glass-panel"
            key={item.title}
            initial={{ opacity: 0, x: index % 2 === 0 ? -28 : 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: index * 0.06 }}
          >
            <span className="timeline-dot" aria-hidden="true">
              {index === 2 ? <FaHeart /> : <FaCalendarAlt />}
            </span>
            <div>
              <span>{item.label}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
