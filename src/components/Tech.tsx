"use client";

import { useEffect, useRef, useState } from "react";
import { career } from "@/content/career";
import { personal, techGroups } from "@/content/tech";
import { ui } from "@/lib/i18n";
import { useLang } from "./lang";
import { onFirstView, prefersReducedMotion } from "./motion";

const NAMES = techGroups.flatMap((g) => g.items);

export default function Tech() {
  const { t } = useLang();
  const [active, setActive] = useState(NAMES[0]);
  const held = useRef(false);
  const box = useRef<HTMLDivElement>(null);

  // Pills drop in from above the first time the section is seen.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    return onFirstView([el], () => {
      if (prefersReducedMotion()) return;
      el.querySelectorAll("[data-pill]").forEach((p, i) =>
        p.animate(
          [
            { transform: `translateY(-420px) rotate(${((i * 37) % 50) - 25}deg)`, opacity: 0 },
            { transform: `translateY(0) rotate(${((i * 23) % 10) - 5}deg)`, opacity: 1, offset: 0.6 },
            { transform: "translateY(-16px)", offset: 0.78 },
            { transform: "none" },
          ],
          { duration: 900, delay: (i * 53) % 700, fill: "backwards", easing: "cubic-bezier(.4,0,.5,1)" },
        ),
      );
    });
  }, []);

  // Until the visitor picks one, cycle through them so the "where I used it" line keeps changing.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let i = 0;
    const id = setInterval(() => {
      if (held.current) return;
      i = (i + 1) % NAMES.length;
      setActive(NAMES[i]);
    }, 1600);
    return () => clearInterval(id);
  }, []);

  const where = [...career.filter((j) => j.stack.includes(active)).map((j) => j.org), ...(personal.includes(active) ? [t(ui.tech.personal)] : [])].join("、");

  const pick = (n: string) => {
    held.current = true;
    setActive(n);
  };

  return (
    <section id="tech" data-wipe className="panel panel-pad" style={{ background: "#0B1240", color: "#FFFFFF", paddingBottom: 112 }}>
      <div className="section-head" style={{ marginBottom: 48 }}>
        <h2 data-rise className="h2">
          {t(ui.tech.title)}
        </h2>
        <p className="tech-now" aria-live="polite">
          <strong>{active}</strong>
          {where}
        </p>
      </div>
      <div ref={box}>
        {techGroups.map((g, gi) => (
          <div key={gi} className="tech-row">
            <h3>{t(g.name)}</h3>
            <div className="pills">
              {g.items.map((n) => (
                <button
                  key={n}
                  type="button"
                  data-pill
                  className="pill"
                  aria-pressed={active === n}
                  onMouseEnter={() => pick(n)}
                  onFocus={() => pick(n)}
                  onClick={() => pick(n)}
                  style={{ background: gi % 2 ? "#2A4BFF" : "#FFFFFF", color: gi % 2 ? "#FFFFFF" : "#0B1240" }}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
