import { motion } from "framer-motion";
import { FaEnvelopeOpenText, FaHeart } from "react-icons/fa";
import { loveLetter } from "../data/anniversaryData.js";
import SectionHeader from "./SectionHeader.jsx";

export default function LoveLetter() {
  return (
    <section className="page-section" id="letter">
      <SectionHeader
        eyebrow="Love Letter"
        title="For the woman who is my peace"
        copy="A small letter for a love that keeps becoming bigger."
      />
      <motion.article
        className="letter-card glass-panel"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
      >
        <div className="letter-stamp" aria-hidden="true">
          <FaEnvelopeOpenText />
        </div>
        {loveLetter.map((line, index) => (
          <p key={`${line}-${index}`} className={index === loveLetter.length - 1 ? "letter-signature" : ""}>
            {line}
          </p>
        ))}
        <FaHeart className="letter-heart" aria-hidden="true" />
      </motion.article>
    </section>
  );
}
