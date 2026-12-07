"use client";

import { MotionConfig } from "motion/react";
import { Exposure } from "@/components/Exposure";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Rotate } from "@/components/Rotate";
import { Shutter } from "@/components/Shutter";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="grain" aria-hidden="true" />
      <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 py-5 md:px-[4vw]">
        <a href="#" className="font-display text-xl italic">{site.name}</a>
        <a href={site.portfolio} className="text-muted underline-offset-8 hover:text-ink hover:underline">← Portfolio</a>
      </header>
      <main>
        <Hero />
        <HowItWorks />
        <Exposure />
        <Shutter />
        <Rotate />
        <Gallery />
      </main>
      <footer className="px-5 pt-24 pb-10 text-center">
        <p className="font-display text-[clamp(3rem,12vw,9rem)] leading-[0.9] font-light italic">Now go<br />take one.</p>
        <p className="mt-12 flex flex-wrap justify-center gap-8 text-muted">
          <a href={site.portfolio} className="hover:text-ink">Back to portfolio</a>
          <a href={site.github} className="hover:text-ink">Code on GitHub</a>
        </p>
      </footer>
    </MotionConfig>
  );
}
