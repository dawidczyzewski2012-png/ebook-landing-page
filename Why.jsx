import { Headphones, Users, Gamepad2, Croissant } from "lucide-react";
import { SCENARIOS } from "@/lib/content";
import { Eyebrow, Reveal } from "./Reveal";
import { Calculator } from "./Calculator";

const ICONS = { headphones: Headphones, friends: Users, gaming: Gamepad2, snacks: Croissant };

export const Why = () => (
  <section id="dlaczego" data-testid="scenarios-section" className="relative py-24 sm:py-32">
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <Reveal>
        <Eyebrow>Dlaczego warto?</Eyebrow>
        <h2 className="mt-5 max-w-4xl font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
          Zero teorii z podręcznika. <span className="text-zinc-500">Same sytuacje, które znasz.</span>
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
          To praktyczny poradnik – każdy rozdział kończy się czymś, co możesz zrobić od razu. Pokazuje, jak oszczędzać pieniądze w prawdziwym życiu nastolatka, a nie w arkuszu kalkulacyjnym.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
        <ol className="grid gap-px overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2">
          {SCENARIOS.map((s, i) => {
            const Icon = ICONS[s.key];
            return (
              <li key={s.key} data-testid={`scenario-item-${s.key}`} className="group bg-[#0B110E] p-7 transition-colors duration-500 hover:bg-[#101A15] sm:p-8">
                <Reveal delay={i * 0.08} y={18}>
                  <div className="flex items-center justify-between">
                    <Icon className="h-6 w-6 text-mint transition-transform duration-500 group-hover:-translate-y-1" />
                    <span className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">{s.tag}</span>
                  </div>
                  <h3 className="mt-8 font-display text-xl font-bold tracking-tight text-white">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">{s.text}</p>
                </Reveal>
              </li>
            );
          })}
        </ol>
        <Reveal delay={0.15}>
          <Calculator />
        </Reveal>
      </div>
    </div>
  </section>
);
