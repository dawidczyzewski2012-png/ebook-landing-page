import { ArrowUpRight } from "lucide-react";
import { NAFFY_URL } from "@/lib/content";

const SIZES = {
  sm: "h-10 px-4 text-sm",
  md: "h-14 px-7 text-base",
  lg: "h-16 sm:h-20 px-8 sm:px-12 text-lg sm:text-2xl",
};

export const BuyButton = ({ testId, size = "md", children = "Kup e-book", className = "" }) => (
  <a
    href={NAFFY_URL}
    target="_blank"
    rel="noopener noreferrer"
    data-testid={testId}
    className={`buy-btn group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-mint font-semibold text-[#06110B] shadow-[0_0_0_1px_rgba(124,245,166,0.4),0_18px_50px_-12px_rgba(124,245,166,0.55)] transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_0_1px_rgba(124,245,166,0.7),0_24px_60px_-10px_rgba(124,245,166,0.7)] active:translate-y-0 ${SIZES[size]} ${className}`}
  >
    <span className="relative z-10">{children}</span>
    <ArrowUpRight className="relative z-10 h-[1.1em] w-[1.1em] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
  </a>
);
