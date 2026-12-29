import { motion } from "framer-motion";
import { Target, Wallet, Percent, ListChecks, NotebookPen, MessagesSquare } from "lucide-react";
import { FEATURES } from "@/lib/content";
import { Eyebrow, Reveal } from "./Reveal";

const ICONS = { goals: Target, "daily-control": Wallet, "rule-150": Percent, "cooling-list": ListChecks, "expense-journal": NotebookPen, "parents-talk": MessagesSquare };

const onMove = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

const GoalVisual = () => (
  <div className="mt-8 rounded-2xl border border-white/10 bg-black/30 p-5 sm:mt-10" aria-hidden="true">
    <div className="flex items-baseline justify-between font-mono text-xs text-zinc-400">
      <span>Cel: słuchawki</span>
      <span className="text-mint">przykład</span>
    </div>
    <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-white/10">
      <motion.div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-mint" initial={{ width: "8%" }} whileInView={{ width: "64%" }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 1.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }} />
    </div>
    <div className="mt-4 grid grid-cols-4 gap-2 font-mono text-[11px] text-zinc-400">
      {["tydz. 1", "tydz. 2", "tydz. 3", "tydz. 4"].map((w, i) => (
        <div key={w} className={`rounded-lg border px-2 py-2 text-center ${i < 3 ? "border-mint/30 text-mint" : "border-white/10"}`}>{w}</div>
      ))}
    </div>
  </div>
);

const Card = ({ f, i }) => {
  const Icon = ICONS[f.key];
  return (
    <Reveal delay={i * 0.06} className={f.span}>
      <article
        onMouseMove={onMove}
        data-testid={`bento-card-${f.key}`}
        className={`bento-card group relative flex h-full flex-col overflow-hidden rounded-3xl border p-7 transition-[border-color,transform] duration-500 hover:-translate-y-1 sm:p-8 ${f.accent ? "border-mint/30 bg-[#0F2218]" : "border-white/[0.08] bg-[#0E1512]"} hover:border-mint/40`}
      >
        <div className="flex items-center justify-between">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-mint/20 bg-mint/[0.07] text-mint transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
            <Icon className="h-5 w-5" />
          </span>
          <span className="font-mono text-xs text-zinc-500">{f.num}</span>
        </div>
        {f.big && <GoalVisual />}
        {f.accent && <p className="mt-6 font-display text-6xl font-extrabold tracking-tighter text-mint">150%</p>}
        <h3 className={`font-display font-bold tracking-tight text-white ${f.big ? "mt-auto pt-10 text-2xl sm:text-4xl" : "mt-6 text-xl"}`}>{f.title}</h3>
        <p className={`mt-3 leading-relaxed text-zinc-400 ${f.big ? "max-w-md text-base" : "text-sm"}`}>{f.text}</p>
      </article>
    </Reveal>
  );
};

export const Bento = () => (
  <section id="zawartosc" data-testid="bento-section" className="relative py-24 sm:py-32">
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <Reveal className="grid gap-6 lg:grid-cols-2 lg:items-end">
        <div>
          <Eyebrow>Co znajdziesz w e-booku</Eyebrow>
          <h2 className="mt-5 font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
            Sześć narzędzi, które zostaną z Tobą na lata.
          </h2>
        </div>
        <p className="max-w-md text-base leading-relaxed text-zinc-400 lg:justify-self-end">
          Oszczędzanie dla nastolatków bez nudnej teorii. Konkretne metody, które możesz zacząć stosować jeszcze dziś – z kieszonkowym, pierwszą pracą czy pieniędzmi z urodzin.
        </p>
      </Reveal>
      <div className="mt-14 grid grid-cols-1 gap-4 md:auto-rows-[minmax(230px,auto)] md:grid-cols-8 md:gap-5">
        {FEATURES.map((f, i) => <Card key={f.key} f={f} i={i} />)}
      </div>
    </div>
  </section>
);
