"use client";

import { useRef, type PointerEvent } from "react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { asset } from "@/lib/photos";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const left = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-18%"]);
  const right = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const zoom = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.35]);

  // A warm light that follows the pointer, like a lamp over a print.
  const x = useMotionValue(70);
  const y = useMotionValue(40);
  const lamp = useMotionTemplate`radial-gradient(38rem circle at ${useSpring(x, { damping: 30 })}% ${useSpring(y, { damping: 30 })}%, rgb(232 112 44 / 0.28), transparent 65%)`;
  const move = (e: PointerEvent) => {
    const box = e.currentTarget.getBoundingClientRect();
    x.set(((e.clientX - box.left) / box.width) * 100);
    y.set(((e.clientY - box.top) / box.height) * 100);
  };

  return (
    <section ref={ref} onPointerMove={move} className="relative grid min-h-[100svh] place-items-center overflow-clip">
      <motion.div className="absolute inset-0" style={{ background: lamp }} aria-hidden="true" />

      {/* The camera fades into the dark; the glow sits on the front glass. */}
      <motion.div style={{ scale: zoom }} className="relative aspect-[4/5] w-[min(100vw,74svh)]" initial={{ opacity: 0, filter: "brightness(0.2)" }} animate={{ opacity: 1, filter: "brightness(1)" }} transition={{ duration: 2.4 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset("photos/camera.jpg")} alt="A camera in low warm light, seen from above" className="h-full w-full object-cover [mask-image:radial-gradient(closest-side,#000_62%,transparent_100%)]" />
        <motion.div aria-hidden="true" className="absolute top-[36%] left-[45%] size-[22%] -translate-1/2 rounded-full bg-[radial-gradient(circle,rgb(255_150_60/0.55),transparent_70%)] mix-blend-screen" animate={{ opacity: [0.2, 0.9, 0.2] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} />
      </motion.div>

      <h1 className="pointer-events-none absolute inset-0 flex flex-col justify-between px-[4vw] pt-[11svh] pb-[13svh] font-display text-[clamp(4rem,17vw,15rem)] leading-[0.85] font-light tracking-[-0.045em] [text-shadow:0_4px_40px_rgb(0_0_0/0.85)]">
        <motion.span style={{ x: left }} className="self-start">
          <motion.span className="inline-block" initial={{ opacity: 0, filter: "blur(30px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} transition={{ duration: 1.6, delay: 0.2 }}>
            Painting
          </motion.span>
        </motion.span>
        <motion.span style={{ x: right }} className="self-end text-right italic">
          <motion.span className="inline-block" initial={{ opacity: 0, filter: "blur(30px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} transition={{ duration: 1.6, delay: 0.7 }}>
            with light
          </motion.span>
        </motion.span>
      </h1>

      <a href="#how" className="absolute bottom-8 font-display text-lg text-muted italic underline-offset-8 hover:text-ink hover:underline">
        step into the darkroom ↓
      </a>
    </section>
  );
}
