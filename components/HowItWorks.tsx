"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { Chapter } from "./Chapter";
import { Iris } from "./Iris";

const steps = [
  { title: "Aperture", text: "The opening in the lens. Wide lets in more light and softens the background.", opening: 1 },
  { title: "Shutter", text: "How long the light gets in. Fast freezes movement, slow lets it trail.", opening: 0.55 },
  { title: "ISO", text: "How strongly the sensor boosts the light. Higher is brighter, with more grain.", opening: 0.3 },
  { title: "Moment", text: "The one setting no dial controls. Wait, then press.", opening: 0.05 },
];

function Step({ index, onActive, active }: { index: number; active: boolean; onActive: (i: number) => void }) {
  const ref = useRef<HTMLLIElement>(null);
  // A thin band across the middle of the screen decides which step is "in focus".
  const inView = useInView(ref, { margin: "-48% 0px -48% 0px" });
  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);

  return (
    <li ref={ref} className={`flex min-h-[70svh] flex-col justify-center [text-shadow:0_2px_24px_rgb(0_0_0/0.95)] md:min-h-[48svh] transition-[opacity,filter] duration-500 motion-reduce:transition-none ${active ? "" : "opacity-30 blur-[2px]"}`}>
      <h3 className="font-display text-6xl font-light italic md:text-8xl">{steps[index].title}</h3>
      <p className="mt-3 max-w-sm text-lg text-muted">{steps[index].text}</p>
    </li>
  );
}

export function HowItWorks() {
  const [active, setActive] = useState(0);
  const stepsRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  // The lens ring turns smoothly with the scroll.
  const { scrollYProgress } = useScroll({ target: stepsRef, offset: ["start end", "end start"] });
  const turn = useSpring(useTransform(scrollYProgress, [0, 1], [-90, 150]), { stiffness: 60, damping: 20 });

  return (
    <section id="how" className="mx-auto max-w-6xl overflow-x-clip px-5 py-20">
      <Chapter word="Eye" title="How a photo happens" />
      {/* Phone: the lens sits behind the words. Desktop: beside them. */}
      <div ref={stepsRef} className="grid md:grid-cols-2 md:gap-8">
        <div aria-hidden="true" className="pointer-events-none sticky top-[16svh] self-start [grid-area:1/1] md:top-[22svh] md:[grid-area:1/2]">
          <div className="relative mx-auto aspect-square w-[min(92vw,60svh)] md:w-full md:max-w-sm">
            <div className="absolute -inset-[14%] rounded-full bg-[radial-gradient(closest-side,rgb(180_70_24/0.35),transparent)]" />
            <motion.div style={{ rotate: reduce ? 0 : turn }} className="relative opacity-55 md:opacity-100">
              <Iris opening={steps[active].opening} className="h-full w-full" />
            </motion.div>
          </div>
        </div>
        <ol className="relative z-10 [grid-area:1/1]">
          {steps.map((step, i) => (
            <Step key={step.title} index={i} active={active === i} onActive={setActive} />
          ))}
        </ol>
      </div>
    </section>
  );
}
