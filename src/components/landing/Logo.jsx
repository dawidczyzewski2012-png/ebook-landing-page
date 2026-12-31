export const LogoMark = ({ className = "h-8 w-8" }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
    <rect width="32" height="32" rx="9" fill="#0F1A15" />
    <circle cx="16" cy="16" r="10" fill="none" stroke="#7CF5A6" strokeWidth="2" />
    <path d="M11 21 L21 11 M15 11 H21 V17" fill="none" stroke="#7CF5A6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Logo = ({ testId }) => (
  <a href="#top" data-testid={testId} className="flex items-center gap-2.5 group" aria-label="Pierwsza Złotówka – strona główna">
    <LogoMark className="h-8 w-8 transition-transform duration-500 group-hover:rotate-[20deg]" />
    <span className="font-display text-[15px] font-bold tracking-tight text-white">
      pierwsza<span className="text-mint">złotówka</span>
    </span>
  </a>
);
