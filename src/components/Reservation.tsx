"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CaretLeft, CaretRight } from "@phosphor-icons/react";

const DAYS = ["Lu", "Ma", "Mi", "Ju", "Vi", "Sa", "Do"];
const TIMES = ["20:00", "20:30", "21:00", "21:30", "22:00", "22:30", "23:00"];
const GUESTS = [1, 2, 3, 4, 5, 6, 7, 8];

function getDaysInMonth(y: number, m: number) { return new Date(y, m + 1, 0).getDate(); }
function getFirstDay(y: number, m: number) { const d = new Date(y, m, 1).getDay(); return d === 0 ? 6 : d - 1; }

const MONTHS = ["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];

export default function Reservation() {
  const today = new Date();
  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());
  const [day, setDay] = useState<number | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDay(year, month);

  const prev = () => { if (month === 0) { setMonth(11); setYear(year - 1); } else setMonth(month - 1); setDay(null); };
  const next = () => { if (month === 11) { setMonth(0); setYear(year + 1); } else setMonth(month + 1); setDay(null); };
  const isPast = (d: number) => { const dt = new Date(year, month, d); const t = new Date(); t.setHours(0,0,0,0); return dt < t; };
  const isSunday = (d: number) => new Date(year, month, d).getDay() === 0;

  return (
    <section id="reservar" className="py-32 md:py-48">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        {/* Header - massive centered serif */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20 text-center md:mb-28"
        >
          <p className="mb-4 font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.3em] text-rose">
            RESERVAS
          </p>
          <h2 className="font-[family-name:var(--font-serif)] text-4xl font-normal text-cream md:text-6xl lg:text-7xl">
            Tu mesa te esta
            <br />
            <em>esperando.</em>
          </h2>
        </motion.div>

        {/* Reservation - minimal centered */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mx-auto max-w-xl"
        >
          {/* Calendar */}
          <div className="mb-10">
            <div className="mb-4 flex items-center justify-between">
              <button onClick={prev} className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-cream/40 transition-colors hover:text-cream">
                <CaretLeft size={14} />
              </button>
              <p className="font-[family-name:var(--font-serif)] text-base text-cream">{MONTHS[month]} {year}</p>
              <button onClick={next} className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-cream/40 transition-colors hover:text-cream">
                <CaretRight size={14} />
              </button>
            </div>

            <div className="mb-2 grid grid-cols-7 gap-1">
              {DAYS.map((d) => (
                <div key={d} className="py-2 text-center font-[family-name:var(--font-body)] text-[11px] text-cream/20">{d}</div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: firstDay }).map((_, i) => <div key={`e-${i}`} />)}
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const d = i + 1;
                const disabled = isPast(d) || isSunday(d);
                const selected = day === d;
                return (
                  <button
                    key={d}
                    disabled={disabled}
                    onClick={() => setDay(d)}
                    className={`flex h-11 items-center justify-center rounded-full font-[family-name:var(--font-body)] text-sm transition-all duration-300 ${
                      selected ? "bg-rose text-white" : disabled ? "cursor-not-allowed text-cream/10" : "text-cream/50 hover:bg-surface-light hover:text-cream"
                    }`}
                  >
                    {d}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Time */}
          <div className="mb-8">
            <p className="mb-3 font-[family-name:var(--font-body)] text-[11px] tracking-[0.2em] text-cream/25">HORARIO</p>
            <div className="flex flex-wrap gap-2">
              {TIMES.map((t) => (
                <button
                  key={t}
                  onClick={() => setTime(t)}
                  className={`rounded-full px-4 py-2.5 font-[family-name:var(--font-body)] text-sm transition-all duration-300 ${
                    time === t ? "bg-rose text-white" : "border border-border text-cream/40 hover:border-cream/20 hover:text-cream"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Guests */}
          <div className="mb-10">
            <p className="mb-3 font-[family-name:var(--font-body)] text-[11px] tracking-[0.2em] text-cream/25">COMENSALES</p>
            <div className="flex flex-wrap gap-2">
              {GUESTS.map((g) => (
                <button
                  key={g}
                  onClick={() => setGuests(g)}
                  className={`flex h-11 w-11 items-center justify-center rounded-full font-[family-name:var(--font-body)] text-sm transition-all duration-300 ${
                    guests === g ? "bg-rose text-white" : "border border-border text-cream/40 hover:border-cream/20 hover:text-cream"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="mb-10 h-px bg-border" />

          {/* Contact */}
          <div className="mb-8 space-y-4">
            <div className="flex flex-col gap-2">
              <label className="font-[family-name:var(--font-body)] text-[11px] tracking-[0.15em] text-cream/25">NOMBRE</label>
              <input
                type="text" value={name} onChange={(e) => setName(e.target.value)}
                placeholder="Tu nombre"
                className="rounded-xl border border-border bg-transparent px-5 py-4 font-[family-name:var(--font-body)] text-sm text-cream placeholder:text-cream/15 outline-none transition-colors focus:border-rose/40"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="font-[family-name:var(--font-body)] text-[11px] tracking-[0.15em] text-cream/25">TELEFONO</label>
              <input
                type="tel" value={phone} onChange={(e) => setPhone(e.target.value)}
                placeholder="+54 11 ..."
                className="rounded-xl border border-border bg-transparent px-5 py-4 font-[family-name:var(--font-body)] text-sm text-cream placeholder:text-cream/15 outline-none transition-colors focus:border-rose/40"
              />
            </div>
          </div>

          {/* Submit */}
          <button
            disabled={!day || !time || !name}
            className="w-full rounded-full bg-rose py-5 font-[family-name:var(--font-heading)] text-base font-semibold text-white transition-all duration-300 hover:bg-rose-dim active:scale-[0.98] disabled:opacity-20 disabled:cursor-not-allowed"
          >
            Confirmar reserva
          </button>
          <p className="mt-4 text-center font-[family-name:var(--font-body)] text-[11px] text-cream/20">
            Confirmacion inmediata por WhatsApp
          </p>
        </motion.div>
      </div>
    </section>
  );
}
