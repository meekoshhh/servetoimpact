"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, AnimatePresence } from "motion/react";
import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";

const features = [
  {
    label: "01",
    heading: "We Partner",
    description:
      "We partner with local leaders and organizations to identify real needs and co-create lasting solutions that strengthen communities from within.",
    buttonText: "Learn More",
    image: "/images/community4.webp",
    caption: "Partnering with communities to create real, lasting change.",
  },
  {
    label: "02",
    heading: "We Equip",
    description:
      "Through mentorship, skills training, and education, we equip young people with the tools they need to become tomorrow's leaders and change-makers.",
    buttonText: "Learn More",
    image: "/images/community2.webp",
    caption: "Equipping the next generation to lead and inspire.",
  },
  {
    label: "03",
    heading: "We Educate",
    description:
      "Our programs are built for long-term transformation—creating systems and relationships that outlast our involvement and continue to grow.",
    buttonText: "Learn More",
    image: "/images/haiti1.jpeg",
    caption: "Building systems that create change for generations.",
  },
];

function Lightbox({ src, onClose }: { src: string; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="relative max-w-3xl w-full rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 transition-colors"
        >
          <X size={15} />
        </button>
        <div className="relative w-full aspect-video">
          <Image src={src} alt="Preview" fill className="object-cover" />
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function FeaturesScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    const unsub = scrollYProgress.on("change", (v) => {
      if (v < 0.36) setActiveIndex(0);
      else if (v < 0.72) setActiveIndex(1);
      else setActiveIndex(2);
    });
    return unsub;
  }, [scrollYProgress]);

  return (
    <>
      <AnimatePresence>
        {lightboxSrc && (
          <Lightbox src={lightboxSrc} onClose={() => setLightboxSrc(null)} />
        )}
      </AnimatePresence>

      {/* 300vh gives scrolling room for 3 panels */}
      <div ref={containerRef} className="relative h-[300vh]">
        <div className="sticky top-0 h-screen flex items-center overflow-hidden bg-background">
          <div className="w-full px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center">
            {/* ── LEFT: Big image card ──────────────────────────────── */}
            <div
              className="relative w-full h-[75vh] lg:h-[78vh] rounded-3xl overflow-hidden cursor-pointer group"
              onClick={() => setLightboxSrc(features[activeIndex].image)}
            >
              {/* Cross-fading images */}
              {features.map((feature, i) => (
                <motion.div
                  key={i}
                  animate={{ opacity: i === activeIndex ? 1 : 0 }}
                  transition={{ duration: 0.75, ease: "easeInOut" }}
                  className="absolute inset-0"
                >
                  <Image
                    src={feature.image}
                    alt={feature.heading}
                    fill
                    className="object-cover"
                    priority={i === 0}
                  />
                </motion.div>
              ))}

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

              {/* Hover darkening */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />

              {/* Bottom bar */}
              <div className="absolute bottom-0 inset-x-0 p-5 md:p-7 flex items-end justify-between gap-4">
                <div className="flex-1 min-w-0">
                  {/* Brand pill */}
                  <div className="inline-flex items-center gap-1.5 bg-white/15 backdrop-blur-sm rounded-full px-3 py-1.5 mb-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-400 shrink-0" />
                    <span className="text-white text-xs font-medium tracking-wide">
                      Serve To Impact
                    </span>
                  </div>
                  {/* Caption — transitions per feature */}
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={activeIndex}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                      className="text-white text-sm md:text-base font-medium leading-snug max-w-xs"
                    >
                      {features[activeIndex].caption}
                    </motion.p>
                  </AnimatePresence>
                </div>

                {/* Learn More — sliding circle button */}
                <button className="group/lb relative shrink-0 text-sm font-medium rounded-full h-10 p-1 ps-5 pe-12 transition-all duration-500 hover:ps-12 hover:pe-5 overflow-hidden bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 cursor-pointer">
                  <span className="relative z-10 transition-all duration-500 whitespace-nowrap">
                    Learn More
                  </span>
                  <div className="absolute right-1 top-1 w-8 h-8 bg-white text-foreground rounded-full flex items-center justify-center transition-all duration-500 group-hover/lb:right-[calc(100%-36px)] group-hover/lb:rotate-45">
                    <ArrowUpRight size={14} />
                  </div>
                </button>
              </div>
            </div>

            {/* ── RIGHT: Feature list — hidden below lg ────────────── */}
            <div className="hidden lg:flex flex-col gap-0">
              {/* Section heading */}
              <div className="pb-6">
                <p className="text-xs tracking-widest text-muted-foreground uppercase mb-2">
                  What We Do
                </p>
                <h2 className="text-8xl sm:text-4xl font-bold text-foreground leading-tight">
                  Our Strategy
                </h2>
              </div>

              <div className="flex flex-col divide-y divide-border/50">
                {features.map((feature, i) => {
                  const isActive = i === activeIndex;
                  const dist = Math.abs(i - activeIndex);
                  const blurPx = dist === 0 ? 0 : dist === 1 ? 2 : 5;
                  const itemOpacity = dist === 0 ? 1 : dist === 1 ? 0.4 : 0.18;

                  return (
                    <motion.div
                      key={i}
                      animate={{
                        filter: `blur(${blurPx}px)`,
                        opacity: itemOpacity,
                      }}
                      transition={{ duration: 0.55, ease: "easeOut" }}
                      className={`rounded-2xl px-5 py-5 transition-colors duration-500 ${
                        isActive
                          ? "bg-teal-50 dark:bg-teal-950/30"
                          : "bg-transparent"
                      }`}
                    >
                      <div className="flex gap-5 items-start">
                        {/* Number */}
                        <span
                          className={`text-xs font-mono mt-1.5 shrink-0 w-6 ${
                            isActive
                              ? "text-teal-600 dark:text-teal-400"
                              : "text-muted-foreground"
                          }`}
                        >
                          {feature.label}
                        </span>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <h3
                            className={`font-bold leading-snug mb-2 ${
                              isActive
                                ? "text-xl md:text-2xl text-foreground"
                                : "text-lg md:text-xl text-foreground"
                            }`}
                          >
                            {feature.heading}
                          </h3>
                          <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                            {feature.description}
                          </p>

                          {/* Button — only visible on active */}
                          <AnimatePresence>
                            {isActive && (
                              <motion.div
                                initial={{ opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 6 }}
                                transition={{ duration: 0.3, delay: 0.1 }}
                                className="w-fit"
                              >
                                <button className="group/btn relative text-sm font-medium rounded-full h-12 p-1 ps-6 pe-14 transition-all duration-500 hover:ps-14 hover:pe-6 w-fit overflow-hidden bg-foreground text-background hover:bg-foreground/80 cursor-pointer">
                                  <span className="relative z-10 transition-all duration-500 whitespace-nowrap">
                                    {feature.buttonText}
                                  </span>
                                  <div className="absolute right-1 top-1 w-10 h-10 bg-background text-foreground rounded-full flex items-center justify-center transition-all duration-500 group-hover/btn:right-[calc(100%-44px)] group-hover/btn:rotate-45">
                                    <ArrowUpRight size={16} />
                                  </div>
                                </button>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
