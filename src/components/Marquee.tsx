"use client";

import React from "react";
import { motion } from "framer-motion";

const words = [
  "fusion", "Asia", "Medio Oriente", "Europa", "Latinoamerica",
  "tecnica", "producto", "fuego", "fermentacion", "umami",
  "especias", "texturas", "tradicion", "reinvencion",
];

const MarqueeStrip = React.memo(function MarqueeStrip({ reverse = false }: { reverse?: boolean }) {
  return (
    <motion.div
      className="flex shrink-0 items-center gap-12"
      animate={{ x: reverse ? ["-100%", "0%"] : ["0%", "-100%"] }}
      transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
    >
      {[...words, ...words].map((w, i) => (
        <span
          key={`${w}-${i}`}
          className="whitespace-nowrap font-[family-name:var(--font-serif)] text-[clamp(3rem,6vw,5rem)] font-normal italic text-cream/[0.04]"
        >
          {w}
        </span>
      ))}
    </motion.div>
  );
});

export default function Marquee() {
  return (
    <div className="overflow-hidden py-16 md:py-24">
      <div className="flex gap-12">
        <MarqueeStrip />
        <MarqueeStrip />
      </div>
    </div>
  );
}
