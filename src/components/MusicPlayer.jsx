import { motion } from "framer-motion";
import { FaMusic, FaPause, FaPlay } from "react-icons/fa";
import { useAmbientMusic } from "../hooks/useAmbientMusic.js";
import SectionHeader from "./SectionHeader.jsx";

export default function MusicPlayer({ music }) {
  const localMusic = useAmbientMusic({ autoStart: !music });
  const {
    currentTrack,
    currentTrackIndex,
    isPlaying,
    isAutoplayBlocked,
    toggle,
    trackCount,
  } = music ?? localMusic;

  return (
    <section className="page-section" id="music">
      <SectionHeader
        eyebrow="Music"
        title="A soft song for our first forever"
        copy="A gentle romantic ambience for the anniversary moment."
      />
      <motion.div
        className="music-player glass-panel"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
      >
        <div className="music-icon" aria-hidden="true">
          <FaMusic />
        </div>
        <div className="music-copy">
          <span>
            {currentTrack?.title ?? "Anniversary Song"} {currentTrackIndex + 1} of {trackCount}
          </span>
          <strong>
            {isPlaying ? "Playing your songs" : isAutoplayBlocked ? "Tap anywhere to start" : "Starting..."}
          </strong>
        </div>
        <div className={`music-visualizer ${isPlaying ? "is-playing" : ""}`} aria-hidden="true">
          {Array.from({ length: 18 }, (_, index) => (
            <span key={index} style={{ animationDelay: `${index * 0.07}s` }} />
          ))}
        </div>
        <button
          className="music-button"
          type="button"
          onClick={toggle}
          aria-label={isPlaying ? "Pause music" : "Play music"}
          title={isPlaying ? "Pause" : "Play"}
        >
          {isPlaying ? <FaPause aria-hidden="true" /> : <FaPlay aria-hidden="true" />}
        </button>
      </motion.div>
    </section>
  );
}
