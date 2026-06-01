"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "motion/react";
import { ArrowUpRight, Heart } from "lucide-react";
import Header from "./Header";

const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

  const [badgePhase, setBadgePhase] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const timings = [1000, 600, 4000, 600, 600];
    let timeout: NodeJS.Timeout;

    const cycle = (phase: number) => {
      const nextPhase = phase >= 4 ? 0 : phase + 1;
      timeout = setTimeout(() => {
        setBadgePhase(nextPhase);
        cycle(nextPhase);
      }, timings[phase]);
    };

    timeout = setTimeout(() => {
      setBadgePhase(1);
      cycle(1);
    }, 800);

    return () => clearTimeout(timeout);
  }, [isInView]);

  return (
    <section ref={sectionRef} id="home" className="relative h-screen p-6">
      {/* Header renders fixed — sits visually on top of the video */}
      <Header />

      <div className="w-full h-full">
        <div className="relative w-full h-full rounded-2xl overflow-hidden">
          {/* Background Video */}
          <video
            className="absolute top-0 left-0 w-full h-full object-cover"
            loop
            autoPlay
            muted
            playsInline
          >
            <source src="/videos/video_hero.mp4" type="video/mp4" />
          </video>

          {/* Gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent" />
          {/* Top gradient for nav readability */}
          <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/40 to-transparent" />

          {/* Floating Badges */}
          <div className="absolute right-8 top-[45%] hidden lg:flex flex-col gap-3">
            <AnimatePresence>
              {(badgePhase === 1 || badgePhase === 2 || badgePhase === 3) && (
                <motion.div
                  key="badge-1"
                  initial={{ opacity: 0, y: 15, scale: 0.85 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.9 }}
                  transition={{
                    duration: 0.4,
                    ease: [0.34, 1.56, 0.64, 1],
                  }}
                  className="origin-bottom-right"
                >
                  <div className="flex items-center gap-2 bg-white/20 backdrop-blur-md rounded-full px-4 py-2 border border-white/20">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
                    </span>
                    <span className="text-white text-sm font-medium">
                      100% transparent donations
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {badgePhase === 2 && (
                <motion.div
                  key="badge-2"
                  initial={{ opacity: 0, y: 15, scale: 0.85 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.9 }}
                  transition={{
                    duration: 0.4,
                    ease: [0.34, 1.56, 0.64, 1],
                  }}
                  className="origin-bottom-right"
                >
                  <div className="flex items-center gap-2 bg-white/20 backdrop-blur-md rounded-full px-4 py-2 border border-white/20">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
                    </span>
                    <span className="text-white text-sm font-medium">
                      Fast, effective distribution
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Impact Card - Bottom Right */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="absolute bottom-8 right-8 hidden md:block z-50"
          >
            <div className="bg-white rounded-2xl p-3 md:p-3 lg:p-5 xl:p-6 w-[190px] md:w-[190px] lg:w-[320px] xl:w-[450px] shadow-xl">
              {/* Card header */}
              <div className="flex items-center justify-between mb-2 lg:mb-4 xl:mb-5">
                <div className="flex items-center gap-1 lg:gap-2">
                  <div className="w-5 h-5 lg:w-7 lg:h-7 bg-green-100 rounded-full flex items-center justify-center shrink-0">
                    <Heart size={10} className="lg:hidden text-green-700" />
                    <Heart
                      size={14}
                      className="hidden lg:block text-green-700"
                    />
                  </div>
                  <span className="text-xs lg:text-sm font-semibold text-gray-900 truncate">
                    ServeToImpact
                  </span>
                </div>
                <div className="flex items-center gap-1 lg:gap-1.5 shrink-0 ml-1">
                  <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full" />
                  <span className="text-xs text-gray-500 font-medium hidden lg:block">
                    2026
                  </span>
                </div>
              </div>

              {/* Icon + Headline — side by side */}
              <div className="flex items-center gap-2 lg:gap-3 mb-2 lg:mb-3">
                <div className="w-8 h-8 lg:w-12 lg:h-12 bg-green-600 rounded-lg lg:rounded-xl flex items-center justify-center shrink-0">
                  <Heart size={14} className="lg:hidden text-white" />
                  <Heart size={20} className="hidden lg:block text-white" />
                </div>
                <h3 className="text-xs lg:text-base xl:text-lg font-bold text-gray-900 leading-tight">
                  Make an Immediate Impact
                </h3>
              </div>

              {/* Description */}
              <p className="text-xs lg:text-sm text-gray-500 mb-3 lg:mb-5 leading-relaxed hidden md:block">
                Every donation directly supports frontline community programs.
              </p>

              {/* Button */}
              <a
                href="https://www.google.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-3 py-1.5 lg:px-6 lg:py-2.5 bg-green-700 text-white text-xs lg:text-sm font-semibold rounded-full hover:bg-green-800 active:scale-95 transition-all duration-300 cursor-pointer"
              >
                Donate Now
              </a>
            </div>
          </motion.div>

          {/* Main Content - Bottom Left */}
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 lg:p-16 z-10">
            <div className="max-w-3xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                }
                transition={{ duration: 0.4, delay: 0.2 }}
                className="mb-4"
              >
                <span className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md border border-white/20 rounded-full px-4 py-1.5">
                  <span className="w-2 h-2 bg-yellow-400 rounded-full" />
                  <span className="text-white text-xs sm:text-sm font-semibold tracking-wider uppercase">
                    We Serve To Make An Impact{" "}
                  </span>
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
                }
                transition={{ duration: 0.5, delay: 0.3 }}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.1] mb-4 lg:mb-6"
              >
                Empowering Change
                <br />
                Through Equipping
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                }
                transition={{ duration: 0.5, delay: 0.5 }}
                className="text-white/80 text-sm sm:text-base lg:text-lg max-w-xl leading-relaxed mb-6"
              >
                We empower future leaders to create meaningful change through
                education, mentorship, and a commitment to a better future.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                }
                transition={{ duration: 0.5, delay: 0.6 }}
                className="flex flex-wrap items-center gap-3 lg:hidden"
              >
                <a
                  href="#donate"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-yellow-400 text-white text-sm font-semibold rounded-full hover:bg-yellow-400 transition-all duration-300"
                >
                  Donate Now
                  <ArrowUpRight size={16} />
                </a>
                <a
                  href="#about"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white/15 backdrop-blur-md border border-white/30 text-white text-sm font-semibold rounded-full hover:bg-white/25 transition-all duration-300"
                >
                  Learn More
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
