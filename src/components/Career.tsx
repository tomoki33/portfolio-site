"use client";

import { useEffect, useRef, useState } from "react";
import { career } from "@/content/career";
import { ui } from "@/lib/i18n";
import { useLang } from "./lang";
import { onFirstView, prefersReducedMotion } from "./motion";

const START_YEAR = 2020;
const NOW = new Date();
const END_YEAR = Math.max(NOW.getFullYear(), ...career.map((j) => Number((j.to ?? j.from).slice(0, 4))));
const YEARS = Array.from({ length: END_YEAR - START_YEAR + 1 }, (_, i) => START_YEAR + i);
const SPAN = YEARS.length * 12;
const NOW_MONTH = (NOW.getFullYear() - START_YEAR) * 12 + NOW.getMonth() + 1;

function month(ym: string) {
  const [y, m] = ym.split("-").map(Number);
  return (y - START_YEAR) * 12 + (m - 1);
}
const dot = (ym: string) => ym.replace("-", ".");

export default function Career() {
  const { t } = useLang();
  const [open, setOpen] = useState<Record<number, boolean>>(() => ({ 0: true, [career.findIndex((j) => j.org === "AIFUL")]: true }));
  const [current, setCurrent] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const ganttRef = useRef<HTMLDivElement>(null);

  // Which job is at the top of the screen drives the big year on the left.
  useEffect(() => {
    const onScroll = () => {
      const jobs = listRef.current?.querySelectorAll("[data-job]");
      if (!jobs) return;
      let cur = 0;
      jobs.forEach((j, i) => {
        if (j.getBoundingClientRect().top < 300) cur = i;
      });
      setCurrent(cur);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Bars grow from the left the first time the chart is seen. On a phone, start the chart at today.
  useEffect(() => {
    const box = ganttRef.current;
    if (!box) return;
    box.parentElement?.scrollTo({ left: 9999 });
    return onFirstView([...box.querySelectorAll("[data-bar]")], (el, i) => {
      if (!prefersReducedMotion())
        el.animate([{ transform: "scaleX(0)" }, { transform: "none" }], { duration: 900, delay: i * 60, easing: "cubic-bezier(.2,1.2,.3,1)", fill: "backwards" });
    });
  }, []);

  const jump = (i: number) => {
    setOpen((o) => ({ ...o, [i]: true }));
    setTimeout(() => {
      const el = listRef.current?.querySelectorAll("[data-job]")[i];
      if (el) window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top - 84, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    }, 60);
  };

  const startYear = Number(career[current].from.slice(0, 4));

  return (
    <section id="career" data-wipe className="panel panel-pad" style={{ background: "#FFFFFF", color: "#0B1240", paddingBottom: 128 }}>
      <div className="section-head">
        <h2 data-rise className="h2" style={{ color: "#2A4BFF" }}>
          {t(ui.career.title)}
        </h2>
        <p className="lead">{t(ui.career.lead)}</p>
      </div>

      <div className="gantt-box">
        <div ref={ganttRef} className="gantt">
          <div className="gantt-years">
            {YEARS.map((y) => (
              <span key={y}>{y}</span>
            ))}
          </div>
          {career.map((j, i) => {
            const a = month(j.from);
            const b = j.to ? month(j.to) + 1 : NOW_MONTH;
            const n = Math.max(2, b - a);
            const late = a > SPAN / 2;
            const bg = j.to === null ? "#D9F85A" : j.employment === "ft" ? "#FFFFFF" : "#6E86FF";
            return (
              <button
                key={j.org}
                type="button"
                className="gantt-row"
                onClick={() => jump(i)}
                style={{ flexDirection: late ? "row-reverse" : "row", ...(late ? { paddingRight: `${((SPAN - a - n) / SPAN) * 100}%` } : { paddingLeft: `${(a / SPAN) * 100}%` }) }}
              >
                <span data-bar className="gantt-bar" style={{ width: `${(n / SPAN) * 100}%`, background: bg, transformOrigin: late ? "right center" : "left center" }} />
                <span>{j.org}</span>
              </button>
            );
          })}
          <div className="legend">
            <span>
              <i style={{ background: "#D9F85A" }} />
              {t(ui.career.now)}
            </span>
            <span>
              <i style={{ background: "#FFFFFF" }} />
              {t(ui.career.fullTime)}
            </span>
            <span>
              <i style={{ background: "#6E86FF" }} />
              {t(ui.career.contract)}
            </span>
          </div>
        </div>
      </div>

      <div className="jobs">
        <div className="reel-wrap" aria-hidden="true">
          <div className="reel">
            <span>{String(START_YEAR).slice(0, 3)}</span>
            <span className="reel-digits" style={{ transform: `translateY(-${YEARS.indexOf(startYear)}em)` }}>
              {YEARS.map((y) => (
                <span key={y}>{String(y).slice(3)}</span>
              ))}
            </span>
          </div>
        </div>
        <div ref={listRef} style={{ flex: "1 1 480px", minWidth: 0 }}>
          {career.map((j, i) => (
            <article key={j.org} data-job className="job">
              <p className="job-when">
                {dot(j.from)} — {j.to ? dot(j.to) : t(ui.career.now)}　{j.to !== null ? t(j.employment === "ft" ? ui.career.fullTime : ui.career.contract) : ""}
              </p>
              <h3>{j.org}</h3>
              <p className="job-role">{t(j.role)}</p>
              <p className="job-about">{t(j.about)}</p>
              {open[i] && (
                <div>
                  <ul>
                    {j.did.map((d, k) => (
                      <li key={k}>{t(d)}</li>
                    ))}
                  </ul>
                  {j.stack.length > 0 && <p className="job-stack">{j.stack.join(", ")}</p>}
                </div>
              )}
              <button type="button" className="toggle" aria-expanded={!!open[i]} onClick={() => setOpen((o) => ({ ...o, [i]: !o[i] }))}>
                {t(open[i] ? ui.career.less : ui.career.more)}
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
