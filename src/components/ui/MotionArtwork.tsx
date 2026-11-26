"use client";

import { motion, useReducedMotion } from "framer-motion";

export function MotionArtwork() {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className="relative mx-auto aspect-square w-full max-w-[480px] lg:ml-auto"
      initial={reduced ? false : { opacity: 0, rotate: -7, scale: 0.92 }}
      animate={reduced ? undefined : { opacity: 1, rotate: 0, scale: 1 }}
      transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="absolute inset-[12%] rotate-12 border border-accent/50"
        animate={reduced ? undefined : { rotate: [12, 16, 12] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-[20%] -rotate-12 border border-line" />
      <motion.div
        className="absolute inset-[28%] bg-accent"
        animate={reduced ? undefined : { scale: [1, 1.04, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute left-1/2 top-1/2 flex size-24 -translate-x-1/2 -translate-y-1/2 -rotate-45 items-center justify-center bg-ink text-accent sm:size-32">
        <span className="text-4xl font-light">↘</span>
      </div>
      <div className="absolute bottom-[6%] left-[4%] font-body text-[10px] font-bold uppercase tracking-[.18em] text-muted">
        Form / Function / Feeling
      </div>
      <div className="absolute right-[4%] top-[5%] font-body text-[10px] font-bold uppercase tracking-[.18em] text-accent">
        N° 001
      </div>
    </motion.div>
  );
}
