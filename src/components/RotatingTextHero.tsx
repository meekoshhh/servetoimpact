"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const WORDS = [
  "Monthly Donors",
  "Child Sponsors",
  "Mission Partners",
  "Volunteers",
  "Prayer Warriors",
];

const INTERVAL_MS = 2800;
const SIZE =
  "text-4xl sm:text-5xl lg:text-6xl xl:text-[3.75rem] 2xl:text-[4.25rem]";

export default function RotatingTextHero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(
      () => setIndex((p) => (p + 1) % WORDS.length),
      INTERVAL_MS
    );
    return () => clearInterval(t);
  }, []);

  const n = WORDS.length;

  return (
    <section className="bg-[#111] py-20 px-8 lg:px-14 xl:px-20">
      <div className="max-w-[88rem] mx-auto">

        {/* ── Heading ──────────────────────────────────────────────────────── */}
        {/*
          At lg+ we use lg:block spans to force 3 exact lines:
            Line 1 → "Passionate About Helping Haiti,"
            Line 2 → "But Don't Know Where to Find"
            Line 3 → "Trustworthy [rotating word]"

          At mobile the spans are inline so text flows naturally.
        */}
        <h2 className={`${SIZE} font-bold leading-[1.1] tracking-tight`}>

          {/* Line 1 */}
          <span className="inline lg:block text-white">
            Passionate About Helping Haiti,
          </span>
          {" "}

          {/* Line 2 */}
          <span className="inline lg:block text-white">
            But Don&apos;t Know Where to Find
          </span>
          {" "}

          {/* Line 3 — static end + inline rotating slot */}
          <span className="inline lg:block">
            <span className="text-white">Trustworthy </span>

            {/* Slot: clips to 1 line height, wide enough for longest word */}
            <span
              className="relative inline-block overflow-hidden text-[#b5e853]"
              style={{ height: "1.1em", width: "9em", verticalAlign: "bottom" }}
            >
              <AnimatePresence>
                <motion.span
                  key={index}
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  exit={{ y: "-105%" }}
                  transition={{ duration: 0.48, ease: [0.32, 0.72, 0, 1] }}
                  className="absolute top-0 left-0 whitespace-nowrap leading-[1.1]"
                >
                  {WORDS[index]}
                </motion.span>
              </AnimatePresence>
            </span>
          </span>
        </h2>

        {/* ── Row 2: subtitle (left) + ghost words (right) ─────────────────── */}
        <div className="flex gap-x-6 lg:gap-x-10 mt-8">

          {/* Subtitle */}
          <div className="lg:w-[54%] shrink-0">
            <p className="text-gray-500 text-sm sm:text-base leading-relaxed max-w-md">
              You want your giving to matter. We&apos;ve built something
              different — a transparent nonprofit equipping Haitian youth with
              vocational skills, mentorship, and the tools to transform their
              communities.
            </p>
          </div>

          {/* Ghost words */}
          <div className="flex-1 min-w-0">
            <div className={`${SIZE} font-bold leading-[1.1] tracking-tight text-[#2a2a2a]`}>
              {WORDS[(index + 1) % n]}
            </div>
            <div className={`${SIZE} font-bold leading-[1.1] tracking-tight text-[#1e1e1e]`}>
              {WORDS[(index + 2) % n]}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
