"use client";

import { useState } from "react";
import { Chapter } from "./Chapter";
import { motion } from "motion/react";

const speeds = [
  { label: "1/1000", blur: 0, text: "Frozen. Every blade is sharp." },
  { label: "1/250", blur: 8, text: "Almost still, with a hint of movement." },
  { label: "1/60", blur: 28, text: "Movement starts to show." },
  { label: "1/15", blur: 75, text: "The blades smear into each other." },
  { label: "1s", blur: 360, text: "Only a ring of light is left." },
];

/** A pinwheel seen through a slow shutter: stacked copies spread over the blur angle. */
export function Shutter() {
  const [index, setIndex] = useState(0);
  const { blur, label, text } = speeds[index];
  const copies = blur === 0 ? 1 : 24;

  return (
    <section className="mx-auto max-w-3xl px-5 py-20 text-center">
      <Chapter word="Time" title="Choose the shutter speed" />
      <p className="mt-3 min-h-12 text-muted" aria-live="polite">{text}</p>
      <svg viewBox="-100 -100 200 200" className="mx-auto mt-4 w-64 motion-safe:animate-[spin_7s_linear_infinite] md:w-80" aria-hidden="true">
        {Array.from({ length: copies }, (_, c) => (
          <g key={c} transform={`rotate(${(c / copies) * blur})`} opacity={copies === 1 ? 1 : 0.14}>
            {[0, 90, 180, 270].map((a) => (
              <path key={a} transform={`rotate(${a})`} d="M0 0 C 10 -50, 45 -85, 80 -60 C 55 -45, 30 -20, 0 0Z" fill={a % 180 ? "#f3e9df" : "#e8843c"} />
            ))}
          </g>
        ))}
        <circle r="9" fill="#17100d" stroke="#f3e9df" strokeWidth="3" />
      </svg>
      <div role="radiogroup" aria-label="Shutter speed" className="mt-8 flex flex-wrap justify-center gap-2">
        {speeds.map((speed, i) => (
          <label key={speed.label} className="relative inline-flex min-h-11 cursor-pointer items-center rounded-full border border-muted/40 px-5 tabular-nums has-focus-visible:outline-2 has-focus-visible:outline-amber">
            <input type="radio" name="speed" className="sr-only" checked={index === i} onChange={() => setIndex(i)} />
            {index === i && <motion.span layoutId="speed-pill" className="absolute inset-0 rounded-full bg-amber" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
            <span className={`relative ${index === i ? "font-semibold text-night" : ""}`}>{speed.label}</span>
          </label>
        ))}
      </div>
      <p className="sr-only">Selected: {label}</p>
    </section>
  );
}
