"use client";

import { useEffect, useRef } from "react";
import { links, profile } from "@/content/profile";
import { LinkIcon } from "./Icons";
import { useLang } from "./lang";
import { prefersReducedMotion } from "./motion";

/** The big "tez". Letters drop in, then hop toward the pointer and squash on the way back. */
export default function Hero() {
  const { t } = useLang();
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const letters = [...el.querySelectorAll<HTMLElement>("[data-l]")];
    const pos = letters.map(() => 0);
    const vel = letters.map(() => 0);
    let tx: number | null = null;
    let raf = 0;

    const tick = () => {
      raf = 0;
      const still = prefersReducedMotion();
      const size = el.offsetHeight;
      const p = still ? 0 : Math.max(0, Math.min(1, window.scrollY / 700));
      let busy = false;
      letters.forEach((l, i) => {
        let goal = 0;
        if (tx !== null && !still) {
          const c = l.getBoundingClientRect();
          const d = (tx - (c.left + c.width / 2)) / (size * 0.4);
          goal = -Math.exp(-d * d) * size * 0.11;
        }
        vel[i] = (vel[i] + (goal - pos[i]) * 0.14) * 0.78;
        pos[i] += vel[i];
        if (Math.abs(vel[i]) > 0.05 || Math.abs(goal - pos[i]) > 0.2) busy = true;
        const drift = p * size * [0.1, 0, 0.22][i];
        l.style.transform = still ? "" : `translateY(${(pos[i] - drift).toFixed(2)}px)${i === 1 ? ` rotate(${(p * 360).toFixed(1)}deg)` : ""}`;
      });
      if (busy) raf = requestAnimationFrame(tick);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const near = e.clientY > r.top - 60 && e.clientY < r.bottom + 60 && e.clientX < r.right + 80;
      if (!near && tx === null) return;
      tx = near ? e.clientX : null;
      kick();
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", kick, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", kick);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="top" className="hero">
      <div className="hero-row">
        <div ref={stage} className="hero-tez" aria-hidden="true">
          <span data-l>
            <span className="drop">t</span>
          </span>
          <span data-l className="e">
            <span className="drop" style={{ animationDelay: ".3s" }}>
              e
            </span>
          </span>
          <span data-l>
            <span className="drop" style={{ animationDelay: ".12s" }}>
              z
            </span>
          </span>
        </div>
        <div className="hero-links">
          {links.map((l) => (
            <a key={l.key} className="ico" href={l.url} aria-label={l.label} target="_blank" rel="noopener noreferrer">
              <LinkIcon k={l.key} />
            </a>
          ))}
        </div>
      </div>
      <h1 className="hero-name">
        {t(profile.name)}
        <small>
          {t({ ja: "Tomoki Miyazawa、", en: "宮澤 知輝 · " })}
          {t(profile.role)}
        </small>
      </h1>
    </section>
  );
}
