"use client";

import { useEffect, useId } from "react";
import { motion, useReducedMotion, useSpring, useTransform } from "motion/react";

const BLADES = 7;
const RIM = 96;

const point = (radius: number, angle: number) =>
  `${(100 + radius * Math.cos(angle)).toFixed(2)} ${(100 + radius * Math.sin(angle)).toFixed(2)}`;

function corners(radius: number) {
  const turn = (radius / RIM) * 1.2; // blades twist as they open
  return Array.from({ length: BLADES }, (_, i) => turn + (i * 2 * Math.PI) / BLADES);
}

/** Aperture diaphragm. `opening` goes from 0 (nearly closed) to 1 (wide open). */
export function Iris({ opening, className = "" }: { opening: number; className?: string }) {
  const reduce = useReducedMotion();
  const glass = useId();
  const radius = useSpring(12 + opening * 58, { stiffness: 90, damping: 18 });

  useEffect(() => {
    const target = 12 + opening * 58;
    if (reduce) radius.jump(target);
    else radius.set(target);
  }, [opening, radius, reduce]);

  const blades = useTransform(radius, (r) => {
    const hole = corners(r).map((a, i) => `${i ? "L" : "M"}${point(r, a)}`).join(" ");
    return `M${point(RIM, 0)} A${RIM} ${RIM} 0 1 1 ${point(RIM, Math.PI)} A${RIM} ${RIM} 0 1 1 ${point(RIM, 0)} Z ${hole} Z`;
  });
  const edges = useTransform(radius, (r) =>
    corners(r)
      .map((a) => `M${point(r, a)} L${point(RIM, a + Math.acos(r / RIM))}`)
      .join(" "),
  );

  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={glass} cx="0.46" cy="0.42" r="0.5">
          <stop offset="0" stopColor="#ffd9a0" />
          <stop offset="0.28" stopColor="#e8843c" />
          <stop offset="0.62" stopColor="#8a2f12" />
          <stop offset="1" stopColor="#1c0905" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r={RIM} fill={`url(#${glass})`} />
      <motion.path d={blades} fill="#0d0705" fillOpacity="0.93" fillRule="evenodd" />
      <motion.path d={edges} stroke="#7a4a30" strokeWidth="0.6" fill="none" />
      <circle cx="100" cy="100" r={RIM} fill="none" stroke="#3a241a" strokeWidth="3" />
    </svg>
  );
}
