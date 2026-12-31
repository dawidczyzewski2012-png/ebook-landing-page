import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { BuyButton } from "./BuyButton";
import { BookFrame } from "./BookFrame";
import { PRICE } from "@/lib/content";

const LINES = ["Zanim wydasz", "pierwszą", "złotówkę"];
const ease = [0.22, 1, 0.36, 1];

const fade = (delay) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease },
});

export const Hero = () => {
  const { scrollY } = useScroll();
  const bookY = useTransform(scrollY, [0, 700], [0, 90]);
  const gridY = useTransform(scrollY, [0, 700], [0, -60]);

  return (
    <section id="top" data-testid="hero-section" className="relative overflow-hidden pt-28 pb-24 sm:pt-36 lg:pb-32">
      <motion.div style={{ y: gridY }} className="hero-grid pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      <div className="hero-glow pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div>
          <motion.p {...fade(0.1)} data-testid="hero-badge-age" className="inline-flex items-center gap-2 rounded-full border border-mint/25 bg-mint/[0.06] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-mint sm:tracking-[0.18em]">
            <span className="h-1.5 w-1.5 rounded-full bg-mint pulse-dot" /> Poradnik dla osób w wieku 13–18 lat
          </motion.p>

          <h1 data-testid="hero-title" className="mt-7 font-display text-[3.1rem] font-extrabold leading-[0.95] tracking-[-0.04em] text-white sm:text-7xl lg:text-[5.6rem]">
            <span className="sr-only">Zanim wydasz pierwszą złotówkę – ebook dla nastolatków o oszczędzaniu</span>
            {LINES.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.08em]" aria-hidden="true">
                <motion.span
                  className={`block ${i === 2 ? "text-gradient-mint" : ""}`}
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1.1, delay: 0.15 + i * 0.13, ease }}
                >
                  {line}
                  {i === 2 && <span className="text-mint">.</span>}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p {...fade(0.6)} data-testid="hero-subtitle" className="mt-7 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            Naucz się wydawać z głową, oszczędzać na swoje cele i nadal mieć pieniądze na przyjemności.
          </motion.p>

          <motion.div {...fade(0.75)} className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <BuyButton testId="hero-cta-button">Kup e-book · {PRICE}</BuyButton>
            <a href="#zawartosc" data-testid="hero-secondary-preview-btn" className="group inline-flex h-14 items-center justify-center gap-2 rounded-full border border-white/15 px-7 text-base text-zinc-200 transition-colors hover:border-white/35 hover:text-white">
              Zobacz, co w środku
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </a>
          </motion.div>

          <motion.ul {...fade(0.9)} data-testid="hero-trust-indicators" className="mt-10 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-[0.14em] text-zinc-400">
            <li>— Praktyczne ćwiczenia</li>
            <li>— Przykłady z życia</li>
            <li>— Płatność przez Naffy</li>
          </motion.ul>
        </div>

        <motion.div style={{ y: bookY }}>
          <BookFrame />
        </motion.div>
      </div>
    </section>
  );
};
