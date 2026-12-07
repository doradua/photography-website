"use client";

import { useId } from "react";
import { asset, type Photo } from "@/lib/photos";

/** A real photo when `src` is set, otherwise an original painted study of light. */
export function Picture({ photo, className = "" }: { photo: Photo; className?: string }) {
  const id = useId();
  if (photo.src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={asset(photo.src)} alt={photo.title} className={`h-full w-full object-cover ${className}`} draggable={false} />
    );
  }
  const [x, y] = photo.sun;
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label={`${photo.title}, abstract study of light`} className={`h-full w-full ${className}`}>
      <defs>
        <filter id={`${id}soft`} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="26" />
        </filter>
        <filter id={`${id}brush`} x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency="0.008 0.05" numOctaves="3" seed={x} />
          <feDisplacementMap in="SourceGraphic" scale="55" />
          <feGaussianBlur stdDeviation="2.5" />
        </filter>
      </defs>
      <rect width="400" height="300" fill={photo.sky} />
      <ellipse cx={x} cy={y} rx="170" ry="100" fill={photo.glow} opacity="0.75" filter={`url(#${id}soft)`} />
      <g filter={`url(#${id}brush)`}>
        <path d={`M-40 ${y + 45} Q 200 ${y - 5} 440 ${y + 60}`} stroke={photo.glow} strokeWidth="14" fill="none" />
        <path d={`M-40 ${y + 80} Q 180 ${y + 55} 440 ${y + 95}`} stroke="#000" strokeWidth="46" fill="none" opacity="0.6" />
        <path d="M-40 285 Q 220 235 440 290" stroke="#000" strokeWidth="70" fill="none" opacity="0.85" />
      </g>
      <circle cx={x} cy={y} r="22" fill="#fff1dc" filter={`url(#${id}brush)`} />
      {[[60, 62, 13], [332, 48, 20], [286, 222, 9], [44, 205, 16]].map(([cx, cy, r]) => (
        <circle key={cx} cx={(cx + x) % 400} cy={cy} r={r} fill={photo.glow} opacity="0.35" />
      ))}
    </svg>
  );
}
