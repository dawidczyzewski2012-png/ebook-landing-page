import { useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { COVER_URL } from "@/lib/content";
import { LogoMark } from "./Logo";

export const BookFrame = () => {
  const [imageFailed, setImageFailed] = useState(false);
  const reducedMotion = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [9, -9]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 120, damping: 18 });
  const gx = useTransform(mx, [-0.5, 0.5], ["20%", "80%"]);
  const gy = useTransform(my, [-0.5, 0.5], ["15%", "85%"]);

  const onMove = (e) => {
    if (reducedMotion) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div className="relative mx-auto w-full max-w-[440px] [perspective:1400px]" onMouseMove={onMove} onMouseLeave={onLeave} data-testid="hero-book-3d-container">
      <div className="spotlight absolute -inset-16 -z-10" aria-hidden="true" />
      <motion.div
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        initial={{ opacity: 0, y: 60, rotateZ: -4 }}
        animate={{ opacity: 1, y: 0, rotateZ: 0 }}
        transition={reducedMotion ? { duration: 0 } : { duration: 1.3, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative aspect-[620/768] w-full overflow-hidden rounded-[28px] border border-mint/20 bg-[#0B1A13] shadow-[0_60px_120px_-40px_rgba(124,245,166,0.45)]"
      >
        {imageFailed ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 bg-gradient-to-br from-[#12251A] to-[#09110D] px-8 text-center" role="img" aria-label="Okładka e-booka Zanim wydasz pierwszą złotówkę">
            <LogoMark className="h-20 w-20" />
            <p className="font-display text-2xl font-bold leading-tight text-white">Zanim wydasz pierwszą złotówkę</p>
          </div>
        ) : (
          <img
            src={COVER_URL}
            alt="Okładka e-booka „Zanim wydasz pierwszą złotówkę” – praktyczny poradnik oszczędzania dla nastolatków"
            width="1344"
            height="768"
            fetchPriority="high"
            decoding="async"
            onError={() => setImageFailed(true)}
            className="absolute top-0 h-full max-w-none"
            style={{ width: "216.8%", left: "-9.7%" }}
          />
        )}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mix-blend-soft-light"
          style={{ background: useTransform([gx, gy], ([x, y]) => `radial-gradient(420px circle at ${x} ${y}, rgba(255,255,255,0.35), transparent 55%)`) }}
        />
        <div className="pointer-events-none absolute inset-0 rounded-[28px] ring-1 ring-inset ring-white/10" aria-hidden="true" />
      </motion.div>
      <div
        className="absolute -bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-[#0C1410]/90 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-300 backdrop-blur sm:flex"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-mint pulse-dot" /> E-book · wersja cyfrowa
      </div>
    </div>
  );
};
