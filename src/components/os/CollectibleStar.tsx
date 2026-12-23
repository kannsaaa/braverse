"use client";

import { motion } from "framer-motion";
import type { StarId } from "@/types/os";

interface CollectibleStarProps {
  id: StarId;
  collected: boolean;
  onCollect: (id: StarId) => void;
  hint?: string;
  size?: number;
  className?: string;
}

export function CollectibleStar({
  id,
  collected,
  onCollect,
  hint = "Collect this hidden star!",
  size = 20,
  className = "",
}: CollectibleStarProps) {
  if (collected) return null;

  return (
    <motion.button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onCollect(id);
      }}
      title={hint}
      aria-label={`Collect hidden star: ${hint}`}
      whileHover={{ scale: 1.35, rotate: 20 }}
      whileTap={{ scale: 0.7 }}
      animate={{ opacity: [0.68, 1, 0.68], scale: [0.95, 1.08, 0.95] }}
      transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
      className={`cursor-pointer rounded-full p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f7d08a] ${className}`}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 28 28"
        fill="none"
        className="drop-shadow-[0_0_8px_rgba(255,220,145,0.95)]"
      >
        <path
          d="M14 2L17.1 10.4L26 14L17.1 17.6L14 26L10.9 17.6L2 14L10.9 10.4L14 2Z"
          fill="#ffe49e"
          stroke="#fffaf0"
          strokeWidth="1.5"
        />
        <circle cx="14" cy="14" r="2.2" fill="#fffdf8" />
      </svg>
    </motion.button>
  );
}
