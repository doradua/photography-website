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
  // The number of the shot while the picture is held, 0 while the view is live.
  const [shot, setShot] = useState(0);
  const [taken, setTaken] = useState(0);
  const capture = () => {
    if (shot) return setShot(0);
    setTaken(taken + 1);
    setShot(taken + 1);
  };

  return (
    <section className="mx-auto max-w-3xl px-5 py-20 text-center">
      <Chapter word="Time" title="Choose the shutter speed" />
      <p className="mt-3 min-h-12 text-muted" aria-live="polite">{text}</p>
      {/* Viewfinder: corner marks, and a flash when the shutter fires. */}
      <div className="relative mx-auto mt-4 w-72 p-4 md:w-[22rem]">
        {["top-0 left-0 border-t-2 border-l-2", "top-0 right-0 border-t-2 border-r-2", "bottom-0 left-0 border-b-2 border-l-2", "right-0 bottom-0 border-r-2 border-b-2"].map((corner) => (
          <span key={corner} aria-hidden="true" className={`absolute size-6 transition-colors ${shot ? "border-amber" : "border-muted/50"} ${corner}`} />
        ))}
        <svg viewBox="-100 -100 200 200" className="relative w-full motion-safe:animate-[spin_7s_linear_infinite]" style={{ animationPlayState: shot ? "paused" : "running" }} aria-hidden="true">
          {Array.from({ length: copies }, (_, c) => (
            <g key={c} transform={`rotate(${(c / copies) * blur})`} opacity={copies === 1 ? 1 : 0.14}>
              {[0, 90, 180, 270].map((a) => (
                <path key={a} transform={`rotate(${a})`} d="M0 0 C 10 -50, 45 -85, 80 -60 C 55 -45, 30 -20, 0 0Z" fill={a % 180 ? "#f3e9df" : "#e8843c"} />
              ))}
            </g>
          ))}
          <circle r="9" fill="#17100d" stroke="#f3e9df" strokeWidth="3" />
        </svg>
        {shot > 0 && <motion.div key={shot} aria-hidden="true" className="pointer-events-none absolute inset-0 bg-ink motion-reduce:hidden" initial={{ opacity: 0.85 }} animate={{ opacity: 0 }} transition={{ duration: 0.45, ease: "easeOut" }} />}
      </div>
      <p className="mt-3 min-h-6 text-sm tabular-nums text-muted" aria-live="polite">
        {shot ? `Captured at ${label}` : "Live view"}
      </p>
      <button type="button" onClick={capture} className="mt-2 inline-flex min-h-12 cursor-pointer items-center gap-3 rounded-full border border-ink/70 py-2 pr-6 pl-2 font-semibold transition-transform active:scale-95">
        <span aria-hidden="true" className={`size-8 rounded-full border-4 border-night transition-colors ${shot ? "bg-ink" : "bg-amber"} outline-2 outline-ink/70`} />
        {shot ? "Shoot again" : "Capture"}
      </button>
      <div role="radiogroup" aria-label="Shutter speed" className="mt-8 flex flex-wrap justify-center gap-2">
        {speeds.map((speed, i) => (
          <label key={speed.label} className="relative inline-flex min-h-11 cursor-pointer items-center rounded-full border border-muted/40 px-5 tabular-nums has-focus-visible:outline-2 has-focus-visible:outline-amber">
            <input type="radio" name="speed" className="sr-only" checked={index === i} onChange={() => {
              setIndex(i);
              setShot(0);
            }} />
            {index === i && <motion.span layoutId="speed-pill" className="absolute inset-0 rounded-full bg-amber" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
            <span className={`relative ${index === i ? "font-semibold text-night" : ""}`}>{speed.label}</span>
          </label>
        ))}
      </div>
      <p className="sr-only">Selected: {label}</p>
    </section>
  );
}
