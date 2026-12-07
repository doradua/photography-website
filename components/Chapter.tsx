"use client";

import { motion } from "motion/react";

/** Editorial heading: a huge italic word drifting into focus above the title. */
export function Chapter({ word, title }: { word: string; title: string }) {
  return (
    <header className="mb-2">
      <motion.p
        aria-hidden="true"
        className="font-display text-[clamp(5rem,20vw,13rem)] leading-[0.85] font-light text-amber/90 italic"
        initial={{ opacity: 0, filter: "blur(24px)", letterSpacing: "0.06em" }}
        whileInView={{ opacity: 1, filter: "blur(0px)", letterSpacing: "-0.04em" }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        {word}
      </motion.p>
      <h2 className="mt-9 font-display text-2xl md:mt-12 md:text-3xl">
        {title}
      </h2>
    </header>
  );
}
