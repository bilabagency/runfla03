"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "@phosphor-icons/react";
import Marquee from "./Marquee";

const dishes = [
  { image: "/images/dish-6.jpg", name: "Vitello tonnato reimaginado", origin: "Italia / Argentina" },
  { image: "/images/dish-10.jpg", name: "Berenjena za'atar", origin: "Medio Oriente" },
  { image: "/images/dish-2.jpg", name: "Torta de chocolate Runfla", origin: "Francia / Argentina" },
  { image: "/images/dish-3.jpg", name: "Churros trufados", origin: "Espana / Asia" },
  { image: "/images/dish-5.jpg", name: "Profiteroles pistacho", origin: "Francia / Turquia" },
  { image: "/images/dish-4.jpg", name: "Tartare nikkei", origin: "Japon / Peru" },
  { image: "/images/dish-8.jpg", name: "Mejillones & pan de campo", origin: "Argentina / Espana" },
];

export default function Dishes() {
  return (
    <section id="platos">
      <Marquee />

      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        {/* Section title */}
        <div className="mb-20 md:mb-28 md:pl-[12vw]">
          <p className="mb-4 font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.3em] text-rose">
            LA EXPERIENCIA
          </p>
          <h2 className="font-[family-name:var(--font-serif)] text-4xl font-normal leading-[1.05] text-cream md:text-6xl lg:text-7xl">
            Cada plato es un
            <br />
            <em>dialogo entre culturas.</em>
          </h2>
        </div>

        {/* Accordion image slider */}
        <div className="flex h-[60vh] gap-2 md:h-[70vh] md:gap-3">
          {dishes.map((dish, i) => (
            <motion.div
              key={dish.name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group relative flex-[1] overflow-hidden rounded-2xl transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:flex-[4] md:rounded-3xl"
            >
              <img
                src={dish.image}
                alt={dish.name}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-base/90 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              {/* Text - visible only on hover/expand */}
              <div className="absolute bottom-0 left-0 right-0 translate-y-4 p-6 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 md:p-8">
                <p className="mb-1 font-[family-name:var(--font-body)] text-[10px] font-medium tracking-[0.2em] text-rose-pale">
                  {dish.origin.toUpperCase()}
                </p>
                <h3 className="font-[family-name:var(--font-serif)] text-xl font-normal text-cream md:text-2xl">
                  {dish.name}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA below */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-16 flex justify-center"
        >
          <a
            href="#reservar"
            className="group inline-flex items-center gap-3 font-[family-name:var(--font-body)] text-sm text-cream/40 transition-colors hover:text-rose"
          >
            Reservar para vivir la experiencia completa
            <ArrowRight size={14} weight="bold" className="transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
