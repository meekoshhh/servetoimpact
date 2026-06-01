"use client";

import { useRef, useState, useEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useInView,
  MotionValue,
} from "motion/react";
import Image from "next/image";
import { Plus } from "lucide-react";

const Word = ({
  word,
  scrollYProgress,
  start,
  end,
}: {
  word: string;
  scrollYProgress: MotionValue<number>;
  start: number;
  end: number;
}) => {
  const opacity = useTransform(scrollYProgress, [start, end], [0.15, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.3em]">
      {word}
    </motion.span>
  );
};

const ScrollRevealText = ({
  text,
  className,
}: {
  text: string;
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.35"],
  });

  const words = text.split(" ");

  return (
    <div ref={ref} className={className}>
      {words.map((word, i) => {
        const start = i / words.length;
        const end = Math.min((i + 2) / words.length, 1);
        return (
          <Word
            key={i}
            word={word}
            scrollYProgress={scrollYProgress}
            start={start}
            end={end}
          />
        );
      })}
    </div>
  );
};

const cards = [
  { label: "Partner", bg: "/images/image5.jpg" },
  { label: "Equip", bg: "/images/image6.jpg" },
  { label: "Educate", bg: "/images/image7.jpg" },
  { label: "Partner", bg: "/images/image8.jpg" },
  { label: "Equip", bg: "/images/image9.jpg" },
  { label: "Educate", bg: "/images/image10.jpg" },
  { label: "Partner", bg: "/images/image11.jpg" },
  { label: "Equip", bg: "/images/image12.jpg" },
  { label: "Educate", bg: "/images/image13.jpg" },
  { label: "Partner", bg: "/images/image14.jpg" },
];

// Clone first 4 cards and append so the loop looks seamless
const CLONES = 4;
const allCards = [...cards, ...cards.slice(0, CLONES)];

const AnimatedCounter = ({
  value,
  isInView,
}: {
  value: number;
  isInView: boolean;
}) => {
  const springValue = useSpring(0, { bounce: 0, duration: 2000 });
  const displayValue = useTransform(springValue, (current) =>
    Math.round(current),
  );

  useEffect(() => {
    if (isInView) springValue.set(value);
  }, [isInView, value, springValue]);

  return <motion.span>{displayValue}</motion.span>;
};

const statisticsCounter = [
  { title: "Students Impacted", count: 500 },
  { title: "Community Partners", count: 40 },
  { title: "Years of Service", count: 10 },
];

const AboutUs02 = () => {
  const statsRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(statsRef, { once: true, margin: "-100px" });
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [skipTransition, setSkipTransition] = useState(false);

  // Auto-advance — just keep incrementing, loop logic handles the reset
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setIndex((i) => i + 1), 2500);
    return () => clearInterval(id);
  }, [paused]);

  // After a skip-transition snap, restore smooth transition
  useEffect(() => {
    if (!skipTransition) return;
    const t = setTimeout(() => setSkipTransition(false), 50);
    return () => clearTimeout(t);
  }, [skipTransition]);

  // When the animated slide into the clone zone finishes, silently snap back
  const handleAnimationComplete = () => {
    if (index >= cards.length) {
      setSkipTransition(true);
      setIndex(0);
    }
  };

  return (
    <section className="bg-white pt-8 pb-16 lg:pt-10 lg:pb-24 overflow-hidden">
      <div className="mx-auto max-w-9xl px-4 sm:px-6 lg:px-8 text-center">
        <div
          ref={statsRef}
          className="w-full grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-0 mb-16"
        >
          {statisticsCounter?.map((value, index) => {
            return (
              <div
                key={index}
                className="relative px-6 py-5 sm:py-10 gap-3 flex flex-col items-center justify-center"
              >
                {index !== 0 && (
                  <div className="hidden sm:block absolute left-0 top-1/2 -translate-y-1/2 w-px h-40 bg-border" />
                )}
                <div className="flex gap-0 sm:gap-2 text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-medium">
                  <Plus
                    strokeWidth={3.5}
                    className="w-6 h-6 sm:w-8 sm:h-8 lg:w-12 lg:h-12"
                  />
                  <AnimatedCounter value={value.count} isInView={isInView} />
                </div>
                <p className="text-base font-normal text-muted-foreground text-center">
                  {value.title}
                </p>
              </div>
            );
          })}
        </div>

        {/* Label with decorative marks */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-center gap-3 mb-8"
        >
          <div className="h-px w-10 bg-gray-300" />
          <span className="flex items-center gap-2 text-[11px] tracking-widest text-gray-400 uppercase">
            <svg
              width="14"
              height="10"
              viewBox="0 0 14 10"
              fill="none"
              className="text-green-500"
            >
              <rect y="0" width="14" height="2" rx="1" fill="currentColor" />
              <rect y="4" width="10" height="2" rx="1" fill="currentColor" />
              <rect y="8" width="14" height="2" rx="1" fill="currentColor" />
            </svg>
            About Serve To Impact{" "}
            <svg
              width="14"
              height="10"
              viewBox="0 0 14 10"
              fill="none"
              className="text-green-500"
              style={{ transform: "scaleX(-1)" }}
            >
              <rect y="0" width="14" height="2" rx="1" fill="currentColor" />
              <rect y="4" width="10" height="2" rx="1" fill="currentColor" />
              <rect y="8" width="14" height="2" rx="1" fill="currentColor" />
            </svg>
          </span>
          <div className="h-px w-10 bg-gray-300" />
        </motion.div>

        {/* Scroll-reveal heading */}
        <ScrollRevealText
          text="Welcome to a community dedicated to developing tomorrow's leaders by equipping and inspiring change-makers to create meaningful impact through education, mentorship, and a shared commitment to a better future."
          className="text-3xl sm:text-4xl lg:text-[2rem] font-bold text-foreground leading-tight max-w-5xl mx-auto mb-12"
        />

        {/* Carousel */}
        <div className="mt-4">
          {/* Arrows — top left */}
          <div className="flex items-center gap-2 mb-4">
            <button
              onClick={() => setIndex((i) => Math.max(i - 1, 0))}
              disabled={index === 0}
              aria-label="Previous"
              className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:border-gray-900 hover:text-gray-900 disabled:opacity-30 transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M10 12L6 8l4-4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              onClick={() => setIndex((i) => i + 1)}
              aria-label="Next"
              className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:border-gray-900 hover:text-gray-900 transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M6 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>

          {/* Track — 14 items total (10 real + 4 clones) */}
          {/* Mobile 1.5 visible: 14/1.5×100 = 933.33% | Desktop 3.5 visible: 14/3.5×100 = 400% */}
          <div
            className="overflow-hidden -mx-2"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <motion.div
              className="flex w-[933.33%] md:w-[400%]"
              animate={{ x: `-${(index / allCards.length) * 100}%` }}
              transition={
                skipTransition
                  ? { duration: 0 }
                  : { duration: 0.5, ease: "easeInOut" }
              }
              onAnimationComplete={handleAnimationComplete}
            >
              {allCards.map((card, i) => (
                <div
                  key={i}
                  style={{ width: `${100 / allCards.length}%` }}
                  className="px-2"
                >
                  <div className="group relative h-96 rounded-3xl bg-neutral-100 overflow-hidden transition-transform duration-500 ease-out hover:-translate-y-2">
                    {card.bg && (
                      <Image
                        src={card.bg}
                        alt={card.label}
                        fill
                        className="object-cover"
                      />
                    )}
                    <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 px-6 pb-6 text-right opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <p className="text-4xl font-bold tracking-widest text-white uppercase">
                        {card.label}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs02;
