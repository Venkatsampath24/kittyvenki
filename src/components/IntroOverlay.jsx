import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const STEPS = ["3", "2", "1", "Happy Anniversary"];

export default function IntroOverlay({ isVisible }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isVisible) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      setStep((current) => Math.min(current + 1, STEPS.length - 1));
    }, 850);

    return () => window.clearInterval(intervalId);
  }, [isVisible]);

  return (
    <AnimatePresence>
      {isVisible ? (
        <motion.div
          className="intro-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
        >
          <motion.div
            key={STEPS[step]}
            className="intro-count"
            initial={{ opacity: 0, scale: 0.75 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.15 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            {STEPS[step]}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
