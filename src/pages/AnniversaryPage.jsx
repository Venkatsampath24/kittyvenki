import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { FaArrowLeft, FaArrowRight, FaGift, FaHeart, FaMusic } from "react-icons/fa";
import FinalPopup from "../components/FinalPopup.jsx";
import FloatingHearts from "../components/FloatingHearts.jsx";
import Hero from "../components/Hero.jsx";
import IntroOverlay from "../components/IntroOverlay.jsx";
import LoveCounter from "../components/LoveCounter.jsx";
import LoveLetter from "../components/LoveLetter.jsx";
import MemorySlideshow from "../components/MemorySlideshow.jsx";
import MusicPlayer from "../components/MusicPlayer.jsx";
import PhotoGallery from "../components/PhotoGallery.jsx";
import Reasons from "../components/Reasons.jsx";
import Timeline from "../components/Timeline.jsx";
import { couple } from "../data/anniversaryData.js";
import { useAmbientMusic } from "../hooks/useAmbientMusic.js";

const steps = [
  {
    key: "hero",
    label: "Wish",
    button: "Open the next surprise",
    render: () => <Hero />,
  },
  {
    key: "letter",
    label: "Letter",
    button: "Read what comes next",
    render: () => <LoveLetter />,
  },
  {
    key: "counter",
    label: "Love Counter",
    button: "Show our memories",
    render: () => <LoveCounter />,
  },
  {
    key: "gallery",
    label: "Gallery",
    button: "Play our song moment",
    render: () => <PhotoGallery />,
  },
  {
    key: "music",
    label: "Music",
    button: "Open our timeline",
    render: (music) => <MusicPlayer music={music} />,
  },
  {
    key: "timeline",
    label: "Timeline",
    button: "Show why I love you",
    render: () => <Timeline />,
  },
  {
    key: "reasons",
    label: "Reasons",
    button: "See the final memory",
    render: () => <Reasons />,
  },
  {
    key: "slideshow",
    label: "Memories",
    button: "Open the final question",
    render: () => <MemorySlideshow />,
  },
];

export default function AnniversaryPage() {
  const [hasOpened, setHasOpened] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [showIntro, setShowIntro] = useState(false);
  const [showPromise, setShowPromise] = useState(false);
  const music = useAmbientMusic({ autoStart: hasOpened });

  const progress = useMemo(
    () => Math.round(((activeStep + 1) / steps.length) * 100),
    [activeStep]
  );

  useEffect(() => {
    if (!showIntro) {
      return undefined;
    }

    const introTimer = window.setTimeout(() => setShowIntro(false), 3900);

    return () => window.clearTimeout(introTimer);
  }, [showIntro]);

  const openSurprise = async () => {
    setHasOpened(true);
    setShowIntro(true);
    await music.start();
  };

  const goNext = () => {
    if (activeStep === steps.length - 1) {
      setShowPromise(true);
      return;
    }

    setActiveStep((current) => current + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goBack = () => {
    setActiveStep((current) => Math.max(current - 1, 0));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentStep = steps[activeStep];

  return (
    <div className="app-shell surprise-shell">
      <FloatingHearts />
      <IntroOverlay isVisible={showIntro} />

      {!hasOpened ? (
        <main className="gift-cover">
          <motion.div
            className="gift-card glass-panel"
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, ease: "easeOut" }}
          >
            <div className="gift-icon" aria-hidden="true">
              <FaGift />
            </div>
            <span>Only for Kitty</span>
            <h1>Venki made a little anniversary surprise for you.</h1>
            <p>Click once, then open each memory step by step.</p>
            <button className="primary-surprise-button" type="button" onClick={openSurprise}>
              <FaHeart aria-hidden="true" />
              Open My Surprise
            </button>
            <small>
              <FaMusic aria-hidden="true" />
              Your two songs start with this click and keep playing through the journey.
            </small>
          </motion.div>
        </main>
      ) : (
        <>
          <header className="journey-topbar">
            <div>
              <strong>{couple.names}</strong>
              <span>
                Step {activeStep + 1} of {steps.length}: {currentStep.label}
              </span>
            </div>
            <div className="journey-music">
              <FaMusic aria-hidden="true" />
              <span>{music.isPlaying ? `${music.currentTrack.title} playing` : "Tap play if muted"}</span>
            </div>
          </header>

          <main className="journey-stage">
            <div className="journey-progress" aria-label={`Surprise progress ${progress}%`}>
              <span style={{ width: `${progress}%` }} />
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                className="journey-step"
                key={currentStep.key}
                initial={{ opacity: 0, y: 28, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -22, scale: 0.98 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              >
                {currentStep.render(music)}
              </motion.div>
            </AnimatePresence>
          </main>

          <footer className="journey-controls">
            <button type="button" onClick={goBack} disabled={activeStep === 0}>
              <FaArrowLeft aria-hidden="true" />
              Back
            </button>
            <button type="button" onClick={goNext}>
              {currentStep.button}
              <FaArrowRight aria-hidden="true" />
            </button>
          </footer>
        </>
      )}

      <FinalPopup isOpen={showPromise} onClose={() => setShowPromise(false)} />
    </div>
  );
}
