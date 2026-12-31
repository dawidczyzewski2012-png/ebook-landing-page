import { useEffect } from "react";
import Lenis from "lenis";

export const useLenis = () => {
  useEffect(() => {
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis;
    let raf;

    const stopSmoothScroll = () => {
      if (raf) cancelAnimationFrame(raf);
      if (lenis) lenis.destroy();
      lenis = undefined;
      raf = undefined;
      document.documentElement.classList.remove("lenis", "lenis-smooth");
    };

    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href");
      const el = id === "#top" ? 0 : document.querySelector(id);
      if (el === null) return;
      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(el, { offset: -72 });
      } else {
        el === 0
          ? window.scrollTo({ top: 0, behavior: "auto" })
          : el.scrollIntoView({ behavior: "auto", block: "start" });
      }
    };

    const startSmoothScroll = () => {
      stopSmoothScroll();
      lenis = new Lenis({ duration: 1.15, smoothWheel: true });
      const loop = (t) => {
        lenis.raf(t);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    };

    if (reducedMotionQuery.matches) {
      stopSmoothScroll();
    } else {
      startSmoothScroll();
    }

    const onReducedMotionChange = (event) => {
      if (event.matches) {
        stopSmoothScroll();
      } else {
        startSmoothScroll();
      }
    };

    document.addEventListener("click", onClick);
    reducedMotionQuery.addEventListener("change", onReducedMotionChange);

    return () => {
      stopSmoothScroll();
      document.removeEventListener("click", onClick);
      reducedMotionQuery.removeEventListener("change", onReducedMotionChange);
    };
  }, []);
};
