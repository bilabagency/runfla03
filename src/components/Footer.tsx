"use client";

import { motion } from "framer-motion";
import { InstagramLogo, WhatsappLogo } from "@phosphor-icons/react";

export default function Footer() {
  return (
    <footer className="border-t border-border">
      {/* Big CTA */}
      <div className="py-24 md:py-36">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <h3 className="font-[family-name:var(--font-serif)] text-4xl font-normal text-cream md:text-6xl lg:text-7xl">
            Cada noche es
            <br />
            <em className="text-rose">irrepetible.</em>
          </h3>
          <a
            href="#reservar"
            className="mt-10 inline-flex rounded-full bg-rose px-10 py-5 font-[family-name:var(--font-heading)] text-base font-semibold text-white transition-all duration-300 hover:bg-rose-dim active:scale-[0.97]"
          >
            Reservar mesa
          </a>
        </motion.div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border py-8">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-6 px-6 md:flex-row md:px-10">
          <div className="flex items-center gap-4">
            <img src="/images/logo.jpg" alt="Runfla" className="h-8 w-auto rounded brightness-150" />
            <span className="font-[family-name:var(--font-body)] text-xs text-cream/20">
              Palermo, Buenos Aires
            </span>
          </div>
          <div className="flex items-center gap-3">
            <a href="#" className="text-cream/20 transition-colors hover:text-rose" aria-label="Instagram">
              <InstagramLogo size={18} />
            </a>
            <a href="#" className="text-cream/20 transition-colors hover:text-rose" aria-label="WhatsApp">
              <WhatsappLogo size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
