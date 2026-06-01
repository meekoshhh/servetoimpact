"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function HeroImage() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const parallax = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  return (
    <section ref={ref} className="w-full px-4 sm:px-6 lg:px-10 py-6">
      <div className="group relative w-full rounded-3xl overflow-hidden bg-black shadow-2xl h-[88vh] cursor-default">

        {/* Background image with parallax — inner div handles hover scale */}
        <motion.div
          style={{ y: parallax }}
          className="absolute inset-0 w-full h-[120%] -top-[10%]"
        >
          <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105">
            <Image
              src="/images/hero2.webp"
              alt=""
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
          </div>
        </motion.div>

        {/* Gradient overlay — dims slightly less on hover to reveal more image */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-700 group-hover:opacity-75" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-transparent transition-opacity duration-700 group-hover:opacity-75" />

        {/* Large headline — lifts gently on hover */}
        <div className="absolute left-0 right-0 bottom-[40%] flex justify-center px-6 sm:right-80 sm:bottom-0 sm:justify-start sm:px-0 sm:pl-10 sm:pb-10 transition-transform duration-500 ease-out group-hover:-translate-y-2">
          <h2 className="text-white font-bold leading-[0.88] tracking-tighter text-center sm:text-left text-[clamp(3rem,8.5vw,7.5rem)]">
            SERVE TO IMPACT
          </h2>
        </div>

        {/* White card — flush bottom-right corner, only top-left rounded */}
        <div className="absolute bottom-0 right-0 w-72 rounded-tl-3xl bg-white px-6 pt-6 pb-7 shadow-2xl">
          <p className="text-neutral-500 text-sm leading-relaxed mb-5">
            Empowering communities through partnership, education, and sustainable development that transforms lives across the globe.
          </p>

          {/* Animated donate button */}
          <button className="group/lb relative shrink-0 text-sm font-medium rounded-full h-10 p-1 overflow-hidden bg-zinc-900 text-white hover:bg-green-600 cursor-pointer w-full">
            <span className="absolute inset-0 z-10 flex items-center justify-center overflow-hidden">
              <span className="absolute flex items-center justify-center whitespace-nowrap w-full transition-all duration-500 group-hover/lb:-translate-y-full group-hover/lb:opacity-0">Donate Now</span>
              <span className="absolute flex items-center justify-center whitespace-nowrap w-full translate-y-full opacity-0 transition-all duration-500 group-hover/lb:translate-y-0 group-hover/lb:opacity-100">Continue</span>
            </span>
            <div className="absolute right-1 top-1 w-8 h-8 bg-white text-zinc-900 rounded-full flex items-center justify-center transition-all duration-500 group-hover/lb:right-[calc(100%-36px)] group-hover/lb:rotate-45">
              <ArrowUpRight size={14} />
            </div>
          </button>
        </div>

      </div>
    </section>
  );
}
