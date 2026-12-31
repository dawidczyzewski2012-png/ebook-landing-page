import { MARQUEE } from "@/lib/content";

const Row = ({ hidden }) => (
  <div className="flex shrink-0 items-center" aria-hidden={hidden}>
    {MARQUEE.map((t) => (
      <span key={t} className="flex items-center font-display text-3xl font-bold tracking-tight text-white/90 sm:text-5xl">
        <span className="px-6 sm:px-10">{t}</span>
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-mint sm:h-7 sm:w-7" aria-hidden="true">
          <path d="M12 0 L14 10 L24 12 L14 14 L12 24 L10 14 L0 12 L10 10 Z" fill="currentColor" />
        </svg>
      </span>
    ))}
  </div>
);

export const Marquee = () => (
  <div data-testid="editorial-marquee" className="relative overflow-hidden border-y border-white/[0.07] bg-[#0A110D] py-8 sm:py-10">
    <div className="marquee-track flex w-max">
      <Row />
      <Row hidden />
    </div>
    <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#0A110D] to-transparent" />
    <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#0A110D] to-transparent" />
  </div>
);
