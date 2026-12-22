"use client";

import { useEffect, useRef } from "react";
import { chapters, storyEnd, storyIntro } from "@/content/story";
import { ui } from "@/lib/i18n";
import { Arrow, ELegs } from "./Icons";
import { jumpTo } from "./Header";
import { useLang } from "./lang";
import { prefersReducedMotion } from "./motion";

/** Wider chapters for longer text, so nothing is cramped next to the big word. */
function widthFor(len: number) {
  return len > 260 ? 1400 : len > 160 ? 1300 : 1080;
}
function wordSize(w: string) {
  return w.length <= 1 ? 300 : /^[\x00-\x7F]+$/.test(w) && w.length > 3 ? 145 : 190;
}

export default function Story() {
  const { t, lang } = useLang();
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  // Sideways scrolling only when the visitor asks for it: swipe, shift+wheel, drag, arrows or the timeline.
  useEffect(() => {
    const st = root.current;
    const tr = track.current;
    if (!st || !tr) return;
    const run = st.querySelector<SVGElement>("[data-runner]")!;
    const fillBar = st.querySelector<HTMLElement>("[data-fill]")!;
    const line = st.querySelector<HTMLElement>("[data-line]")!;
    const more = st.querySelector<HTMLElement>("[data-more]")!;
    const pin = st.querySelector<HTMLElement>("[data-pin]")!;
    let raf = 0;
    let lastX = -1;
    let runTimer = 0;

    const tick = () => {
      raf = 0;
      if (window.innerWidth <= 860) return;
      const arts = [...tr.querySelectorAll<HTMLElement>(".ch")];
      const stops = [...st.querySelectorAll<HTMLElement>("[data-stop]")];
      const max = Math.max(1, tr.scrollWidth - tr.clientWidth);
      const x = tr.scrollLeft;
      const base = arts[0].offsetLeft;
      let f = 0;
      if (x >= max - 2) f = arts.length - 1;
      else
        for (let i = 0; i < arts.length - 1; i++) {
          const a = arts[i].offsetLeft - base;
          const b = Math.min(max, arts[i + 1].offsetLeft - base);
          if (x >= a && x < b) {
            f = i + (x - a) / Math.max(1, b - a);
            break;
          }
        }
      const lw = line.clientWidth;
      const cx = (i: number) => (lw * i) / (stops.length - 1);
      const i0 = Math.floor(f);
      const px = cx(i0) + (cx(Math.min(stops.length - 1, i0 + 1)) - cx(i0)) * (f - i0);
      run.style.transform = `translateX(${px.toFixed(1)}px)`;
      fillBar.style.width = `${px.toFixed(1)}px`;
      stops.forEach((b, i) => b.classList.toggle("on", i <= Math.round(f)));
      more.style.opacity = x >= max - 4 ? "0" : "1";
      const still = prefersReducedMotion();
      const mid = window.innerWidth / 2;
      st.querySelectorAll<HTMLElement>("[data-par]").forEach((e) => {
        const b = e.parentElement!.getBoundingClientRect();
        e.style.transform = `translateX(${(-(b.left + b.width / 2 - mid) * (still ? 0 : 0.1)).toFixed(1)}px) rotate(-6deg)`;
      });
      if (lastX >= 0 && Math.abs(x - lastX) > 0.5 && !still) {
        pin.dataset.run = "1";
        clearTimeout(runTimer);
        runTimer = window.setTimeout(() => (pin.dataset.run = ""), 180);
      }
      lastX = x;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const goTo = (i: number) => {
      const arts = [...tr.querySelectorAll<HTMLElement>(".ch")];
      const k = Math.max(0, Math.min(arts.length - 1, i));
      tr.scrollTo({ left: arts[k].offsetLeft - arts[0].offsetLeft, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    };
    const onClick = (e: MouseEvent) => {
      const b = (e.target as Element).closest<HTMLElement>("[data-step],[data-stop]");
      if (!b) return;
      if (b.dataset.stop) return goTo(Number(b.dataset.stop));
      const arts = [...tr.querySelectorAll<HTMLElement>(".ch")];
      const base = arts[0].offsetLeft;
      let cur = 0;
      arts.forEach((a, j) => {
        if (a.offsetLeft - base <= tr.scrollLeft + 8) cur = j;
      });
      goTo(cur + Number(b.dataset.step));
    };

    // Mouse drag. A drag that moved does not count as a click on whatever was under the pointer.
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0 || window.innerWidth <= 860) return;
      const x0 = e.clientX;
      const s0 = tr.scrollLeft;
      let moved = false;
      const mv = (ev: PointerEvent) => {
        const d = ev.clientX - x0;
        if (Math.abs(d) > 5) {
          moved = true;
          tr.classList.add("drag");
        }
        if (moved) tr.scrollLeft = s0 - d;
      };
      const up = () => {
        window.removeEventListener("pointermove", mv);
        window.removeEventListener("pointerup", up);
        tr.classList.remove("drag");
        if (moved) {
          const stop = (ev: Event) => {
            ev.preventDefault();
            ev.stopPropagation();
          };
          window.addEventListener("click", stop, { capture: true, once: true });
          setTimeout(() => window.removeEventListener("click", stop, { capture: true }), 50);
        }
      };
      window.addEventListener("pointermove", mv);
      window.addEventListener("pointerup", up);
    };

    tr.addEventListener("scroll", kick, { passive: true });
    tr.addEventListener("pointerdown", onDown);
    st.addEventListener("click", onClick);
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick, { passive: true });
    kick();
    return () => {
      tr.removeEventListener("scroll", kick);
      tr.removeEventListener("pointerdown", onDown);
      st.removeEventListener("click", onClick);
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
      cancelAnimationFrame(raf);
      clearTimeout(runTimer);
    };
  }, [lang]);

  const stops = [t({ ja: "はじめに", en: "Start" }), ...chapters.map((c) => t(c.stop)), t(storyEnd.stop)];

  return (
    <section id="story" ref={root} data-wipe className="panel story-sec" style={{ background: "#0B1240", color: "#FFFFFF" }}>
      <div data-pin className="pin">
        <div ref={track} className="track" tabIndex={0} role="region" aria-label={t(ui.story.region)}>
          <article className="ch" style={{ width: 620, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "56px 48px 130px", borderLeft: 0 }}>
            <div>
              <h2 className="h2" style={{ fontSize: "clamp(64px, 8vw, 120px)", lineHeight: 1, marginBottom: 24 }}>
                {t(storyIntro.title)}
              </h2>
              <p style={{ margin: 0, fontSize: 19, lineHeight: 1.8 }}>{t(storyIntro.lead)}</p>
            </div>
            <p style={{ margin: 0, display: "flex", alignItems: "center", gap: 14, fontSize: 16, color: "#D9F85A" }}>
              <svg aria-hidden="true" viewBox="0 0 48 24" width="48" height="24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 12h42M34 3l10 9-10 9" />
              </svg>
              {t(storyIntro.hint)}
            </p>
          </article>

          {chapters.map((c, i) => (
            <article key={i} className="ch" style={{ width: widthFor(t(c.body).length), gridTemplateColumns: "minmax(0,1fr) minmax(220px, 34%)" }}>
              <div className="ch-txt">
                <p className="ch-age">
                  <b>{t(c.age)}</b>
                  <span>{t(c.place)}</span>
                </p>
                <h3>{t(c.title)}</h3>
                <p className="ch-body">{t(c.body)}</p>
                {c.stats && (
                  <div className="stats">
                    {c.stats.map((s, k) => (
                      <div key={k}>
                        <b>{t(s.value)}</b>
                        <span>{t(s.label)}</span>
                      </div>
                    ))}
                  </div>
                )}
                {c.lesson && (
                  <div className="lesson">
                    <span>{t(ui.story.lesson)}</span>
                    {t(c.lesson)}
                  </div>
                )}
              </div>
              <div className="bigword-box" aria-hidden="true">
                <div data-par className="bigword" style={{ fontSize: wordSize(c.word) }}>
                  {c.word}
                </div>
              </div>
            </article>
          ))}

          <article className="ch" style={{ width: 760, display: "flex", flexDirection: "column", justifyContent: "center", gap: 28, padding: "56px 48px 130px" }}>
            <p style={{ margin: 0, fontWeight: 900, fontSize: 76, lineHeight: 1, letterSpacing: "-0.06em", color: "#D9F85A" }}>{storyEnd.year}</p>
            <h3 style={{ margin: 0, fontWeight: 900, fontSize: "clamp(34px, 3.6vw, 52px)", lineHeight: 1.3, whiteSpace: "pre-line" }}>{t(storyEnd.title)}</h3>
            <a
              href="#career"
              onClick={(e) => {
                e.preventDefault();
                jumpTo("career");
              }}
              style={{ alignSelf: "flex-start", background: "#D9F85A", color: "#0B1240", borderRadius: 64, padding: "0 32px", fontWeight: 900, fontSize: 18, lineHeight: "60px", textDecoration: "none" }}
            >
              {t(ui.story.back)}
            </a>
          </article>
        </div>

        <div className="sbar">
          <button type="button" className="round-btn" data-step="-1" aria-label={t(ui.story.prev)}>
            <Arrow dir="left" />
          </button>
          <div data-line className="tl">
            <div className="tl-line" aria-hidden="true" />
            <div data-fill className="tl-fill" aria-hidden="true" />
            <div className="tl-stops">
              {stops.map((s, i) => (
                <button key={i} type="button" data-stop={i} className="tl-stop">
                  <i />
                  {s}
                </button>
              ))}
            </div>
            <svg data-runner className="runner" aria-hidden="true" viewBox="0 0 100 116">
              <ELegs running />
            </svg>
          </div>
          <button type="button" className="round-btn" data-step="1" aria-label={t(ui.story.next)}>
            <Arrow dir="right" />
          </button>
        </div>
        <div data-more className="nudge" aria-hidden="true">
          <svg viewBox="0 0 48 24" width="44" height="22" fill="none" stroke="#D9F85A" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 12h42M34 3l10 9-10 9" />
          </svg>
        </div>
      </div>
    </section>
  );
}
