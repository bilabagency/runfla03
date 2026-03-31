"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["5%", "-5%"]);

  return (
    <section id="cocina" ref={ref} className="py-32 md:py-48">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        {/* Big statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-24 md:mb-36 md:pr-[20vw]"
        >
          <p className="mb-6 font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.3em] text-rose">
            FILOSOFIA
          </p>
          <h2 className="font-[family-name:var(--font-serif)] text-3xl font-normal leading-[1.15] text-cream md:text-5xl lg:text-6xl">
            Los sabores no tienen pasaporte.
            <br />
            <em className="text-cream/40">
              Tomamos tecnicas de Asia, especias de Medio Oriente,
              productos argentinos y presentaciones europeas
            </em>{" "}
            para crear platos que no existen en ningun otro lugar.
          </h2>
        </motion.div>

        {/* Two images with parallax offset */}
        <div className="grid gap-4 md:grid-cols-[1.5fr_1fr] md:gap-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="aspect-[4/3] overflow-hidden rounded-2xl md:rounded-3xl"
          >
            <motion.img
              style={{ y: imgY }}
              src="/images/dish-9.jpg"
              alt="Tacos compartidos"
              className="h-[110%] w-full object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between md:pt-20"
          >
            <div className="aspect-[3/4] overflow-hidden rounded-2xl md:rounded-3xl">
              <img
                src="/images/dish-7.jpg"
                alt="Preparacion de plato"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-8 grid grid-cols-3 gap-4 md:mt-12">
              {[
                { value: "8+", label: "cocinas" },
                { value: "Mar-Sab", label: "20 a 00:30" },
                { value: "Palermo", label: "Buenos Aires" },
              ].map((s) => (
                <div key={s.label}>
                  <p className="font-[family-name:var(--font-serif)] text-xl text-copper md:text-2xl">
                    {s.value}
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-body)] text-[11px] text-cream/30">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
