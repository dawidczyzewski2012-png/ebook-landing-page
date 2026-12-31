import { Logo } from "./Logo";
import { NAV, NAFFY_URL } from "@/lib/content";

export const Footer = () => (
  <footer data-testid="footer-container" className="border-t border-white/[0.07] py-12">
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 sm:px-8 md:flex-row md:items-center md:justify-between">
      <div data-testid="footer-brand">
        <Logo testId="footer-logo" />
        <p className="mt-3 max-w-sm text-sm text-zinc-400">E-book o oszczędzaniu i zarządzaniu kieszonkowym dla nastolatków 13–18 lat.</p>
      </div>
      <nav aria-label="Stopka" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-zinc-400">
        {NAV.map((n) => (
          <a key={n.id} href={`#${n.id}`} data-testid={`footer-link-${n.id}`} className="transition-colors hover:text-white">{n.label}</a>
        ))}
        <a href={NAFFY_URL} target="_blank" rel="noopener noreferrer" data-testid="footer-naffy-link" className="text-mint transition-colors hover:text-white">Kup na Naffy</a>
      </nav>
    </div>
    <p data-testid="footer-copyright" className="mx-auto mt-10 max-w-7xl px-5 text-xs text-zinc-500 sm:px-8">
      © {new Date().getFullYear()} Zanim wydasz pierwszą złotówkę. Treści mają charakter edukacyjny i nie stanowią porady inwestycyjnej.
    </p>
  </footer>
);
