"use client";

import { useEffect, useRef } from "react";
import { ui } from "@/lib/i18n";
import { useLang } from "./lang";
import { HEADER_OFFSET, prefersReducedMotion } from "./motion";

const NAV = [
  { id: "career", key: "career" },
  { id: "tech", key: "tech", long: true },
  { id: "output", key: "output" },
  { id: "story", key: "story" },
  { id: "books", key: "books", long: true },
  { id: "hobby", key: "hobby" },
] as const;

/** Smooth jump that lands just below the sticky header. */
export function jumpTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  window.scrollTo({
    top: window.scrollY + el.getBoundingClientRect().top - HEADER_OFFSET,
    behavior: prefersReducedMotion() ? "auto" : "smooth",
  });
}

export default function Header() {
  const { lang, setLang, t } = useLang();
  const eRef = useRef<HTMLSpanElement>(null);

  // The "e" in the logo turns once for every section you pass.
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      raf = 0;
      if (!eRef.current) return;
      const passed = [...document.querySelectorAll("main section[id]")].filter((s) => s.getBoundingClientRect().top < 320).length;
      eRef.current.style.transform = prefersReducedMotion() ? "" : `rotate(${passed * 360}deg)`;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    window.addEventListener("scroll", kick, { passive: true });
    return () => {
      window.removeEventListener("scroll", kick);
      cancelAnimationFrame(raf);
    };
  }, []);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    history.replaceState(null, "", `#${id}`);
    jumpTo(id);
  };

  return (
    <header className="header">
      <a href="#top" className="logo" aria-label={t(ui.toTop)} onClick={go("top")}>
        t<span ref={eRef} className="logo-e">e</span>z
      </a>
      <nav className="nav">
        {NAV.map((n) => (
          <a key={n.id} href={`#${n.id}`} className={"long" in n ? "nav-long" : undefined} onClick={go(n.id)}>
            {t(ui.nav[n.key])}
          </a>
        ))}
        <div className="lang" role="group" aria-label={t(ui.langSwitch)}>
          {(["ja", "en"] as const).map((l) => (
            <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)}>
              {l.toUpperCase()}
            </button>
          ))}
        </div>
      </nav>
    </header>
  );
}
