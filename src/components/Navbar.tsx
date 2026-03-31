"use client";

import { useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { List, X } from "@phosphor-icons/react";

const links = [
  { label: "Experiencia", href: "#platos" },
  { label: "Filosofia", href: "#cocina" },
  { label: "Reservar", href: "#reservar" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 80));

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled ? "bg-base/90 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-6 md:px-10">
        <a href="#" className="flex items-center">
          <img
            src="/images/logo.jpg"
            alt="Runfla"
            className={`w-auto rounded-md transition-all duration-500 ${scrolled ? "h-9" : "h-11"}`}
          />
        </a>

        <div className="hidden items-center gap-12 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-[family-name:var(--font-body)] text-[13px] font-medium tracking-wide text-cream/50 transition-colors duration-300 hover:text-cream"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#reservar"
            className="rounded-full border border-rose/40 px-6 py-2.5 font-[family-name:var(--font-heading)] text-[13px] font-semibold text-rose transition-all duration-300 hover:bg-rose hover:text-white active:scale-[0.97]"
          >
            Reservar mesa
          </a>
        </div>

        <button onClick={() => setOpen(!open)} className="text-cream md:hidden" aria-label="Menu">
          {open ? <X size={22} /> : <List size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden bg-base/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-2 px-6 py-8">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="py-3 font-[family-name:var(--font-serif)] text-2xl text-cream"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#reservar"
                onClick={() => setOpen(false)}
                className="mt-4 rounded-full bg-rose py-4 text-center font-[family-name:var(--font-heading)] text-sm font-semibold text-white"
              >
                Reservar mesa
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
