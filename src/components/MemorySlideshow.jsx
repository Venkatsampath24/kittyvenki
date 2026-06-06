import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { memorySlides } from "../data/anniversaryData.js";
import { galleryImages } from "../data/gallery.js";
import SectionHeader from "./SectionHeader.jsx";

export default function MemorySlideshow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const image = galleryImages[activeIndex % galleryImages.length];
  const memory = memorySlides[activeIndex % memorySlides.length];

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % Math.max(galleryImages.length, memorySlides.length));
    }, 3600);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <section className="page-section" id="slideshow">
      <SectionHeader
        eyebrow="Memory Slideshow"
        title="Our memories keep moving"
        copy="A cinematic little loop for the first year of forever."
      />
      <motion.div
        className="slideshow glass-panel"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
      >
        <div className="slideshow-media">
          <motion.img
            key={image.source}
            src={image.source}
            alt={image.title}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
          />
        </div>
        <div className="slideshow-copy">
          <span>{image.title}</span>
          <h3>{memory.title}</h3>
          <p>{memory.text}</p>
          <div className="slideshow-dots">
            {memorySlides.map((slide, index) => (
              <button
                key={slide.title}
                className={index === activeIndex % memorySlides.length ? "is-active" : ""}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show ${slide.title}`}
                title={slide.title}
              />
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
