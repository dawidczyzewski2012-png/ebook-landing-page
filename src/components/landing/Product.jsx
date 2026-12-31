import { Check } from "lucide-react";
import { COVER_URL, PRICE } from "@/lib/content";
import { BuyButton } from "./BuyButton";
import { Eyebrow, Reveal } from "./Reveal";

const POINTS = [
  "Jak oszczędzać na konkretne cele",
  "Kontrola codziennych wydatków i Zasada 150%",
  "Lista zakupów do przemyślenia i dziennik wydatków",
  "Rozmowa z rodzicami o kieszonkowym",
];

export const Product = () => (
  <section id="ebook" data-testid="product-section" className="relative py-24 sm:py-32">
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <Reveal>
        <Eyebrow>Prezentacja produktu</Eyebrow>
      </Reveal>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
        <Reveal>
          <figure className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-[#0B1A13]">
            <img
              src={COVER_URL}
              alt="E-book „Zanim wydasz pierwszą złotówkę” – okładka i podgląd na telefonie"
              width="1344"
              height="768"
              loading="lazy"
              decoding="async"
              className="block aspect-[16/9] h-auto w-full object-cover transition-transform [transition-duration:1400ms] ease-out group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-0 rounded-[28px] ring-1 ring-inset ring-white/10" />
          </figure>
        </Reveal>

        <Reveal delay={0.1}>
          <div data-testid="product-specs-card" className="flex h-full flex-col rounded-[28px] border border-mint/25 bg-[#0E1A14] p-7 sm:p-9">
            <h2 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-white">
              Zanim wydasz pierwszą złotówkę
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Praktyczny poradnik oszczędzania i budowania majątku dla nastolatków. Edukacja finansowa młodzieży w przystępnej, konkretnej formie – do czytania na telefonie, tablecie lub czytniku.
            </p>
            <ul className="mt-6 space-y-3">
              {POINTS.map((p) => (
                <li key={p} className="flex gap-3 text-sm text-zinc-200">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-mint" /> {p}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-8">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-400">Cena e-booka</p>
              <p data-testid="product-price-tag" className="mt-1 font-display text-6xl font-extrabold tracking-tighter text-white">
                14,99<span className="ml-2 text-3xl text-mint">zł</span>
              </p>
              <BuyButton testId="product-buy-now-button" className="mt-6 w-full">Kup e-book · {PRICE}</BuyButton>
              <p data-testid="product-guarantee-badge" className="mt-4 text-center text-xs text-zinc-400">Bezpieczny zakup i płatność na platformie Naffy.</p>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);
