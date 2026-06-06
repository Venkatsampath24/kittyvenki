import { AnimatePresence, motion } from "framer-motion";
import { FaHeart, FaTimes } from "react-icons/fa";
import { couple } from "../data/anniversaryData.js";

export default function FinalPopup({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          className="promise-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="promise-card glass-panel"
            initial={{ opacity: 0, scale: 0.88, y: 28 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <button
              className="icon-button promise-close"
              type="button"
              onClick={onClose}
              aria-label="Close final message"
              title="Close"
            >
              <FaTimes aria-hidden="true" />
            </button>
            <span className="promise-heart" aria-hidden="true">
              <FaHeart />
            </span>
            <h2>{couple.finalQuestion}</h2>
            <p>Because I would choose you in every year, every season, every version of life.</p>
            <div className="promise-actions">
              <button type="button" onClick={onClose}>
                Always
              </button>
              <button type="button" onClick={onClose}>
                Forever
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
