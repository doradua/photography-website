"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { photos } from "@/lib/photos";
import { Chapter } from "./Chapter";
import { Picture } from "./Picture";

const sprockets = "h-5 bg-[repeating-linear-gradient(90deg,transparent_0_12px,var(--color-night)_12px_28px,transparent_28px_40px)] bg-[length:40px_10px] bg-center bg-repeat-x";

/** A strip of film that runs sideways as the page scrolls. */
export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const [distance, setDistance] = useState(0);
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const photo = open === null ? null : photos[open];

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, (p) => -p * distance);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => setDistance(Math.max(0, el.scrollWidth - document.documentElement.clientWidth));
    const watcher = new ResizeObserver(measure);
    watcher.observe(el);
    watcher.observe(document.documentElement);
    return () => watcher.disconnect();
  }, []);

  useEffect(() => {
    if (open !== null && !dialog.current?.open) dialog.current?.showModal();
  }, [open]);

  // Keyboard users: bring the focused frame into view by scrolling the page.
  const reveal = (i: number, el: HTMLElement) => {
    if (!el.matches(":focus-visible") || !section.current) return;
    const top = section.current.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (distance * i) / (photos.length - 1) });
  };

  const close = () => {
    dialog.current?.close();
    setOpen(null);
  };

  return (
    <section ref={section} style={{ height: `calc(100svh + ${distance}px)` }} className="motion-reduce:h-auto!">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-clip motion-reduce:static motion-reduce:h-auto motion-reduce:overflow-x-auto motion-reduce:py-20">
        <div className="px-5 md:px-[6vw]">
          <Chapter word="Memory" title="The contact strip" />
        </div>
        <motion.ul ref={track} style={{ x }} className="mt-8 flex w-max -rotate-2 bg-[#2a1710] motion-reduce:transform-none!">
          {photos.map((p, i) => (
            <li key={p.id} className="w-[min(74vw,46svh)] shrink-0 px-2">
              <div className={sprockets} />
              <button type="button" onClick={() => setOpen(i)} onFocus={(e) => reveal(i, e.currentTarget)} className="group block w-full cursor-pointer text-left">
                <span className="block aspect-[4/3] overflow-hidden rounded-sm">
                  <Picture photo={p} className="sepia-[0.35] transition duration-700 group-hover:scale-110 group-hover:sepia-0" />
                </span>
                <span className="flex justify-between py-2 font-display text-amber italic">
                  <span>{p.title}</span>
                  <span className="text-sm text-muted">{i + 1}A</span>
                </span>
              </button>
              <div className={sprockets} />
            </li>
          ))}
        </motion.ul>
      </div>

      <dialog ref={dialog} onClose={() => setOpen(null)} onClick={(e) => e.target === e.currentTarget && close()} aria-label={photo?.title} className="m-auto w-[min(92vw,720px)] bg-transparent p-1 text-ink backdrop:bg-black/90">
        <AnimatePresence mode="wait">
          {photo && (
            <motion.figure key={photo.id} initial={{ opacity: 0, filter: "blur(20px) brightness(2.5)" }} animate={{ opacity: 1, filter: "blur(0px) brightness(1)" }} exit={{ opacity: 0 }} transition={{ duration: 0.7 }}>
              <div className="bg-ink p-3 pb-3 md:p-5"><div className="aspect-[4/3] overflow-hidden"><Picture photo={photo} /></div></div>
              <figcaption className="mt-3 flex flex-wrap justify-between gap-2">
                <span className="font-display text-3xl italic">{photo.title}</span>
                <span className="tabular-nums text-muted">{photo.note}</span>
              </figcaption>
            </motion.figure>
          )}
        </AnimatePresence>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {photos.map((p, i) => (
            <button key={p.id} type="button" onClick={() => setOpen(i)} aria-label={`Show ${p.title}`} aria-current={open === i} className="h-11 w-14 cursor-pointer overflow-hidden rounded-sm opacity-50 aria-[current=true]:opacity-100 aria-[current=true]:outline-2 aria-[current=true]:outline-amber">
              <Picture photo={p} />
            </button>
          ))}
          <button type="button" onClick={close} className="min-h-11 cursor-pointer rounded-full border border-muted/50 px-5">Close</button>
        </div>
      </dialog>
    </section>
  );
}
