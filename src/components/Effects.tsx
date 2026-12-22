"use client";

import { useEffect } from "react";
import { onFirstView, prefersReducedMotion } from "./motion";

/**
 * Page-wide scroll effects:
 * - sections ([data-wipe]) widen from slightly inset as they rise into view
 * - big headings ([data-rise]) and tiles ([data-pop]) bounce up the first time they are seen
 */
export default function Effects() {
  useEffect(() => {
    let raf = 0;
    const wipes = [...document.querySelectorAll<HTMLElement>("[data-wipe]")];
    const tick = () => {
      raf = 0;
      const still = prefersReducedMotion();
      const vh = window.innerHeight;
      for (const w of wipes) {
        const t = w.getBoundingClientRect().top;
        const q = still ? 0 : Math.max(0, Math.min(1, (t - vh * 0.25) / (vh * 0.75)));
        w.style.clipPath = q > 0 && t < vh ? `inset(0 ${(q * 3.2).toFixed(2)}% 0 ${(q * 3.2).toFixed(2)}% round 48px 48px 0 0)` : "";
      }
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick, { passive: true });
    kick();

    const stop = onFirstView([...document.querySelectorAll("[data-rise],[data-pop]")], (el, i) => {
      if (prefersReducedMotion()) return;
      const rise = el.hasAttribute("data-rise");
      el.animate(
        rise
          ? [{ transform: "translateY(70%) rotate(4deg)" }, { transform: "none" }]
          : [{ transform: `translateY(90px) rotate(${i % 2 ? 4 : -4}deg) scale(.94)` }, { transform: "none" }],
        { duration: rise ? 800 : 700, delay: rise ? 0 : i * 70, easing: "cubic-bezier(.2,1.4,.4,1)", fill: "backwards" },
      );
    });

    return () => {
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
      cancelAnimationFrame(raf);
      stop();
    };
  }, []);
  return null;
}
