import { useCallback, useEffect, useRef, useState } from "react";

const PLAYLIST = [
  {
    title: "Anniversary Song 1",
    source: "/music/anniversary-song-1.mpeg",
  },
  {
    title: "Anniversary Song 2",
    source: "/music/anniversary-song-2.mpeg",
  },
];

export function useAmbientMusic({ autoStart = false } = {}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isAutoplayBlocked, setIsAutoplayBlocked] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const audioRef = useRef(null);
  const audioCleanupRef = useRef(null);
  const autoStartTriedRef = useRef(false);
  const currentTrackIndexRef = useRef(0);
  const playTrackRef = useRef(null);
  const userPausedRef = useRef(false);

  const createAudio = useCallback(() => {
    if (audioRef.current) {
      return audioRef.current;
    }

    const audio = new Audio(PLAYLIST[currentTrackIndexRef.current].source);
    audio.preload = "auto";
    audio.volume = 0.82;

    const playNextTrack = () => {
      if (userPausedRef.current) {
        return;
      }

      const nextTrackIndex = (currentTrackIndexRef.current + 1) % PLAYLIST.length;
      playTrackRef.current?.(nextTrackIndex);
    };

    const markPlaying = () => setIsPlaying(true);
    const markPaused = () => {
      if (!audio.ended) {
        setIsPlaying(false);
      }
    };

    audio.addEventListener("ended", playNextTrack);
    audio.addEventListener("play", markPlaying);
    audio.addEventListener("pause", markPaused);

    audioCleanupRef.current = () => {
      audio.removeEventListener("ended", playNextTrack);
      audio.removeEventListener("play", markPlaying);
      audio.removeEventListener("pause", markPaused);
    };
    audioRef.current = audio;

    return audio;
  }, []);

  const playTrack = useCallback(
    async (trackIndex = currentTrackIndexRef.current) => {
      const normalizedIndex = (trackIndex + PLAYLIST.length) % PLAYLIST.length;
      const audio = createAudio();

      currentTrackIndexRef.current = normalizedIndex;
      setCurrentTrackIndex(normalizedIndex);

      if (!audio.src.endsWith(PLAYLIST[normalizedIndex].source)) {
        audio.src = PLAYLIST[normalizedIndex].source;
        audio.load();
      }

      try {
        await audio.play();
        setIsPlaying(true);
        setIsAutoplayBlocked(false);
        return true;
      } catch (error) {
        setIsPlaying(false);
        setIsAutoplayBlocked(true);
        return false;
      }
    },
    [createAudio]
  );

  useEffect(() => {
    playTrackRef.current = playTrack;
  }, [playTrack]);

  const start = useCallback(async () => {
    userPausedRef.current = false;
    return playTrack(currentTrackIndexRef.current);
  }, [playTrack]);

  const stop = useCallback(() => {
    userPausedRef.current = true;
    audioRef.current?.pause();
    setIsPlaying(false);
  }, []);

  const toggle = useCallback(() => {
    if (audioRef.current && !audioRef.current.paused) {
      stop();
      return;
    }

    start();
  }, [start, stop]);

  useEffect(() => {
    if (!autoStart || autoStartTriedRef.current) {
      return undefined;
    }

    autoStartTriedRef.current = true;
    let isDisposed = false;

    const unlockAudio = async () => {
      if (isDisposed || userPausedRef.current || (audioRef.current && !audioRef.current.paused)) {
        return;
      }

      await start();
    };

    const unlockEvents = ["pointerdown", "touchstart", "keydown", "scroll"];

    const addUnlockListeners = () => {
      unlockEvents.forEach((eventName) => {
        window.addEventListener(eventName, unlockAudio, { once: true, passive: true });
      });
    };

    const removeUnlockListeners = () => {
      unlockEvents.forEach((eventName) => {
        window.removeEventListener(eventName, unlockAudio);
      });
    };

    start().then((started) => {
      if (!started && !isDisposed) {
        addUnlockListeners();
      }
    });

    return () => {
      isDisposed = true;
      removeUnlockListeners();
    };
  }, [autoStart, start]);

  useEffect(
    () => () => {
      audioRef.current?.pause();
      audioCleanupRef.current?.();
      audioRef.current = null;
    },
    []
  );

  return {
    currentTrack: PLAYLIST[currentTrackIndex],
    currentTrackIndex,
    isAutoplayBlocked,
    isPlaying,
    start,
    stop,
    toggle,
    trackCount: PLAYLIST.length,
  };
}
