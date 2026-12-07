"use client";

import { useState } from "react";
import { Chapter } from "./Chapter";
import { motion } from "motion/react";
import { photos } from "@/lib/photos";
import { Picture } from "./Picture";

const STOPS = 24; // ticks across -2 EV .. +2 EV

export function Exposure() {
  const [tick, setTick] = useState(STOPS / 2);
  const ev = (tick - STOPS / 2) / (STOPS / 4);
  const label = `${ev > 0 ? "+" : ""}${ev.toFixed(1)} EV`;

  return (
    <section className="mx-auto max-w-3xl px-5 py-20 text-center">
      <Chapter word="Light" title="Set the exposure" />
      <p className="mt-3 text-muted">Drag the ruler. Every full stop doubles or halves the light.</p>
      <div className="mt-8 aspect-[4/3] overflow-hidden rounded-3xl" style={{ filter: `brightness(${Math.pow(2, ev * 0.7)})` }}>
        <Picture photo={photos[0]} />
      </div>
      <output className="mt-6 block font-display text-2xl tabular-nums text-amber">{label}</output>
      <div className="relative mt-2 h-16 rounded-xl focus-within:outline-2 focus-within:outline-amber">
        <div className="flex h-full items-center justify-between" aria-hidden="true">
          {Array.from({ length: STOPS + 1 }, (_, i) => {
            const near = Math.max(0, 1 - Math.abs(i - tick) / 4);
            return (
              <motion.span
                key={i}
                className={`w-0.5 rounded-full ${i === tick ? "bg-amber" : i % 6 === 0 ? "bg-ink" : "bg-muted/50"}`}
                style={{ height: 40 }}
                initial={false}
                animate={{ scaleY: 0.35 + near * 0.65 }}
                transition={{ type: "spring", stiffness: 500, damping: 22 }}
              />
            );
          })}
        </div>
        <input type="range" min={0} max={STOPS} value={tick} onChange={(e) => setTick(Number(e.target.value))} aria-label="Exposure compensation" aria-valuetext={label} className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0" />
      </div>
    </section>
  );
}
