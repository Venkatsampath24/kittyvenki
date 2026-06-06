import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { FaCameraRetro, FaChevronLeft, FaChevronRight, FaTimes } from "react-icons/fa";
import { galleryImages } from "../data/gallery.js";
import SectionHeader from "./SectionHeader.jsx";

export default function PhotoGallery() {
  const [activeIndex, setActiveIndex] = useState(null);
  const activeImage = activeIndex === null ? null : galleryImages[activeIndex];

  const moveLightbox = (direction) => {
    setActiveIndex((current) => {
      if (current === null) {
        return current;
      }

      return (current + direction + galleryImages.length) % galleryImages.length;
    });
  };

  useEffect(() => {
    const onKeyDown = (event) => {
      if (activeIndex === null) {
        return;
      }

      if (event.key === "Escape") {
        setActiveIndex(null);
      }

      if (event.key === "ArrowRight") {
        moveLightbox(1);
      }

      if (event.key === "ArrowLeft") {
        moveLightbox(-1);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex]);

  return (
    <section className="page-section" id="gallery">
      <SectionHeader
        eyebrow="Photo Gallery"
        title="Little frames of forever"
        copy="Soft memories, sweet smiles, and the first year kept close."
      />
      <div className="gallery-grid">
        {galleryImages.map((image, index) => (
          <motion.button
            type="button"
            className="gallery-card"
            key={`${image.title}-${index}`}
            onClick={() => setActiveIndex(index)}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            title={image.title}
          >
            <img src={image.source} alt={image.title} />
            <span className="gallery-overlay">
              <FaCameraRetro aria-hidden="true" />
              <span>{image.title}</span>
            </span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {activeImage ? (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              className="icon-button lightbox-close"
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close gallery preview"
              title="Close"
            >
              <FaTimes aria-hidden="true" />
            </button>
            <button
              className="icon-button lightbox-arrow lightbox-arrow--left"
              type="button"
              onClick={() => moveLightbox(-1)}
              aria-label="Previous photo"
              title="Previous"
            >
              <FaChevronLeft aria-hidden="true" />
            </button>
            <motion.figure
              className="lightbox-frame"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.96 }}
              transition={{ duration: 0.35 }}
            >
              <img src={activeImage.source} alt={activeImage.title} />
              <figcaption>
                <strong>{activeImage.title}</strong>
                <span>{activeImage.caption}</span>
              </figcaption>
            </motion.figure>
            <button
              className="icon-button lightbox-arrow lightbox-arrow--right"
              type="button"
              onClick={() => moveLightbox(1)}
              aria-label="Next photo"
              title="Next"
            >
              <FaChevronRight aria-hidden="true" />
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
