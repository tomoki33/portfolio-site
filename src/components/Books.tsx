"use client";

import { useEffect, useRef, useState } from "react";
import { books } from "@/content/books";
import { fill, ui } from "@/lib/i18n";
import { useLang } from "./lang";
import { prefersReducedMotion } from "./motion";

const ALL = books.flatMap((g) => g.items.map((b) => ({ ...b, genre: g.name, bg: g.bg, fg: g.fg })));

export default function Books() {
  const { t } = useLang();
  const [cur, setCur] = useState(0);
  const shelf = useRef<HTMLDivElement>(null);

  // While the shelf is on screen, scrolling the page slides it sideways.
  useEffect(() => {
    const sh = shelf.current;
    if (!sh) return;
    let last: number | null = null;
    const onScroll = () => {
      const top = sh.getBoundingClientRect().top;
      if (!prefersReducedMotion() && last !== null && top < window.innerHeight && top > -sh.offsetHeight) sh.scrollLeft += (last - top) * 1.4;
      last = top;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toGenre = (gi: number) => {
    const sh = shelf.current;
    const first = books.slice(0, gi).reduce((n, g) => n + g.items.length, 0);
    const b = sh?.querySelectorAll<HTMLElement>("[data-spine]")[first];
    if (sh && b) sh.scrollTo({ left: b.offsetLeft - sh.offsetLeft - 24, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    setCur(first);
  };

  const b = ALL[cur];
  return (
    <section id="books" data-wipe className="panel" style={{ background: "#FFFFFF", color: "#0B1240", padding: "104px 0 112px" }}>
      <div className="section-head" style={{ padding: "0 var(--pad)", marginBottom: 0 }}>
        <h2 data-rise className="h2" style={{ color: "#2A4BFF" }}>
          {t(ui.books.title)}
        </h2>
        <p className="book-now" aria-live="polite">
          <strong>{b.title}</strong>
          {b.author}、{t(b.genre)}　{fill(t(ui.books.total), { n: ALL.length })}
        </p>
      </div>
      <div className="chips" style={{ padding: "20px var(--pad) 0" }}>
        {books.map((g, gi) => (
          <button key={gi} type="button" className="chip" onClick={() => toGenre(gi)}>
            {t(g.name)} {g.items.length}
          </button>
        ))}
      </div>
      <div ref={shelf} className="shelf" role="group" aria-label={t(ui.books.shelf)}>
        {ALL.map((x, i) => (
          <button
            key={x.title}
            type="button"
            data-spine
            className="spine"
            aria-pressed={i === cur}
            onMouseEnter={() => setCur(i)}
            onFocus={() => setCur(i)}
            onClick={() => setCur(i)}
            style={{ flex: `0 0 ${46 + ((i * 29) % 20)}px`, height: 290 + ((i * 47) % 84), background: x.bg, color: x.fg }}
          >
            <span>{x.title}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
