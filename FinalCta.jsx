import { BuyButton } from "./BuyButton";
import { Reveal } from "./Reveal";
import { PRICE } from "@/lib/content";

export const FinalCta = () => (
  <section data-testid="final-cta-section" className="px-5 pb-24 sm:px-8 sm:pb-32">
    <Reveal>
      <div className="final-cta relative mx-auto max-w-7xl overflow-hidden rounded-[36px] border border-mint/25 px-6 py-20 text-center sm:px-12 sm:py-28">
        <div className="hero-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-mint">Twój pierwszy krok</p>
          <h2 className="mx-auto mt-6 max-w-4xl font-display text-4xl font-extrabold leading-[1] tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl">
            Pierwsza złotówka to dobry moment, żeby zacząć.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base text-zinc-300 sm:text-lg">
            Nauczysz się decydować o swoich pieniądzach – zanim zrobią to za Ciebie impulsy, reklamy i promocje.
          </p>
          <BuyButton testId="final-cta-button" size="lg" className="mt-12">Kup e-book za {PRICE}</BuyButton>
          <p data-testid="final-cta-guarantee-note" className="mt-5 text-sm text-zinc-400">Zakup realizowany przez Naffy.</p>
        </div>
      </div>
    </Reveal>
  </section>
);
