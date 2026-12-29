import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { BuyButton } from "./BuyButton";
import { NAV, PRICE } from "@/lib/content";

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-testid="navbar-container"
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 border-b ${
        scrolled ? "bg-[#070B09]/75 backdrop-blur-xl border-white/10" : "bg-transparent border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8" aria-label="Nawigacja główna">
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
        <BuyButton testId="nav-cta-button" size="sm">
          <span className="hidden sm:inline">Kup e-book · {PRICE}</span>
          <span className="sm:hidden">Kup e-book</span>
        </BuyButton>
      </nav>
    </header>
  );
};
