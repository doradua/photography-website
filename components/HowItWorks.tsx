"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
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
    <li ref={ref} className={`flex min-h-[48svh] flex-col justify-center transition-[opacity,filter] duration-500 motion-reduce:transition-none ${active ? "" : "opacity-30 blur-[2px]"}`}>
      <h3 className="font-display text-6xl font-light italic md:text-8xl">{steps[index].title}</h3>
      <p className="mt-3 max-w-sm text-lg text-muted">{steps[index].text}</p>
    </li>
  );
}

export function HowItWorks() {
  const [active, setActive] = useState(0);

  return (
    <section id="how" className="mx-auto max-w-6xl px-5 py-20">
      <Chapter word="Eye" title="How a photo happens" />
      <div className="grid gap-8 md:grid-cols-2">
        <div className="sticky top-16 z-10 order-first self-start bg-night py-4 md:order-last md:top-[22svh] md:bg-transparent">
          <Iris opening={steps[active].opening} className="mx-auto w-40 md:w-full md:max-w-sm" />
        </div>
        <ol>
          {steps.map((step, i) => (
            <Step key={step.title} index={i} active={active === i} onActive={setActive} />
          ))}
        </ol>
      </div>
    </section>
  );
}
