import { motion } from "framer-motion";
import { FaHeart } from "react-icons/fa";
import { reasons } from "../data/anniversaryData.js";
import SectionHeader from "./SectionHeader.jsx";

export default function Reasons() {
  return (
    <section className="page-section" id="reasons">
      <SectionHeader
        eyebrow="Reasons"
        title="Why I love you"
        copy="A few reasons, from a heart that could keep going."
      />
      <div className="reasons-grid">
        {reasons.map((reason, index) => (
          <motion.article
            className="reason-card glass-panel"
            key={reason}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{ duration: 0.55, delay: index * 0.07 }}
          >
            <span aria-hidden="true">
              <FaHeart />
            </span>
            <p>{reason}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
