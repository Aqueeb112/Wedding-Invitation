import { useEffect } from "react";
import { useBackgroundMusic } from "./useBackgroundMusic.js";

/**
 * Background music with one-time gesture unlock. Does not auto-call start on mount
 * (avoids fighting with pause and browser autoplay rules).
 */
export function useInvitationMusic(options) {
  const { playing, error, start, pause, toggle } = useBackgroundMusic(options);

  useEffect(() => {
    const unlock = () => {
      start();
    };
    window.addEventListener("pointerdown", unlock, { once: true });
    window.addEventListener("keydown", unlock, { once: true });
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, [start]);

  return { playing, error, start, pause, toggle };
}