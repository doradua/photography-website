"use client";

import { useRef, useState, type PointerEvent } from "react";
import { Chapter } from "./Chapter";
import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion } from "motion/react";
import { photos } from "@/lib/photos";
import { Picture } from "./Picture";

/** Twist with two fingers, drag the dial, or use the arrow keys. Settles on quarter turns. */
export function Rotate() {
  const angle = useMotionValue(0);
  const [degrees, setDegrees] = useState(0);
  const reduce = useReducedMotion();
  const fingers = useRef(new Map<number, { x: number; y: number }>());
  const lastTwist = useRef<number | null>(null);

  useMotionValueEvent(angle, "change", (v) => setDegrees(((Math.round(v) % 360) + 360) % 360));

  const settle = (to = Math.round(angle.get() / 90) * 90) => {
    if (reduce) angle.set(to);
    else animate(angle, to, { type: "spring", stiffness: 300, damping: 26 });
  };

  const twist = () => {
    const [a, b] = [...fingers.current.values()];
    return (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
  };

  const down = (e: PointerEvent) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    fingers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (fingers.current.size === 2) {
      angle.stop();
      lastTwist.current = twist();
    }
  };

  const move = (e: PointerEvent) => {
    if (!fingers.current.has(e.pointerId)) return;
    fingers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (fingers.current.size !== 2 || lastTwist.current === null) return;
    const now = twist();
    const delta = ((now - lastTwist.current + 540) % 360) - 180; // shortest way round
    angle.set(angle.get() + delta);
    lastTwist.current = now;
  };

  const up = (e: PointerEvent) => {
    fingers.current.delete(e.pointerId);
    if (lastTwist.current !== null && fingers.current.size < 2) {
      lastTwist.current = null;
      settle();
    }
  };

  // Dial: horizontal drag turns the photo.
  const drag = useRef<{ x: number; start: number } | null>(null);

  return (
    <section className="mx-auto max-w-3xl px-5 py-20 text-center">
      <Chapter word="Angle" title="Turn the frame" />
      <p className="mt-3 text-muted">A new angle changes the whole picture. Twist with two fingers or drag the dial.</p>
      <div className="mx-auto mt-8 grid aspect-square w-full max-w-sm place-items-center">
        <motion.div style={{ rotate: angle }} className="aspect-square w-[70%] touch-pan-y overflow-hidden rounded-2xl shadow-2xl" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
          <Picture photo={photos[3]} />
        </motion.div>
      </div>
      <output className="block font-display text-2xl tabular-nums text-amber">{degrees}°</output>
      <div
        role="slider"
        tabIndex={0}
        aria-label="Rotation"
        aria-valuemin={0}
        aria-valuemax={359}
        aria-valuenow={degrees}
        className="relative mx-auto mt-3 h-14 max-w-sm cursor-grab touch-none overflow-hidden rounded-full border border-muted/30 select-none active:cursor-grabbing"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          angle.stop();
          drag.current = { x: e.clientX, start: angle.get() };
        }}
        onPointerMove={(e) => {
          if (drag.current) angle.set(drag.current.start + (e.clientX - drag.current.x) * 0.8);
        }}
        onPointerUp={() => {
          drag.current = null;
          settle();
        }}
        onPointerCancel={() => {
          drag.current = null;
          settle();
        }}
        onKeyDown={(e) => {
          const step = e.key === "ArrowRight" || e.key === "ArrowUp" ? 90 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -90 : 0;
          if (!step) return;
          e.preventDefault();
          settle(Math.round(angle.get() / 90) * 90 + step);
        }}
      >
        <div className="absolute inset-0 [background-image:repeating-linear-gradient(90deg,var(--color-muted)_0_1px,transparent_1px_12px)] opacity-60" style={{ backgroundPositionX: degrees * 1.25 }} />
        <div className="absolute inset-y-2 left-1/2 w-0.5 -translate-x-1/2 bg-amber" />
      </div>
    </section>
  );
}
