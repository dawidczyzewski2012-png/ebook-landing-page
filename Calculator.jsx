import { useState } from "react";
import { Slider } from "@/components/ui/slider";

const fmt = (n) => n.toLocaleString("pl-PL", { maximumFractionDigits: 0 });

export const Calculator = () => {
  const [daily, setDaily] = useState(6);
  const school = 20;
  const rows = [
    { label: "Miesiąc szkoły", value: daily * school },
    { label: "Semestr (≈5 mies.)", value: daily * school * 5 },
    { label: "Rok szkolny (≈10 mies.)", value: daily * school * 10 },
  ];

  return (
    <div data-testid="interactive-savings-calculator" className="relative overflow-hidden rounded-3xl border border-mint/25 bg-[#0D1E15] p-7 sm:p-10">
      <div className="spotlight-soft pointer-events-none absolute -right-24 -top-24 h-72 w-72" aria-hidden="true" />
      <h3 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">Gdzie uciekają Twoje drobne?</h3>
      <p className="mt-2 text-sm text-zinc-400">Ile wydajesz dziennie „przy okazji” po szkole?</p>

      <div className="mt-8 flex items-end justify-between">
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-400">Dziennie</span>
        <span className="font-display text-5xl font-extrabold tracking-tighter text-mint" data-testid="calculator-daily-value">{daily} zł</span>
      </div>
      <Slider data-testid="calculator-daily-slider" className="mt-5" min={2} max={30} step={1} value={[daily]} onValueChange={(v) => setDaily(v[0])} aria-label="Kwota wydawana dziennie" />

      <dl data-testid="calculator-result-display" className="mt-8 divide-y divide-white/10 border-t border-white/10">
        {rows.map((r) => (
          <div key={r.label} className="flex items-center justify-between py-4">
            <dt className="text-sm text-zinc-300">{r.label}</dt>
            <dd className="font-display text-2xl font-bold tabular-nums text-white">{fmt(r.value)} zł</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 font-mono text-[11px] leading-relaxed text-zinc-400">Prosty rachunek: kwota × 20 dni szkolnych w miesiącu. Bez inwestycji, bez obietnic – tylko świadomość.</p>
    </div>
  );
};
