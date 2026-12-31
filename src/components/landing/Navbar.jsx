import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { BuyButton } from "./BuyButton";
import { NAV, PRICE } from "@/lib/content";

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      data-testid="navbar-container"
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 border-b ${
        scrolled ? "bg-[#070B09]/75 backdrop-blur-xl border-white/10" : "bg-transparent border-transparent"
      }`}
    >
      <nav className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8" aria-label="Nawigacja główna">
        <Logo testId="navbar-logo" />
        <ul className="hidden items-center gap-8 md:flex">
          {NAV.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} data-testid={`nav-link-${n.id}`} className="text-sm text-zinc-300 transition-colors hover:text-white">
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2 md:gap-0">
          <BuyButton testId="nav-cta-button" size="sm" className="md:block">
            <span className="hidden sm:inline">Kup e-book · {PRICE}</span>
            <span className="sm:hidden">Kup e-book</span>
          </BuyButton>
          <button
            type="button"
            className="ml-2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#0B110E]/90 text-white transition-colors duration-300 hover:border-mint/40 hover:text-mint md:hidden"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Zamknij menu" : "Otwórz menu"}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-navigation"
        className={`absolute inset-x-0 top-full px-5 pb-5 transition-[opacity,transform,visibility] duration-300 md:hidden ${
          menuOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 opacity-0"
        }`}
      >
        <nav
          className="mx-auto max-w-7xl overflow-hidden rounded-2xl border border-white/10 bg-[#0B110E]/95 p-2 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.8)] backdrop-blur-xl"
          aria-label="Menu mobilne"
        >
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              data-testid={`mobile-nav-link-${n.id}`}
              onClick={closeMenu}
              className="flex items-center justify-between rounded-xl px-4 py-3.5 text-base text-zinc-200 transition-colors duration-300 hover:bg-mint/[0.07] hover:text-mint"
            >
              {n.label}
              <span aria-hidden="true" className="text-mint">→</span>
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};
