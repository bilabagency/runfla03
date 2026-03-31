"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown } from "@phosphor-icons/react";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-[100dvh] overflow-hidden">
      {/* Split layout */}
      <div className="grid min-h-[100dvh] md:grid-cols-2">
        {/* Left - Typography */}
        <motion.div
          style={{ y: textY, opacity }}
          className="relative z-10 flex flex-col justify-end px-6 pb-16 pt-32 md:px-16 md:pb-24 lg:px-24"
        >
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6 font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.3em] text-rose"
          >
            PALERMO, BUENOS AIRES
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="font-[family-name:var(--font-serif)] text-[clamp(3rem,7vw,6.5rem)] font-normal leading-[0.9] text-cream"
          >
            Donde el
            <br />
            mundo se
            <br />
            encuentra
            <br />
            <em className="text-rose">a cenar.</em>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-16 flex items-center gap-6"
          >
            <a
              href="#reservar"
              className="rounded-full bg-rose px-8 py-4 font-[family-name:var(--font-heading)] text-sm font-semibold text-white transition-all duration-300 hover:bg-rose-dim active:scale-[0.97] active:-translate-y-[1px]"
            >
              Reservar mesa
            </a>
            <a
              href="#platos"
              className="flex items-center gap-2 font-[family-name:var(--font-body)] text-sm text-cream/40 transition-colors hover:text-cream"
            >
              Explorar
              <motion.span
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <ArrowDown size={14} />
              </motion.span>
            </a>
          </motion.div>
        </motion.div>

        {/* Right - Full image with parallax */}
        <div className="absolute inset-0 md:relative md:inset-auto">
          <motion.div
            style={{ scale: imageScale, y: imageY }}
            className="h-full w-full"
          >
            <img
              src="/images/dish-1.jpg"
              alt="Plato signature Runfla"
              className="h-full w-full object-cover"
            />
          </motion.div>
          {/* Gradient fade to left on desktop, full overlay on mobile */}
          <div className="absolute inset-0 bg-gradient-to-t from-base via-base/80 to-base/60 md:bg-gradient-to-r md:from-base md:via-base/30 md:to-transparent" />
        </div>
      </div>
    </section>
  );
}
