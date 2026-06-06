import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { FaChevronDown, FaHeart } from "react-icons/fa";
import roseImage from "../assets/Rose.jpg";
import { couple } from "../data/anniversaryData.js";

export default function Hero() {
  const [typedText, setTypedText] = useState("");

  const fireworks = useMemo(
    () =>
      Array.from({ length: 8 }, (_, index) => ({
        id: index,
        left: `${12 + ((index * 11) % 78)}%`,
        top: `${14 + ((index * 17) % 52)}%`,
        delay: `${index * 0.28}s`,
      })),
    []
  );

  const confetti = useMemo(
    () =>
      Array.from({ length: 56 }, (_, index) => ({
        id: index,
        left: `${(index * 23) % 100}%`,
        delay: `${(index % 14) * 0.12}s`,
        duration: `${4.5 + (index % 5) * 0.35}s`,
      })),
    []
  );

  useEffect(() => {
    let index = 0;
    setTypedText("");

    const intervalId = window.setInterval(() => {
      index += 1;
      setTypedText(couple.typingText.slice(0, index));

      if (index >= couple.typingText.length) {
        window.clearInterval(intervalId);
      }
    }, 62);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <section className="hero-section" id="home">
      <img className="hero-visual" src={roseImage} alt="" aria-hidden="true" />
      <div className="celebration-layer" aria-hidden="true">
        {fireworks.map((firework) => (
          <span
            key={`firework-${firework.id}`}
            className="firework"
            style={{ left: firework.left, top: firework.top, animationDelay: firework.delay }}
          />
        ))}
        {confetti.map((piece) => (
          <span
            key={`confetti-${piece.id}`}
            className={`confetti confetti--${piece.id % 4}`}
            style={{
              left: piece.left,
              animationDelay: piece.delay,
              animationDuration: piece.duration,
            }}
          />
        ))}
      </div>

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.25, ease: "easeOut" }}
      >
        <motion.div
          className="hero-badge"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.55 }}
        >
          <FaHeart aria-hidden="true" />
          First Wedding Anniversary
        </motion.div>
        <p className="hero-kicker">Happy 1st Wedding Anniversary</p>
        <h1>{couple.names}</h1>
        <p className="hero-date">
          {couple.weddingDisplay} <span aria-hidden="true">{"\u2192"}</span>{" "}
          {couple.anniversaryDisplay}
        </p>
        <p className="typing-line">
          {typedText}
          <span className="typing-cursor" aria-hidden="true" />
        </p>
      </motion.div>

      <a className="scroll-cue" href="#counter" aria-label="Scroll to love counter" title="Love counter">
        <FaChevronDown aria-hidden="true" />
      </a>
    </section>
  );
}
