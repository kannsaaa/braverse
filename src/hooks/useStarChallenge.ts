"use client";

import { useCallback, useState } from "react";
import type { StarId } from "@/types/os";

export const TOTAL_STARS = 5;

export function useStarChallenge() {
  const [foundStars, setFoundStars] = useState<StarId[]>([]);
  const [showCelebration, setShowCelebration] = useState(false);

  const collectStar = useCallback((id: StarId) => {
    setFoundStars((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      if (next.length === TOTAL_STARS) {
        window.setTimeout(() => setShowCelebration(true), 280);
      }
      return next;
    });
  }, []);

  const hasStar = useCallback((id: StarId) => foundStars.includes(id), [foundStars]);

  const dismissCelebration = useCallback(() => setShowCelebration(false), []);

  const resetStars = useCallback(() => {
    setFoundStars([]);
    setShowCelebration(false);
  }, []);

  return {
    foundStars,
    foundCount: foundStars.length,
    totalStars: TOTAL_STARS,
    isComplete: foundStars.length === TOTAL_STARS,
    showCelebration,
    collectStar,
    hasStar,
    dismissCelebration,
    resetStars,
  };
}
