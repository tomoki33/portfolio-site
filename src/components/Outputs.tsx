"use client";

import { useEffect, useRef, useState } from "react";
import type { Art, Output } from "@/lib/outputs";
import { fill, ui } from "@/lib/i18n";
import { useLang } from "./lang";
import { prefersReducedMotion } from "./motion";

const PAGE = 7;
const SIZES = [7, 5, 4, 4, 4, 5, 7];
const COLORS: [string, string][] = [
  ["#2A4BFF", "#FFFFFF"],
  ["#D9F85A", "#0B1240"],
  ["#FFFFFF", "#0B1240"],
  ["#0B1240", "#FFFFFF"],
  ["#8CA0FF", "#0B1240"],
  ["#D9F85A", "#0B1240"],
  ["#2A4BFF", "#FFFFFF"],
  ["#0B1240", "#FFFFFF"],
  ["#FFFFFF", "#0B1240"],
];
const ART_BG: Record<Art, string> = { think: "#0B1240", infra: "#2A4BFF", dev: "#D9F85A", llm: "#8CA0FF", web: "#C2CDFF", talk: "#2A4BFF", corp: "#8CA0FF" };
const SWAP: Record<string, string> = { "#2A4BFF": "#0B1240", "#0B1240": "#2A4BFF", "#D9F85A": "#8CA0FF", "#8CA0FF": "#2A4BFF" };

function ArtSvg({ art }: { art: Art }) {
  switch (art) {
    case "think":
      return (
        <g>
          <rect className="o-f1" x="24" y="222" width="252" height="54" rx="12" fill="#FFFFFF" />
          <rect className="o-f2" x="24" y="156" width="180" height="54" rx="12" fill="#D9F85A" />
          <rect className="o-f3" x="84" y="90" width="192" height="54" rx="12" fill="#8CA0FF" />
        </g>
      );
    case "infra":
      return (
        <g>
          <rect x="222" y="60" width="78" height="180" fill="#FFFFFF" />
          <circle cx="252" cy="136" r="13" fill="#0B1240" />
          <path d="M245 140h14l5 34h-24z" fill="#0B1240" />
          <g className="o-key" fill="#D9F85A">
            <path fillRule="evenodd" d="M54 98a44 44 0 1 1 0 88 44 44 0 0 1 0-88zm-10 28a16 16 0 1 0 0 32 16 16 0 0 0 0-32z" />
            <path d="M88 132h46v18h-8v18h-14v-18h-24z" />
          </g>
        </g>
      );
    case "dev":
      return (
        <g>
          <circle cx="150" cy="150" r="90" fill="none" stroke="#0B1240" strokeWidth="14" />
          <circle cx="150" cy="60" r="28" fill="#FFFFFF" stroke="#0B1240" strokeWidth="10" />
          <circle cx="228" cy="195" r="28" fill="#FFFFFF" stroke="#0B1240" strokeWidth="10" />
          <circle cx="72" cy="195" r="28" fill="#FFFFFF" stroke="#0B1240" strokeWidth="10" />
          <g className="o-turn">
            <circle cx="228" cy="105" r="20" fill="#2A4BFF" />
          </g>
        </g>
      );
    case "llm":
      return (
        <g>
          <g fill="#FFFFFF">
            {[32, 92, 152, 212].flatMap((y) =>
              [36, 156].map((x) => <rect key={`${x}-${y}`} x={x} y={y} width="104" height="54" rx="8" fill={x === 156 && y === 152 ? "#D9F85A" : undefined} />),
            )}
          </g>
          <g className="o-seek">
            <circle cx="58" cy="59" r="36" fill="none" stroke="#0B1240" strokeWidth="12" />
            <path d="M84 85l24 24" stroke="#0B1240" strokeWidth="16" strokeLinecap="round" />
          </g>
        </g>
      );
    case "web":
      return (
        <g>
          <rect x="90" y="30" width="120" height="240" rx="22" fill="#0B1240" />
          <rect x="102" y="46" width="96" height="208" rx="10" fill="#FFFFFF" />
          <rect x="114" y="62" width="72" height="72" rx="8" fill="#2A4BFF" />
          <rect x="114" y="146" width="72" height="14" rx="7" fill="#8CA0FF" />
          <rect x="114" y="170" width="48" height="14" rx="7" fill="#8CA0FF" />
        </g>
      );
    case "talk":
      return (
        <g>
          <rect x="30" y="50" width="240" height="150" rx="10" fill="#FFFFFF" />
          <g className="o-page">
            <rect x="54" y="76" width="130" height="24" rx="8" fill="#2A4BFF" />
            <rect x="54" y="114" width="180" height="14" rx="7" fill="#8CA0FF" />
            <rect x="54" y="140" width="150" height="14" rx="7" fill="#8CA0FF" />
            <circle cx="390" cy="125" r="50" fill="#D9F85A" />
            <path d="M570 170v-40h36v40zM618 170v-70h36v70zM666 170V84h36v86z" fill="#2A4BFF" />
          </g>
          <path d="M0 50h30v150H0zM270 50h30v150h-30z" fill="#D9F85A" />
          <path d="M146 200h8v60h-8z" fill="#0B1240" />
          <rect x="100" y="252" width="100" height="14" rx="7" fill="#0B1240" />
        </g>
      );
    case "corp":
      return (
        <g className="o-scroll">
          <rect x="50" y="36" width="200" height="400" rx="12" fill="#FFFFFF" />
          <rect x="74" y="62" width="152" height="80" rx="8" fill="#2A4BFF" />
          <g fill="#8CA0FF">
            {[162, 190, 218, 262, 290, 318].map((y, i) => (
              <rect key={y} x="74" y={y} width={[152, 120, 140, 152, 100, 152][i]} height="14" rx="7" />
            ))}
          </g>
        </g>
      );
  }
}

export default function Outputs({ items }: { items: Output[] }) {
  const { t } = useLang();
  const [shown, setShown] = useState(PAGE);
  const wall = useRef<HTMLDivElement>(null);

  // Cards bounce up into place as they scroll into view (new ones after "more", too).
  useEffect(() => {
    const el = wall.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (es) =>
        es
          .filter((e) => e.isIntersecting)
          .forEach((e, i) => {
            io.unobserve(e.target);
            if (!prefersReducedMotion())
              e.target.animate([{ transform: `translateY(120px) rotate(${i % 2 ? 7 : -7}deg) scale(.9)` }, { transform: "none" }], {
                duration: 750,
                delay: i * 70,
                fill: "backwards",
                easing: "cubic-bezier(.2,1.35,.4,1)",
              });
          }),
      { threshold: 0.1 },
    );
    el.querySelectorAll("a:not([data-seen])").forEach((a) => {
      a.setAttribute("data-seen", "");
      io.observe(a);
    });
    return () => io.disconnect();
  }, [shown]);

  const rest = Math.max(0, items.length - shown);

  return (
    <section id="output" data-wipe className="panel panel-pad" style={{ background: "#DFE5FF", color: "#0B1240", paddingBottom: 128 }}>
      <div className="section-head" style={{ marginBottom: 36 }}>
        <h2 data-rise className="h2" style={{ color: "#2A4BFF", fontSize: "clamp(46px, 8vw, 116px)" }}>
          {t(ui.output.title)}
        </h2>
        <p className="out-count">{items.length}</p>
      </div>
      <div ref={wall} className="wall">
        {items.slice(0, shown).map((x, i) => {
          const w = SIZES[i % SIZES.length];
          const [bg, fg] = COLORS[i % COLORS.length];
          const abg = ART_BG[x.art] === bg ? (SWAP[bg] ?? "#C2CDFF") : ART_BG[x.art];
          return (
            <a key={x.url} className={`card w${w}`} href={x.url} target="_blank" rel="noopener noreferrer" style={{ background: bg, color: fg, minHeight: w === 4 ? 330 : 420 }}>
              <span className="card-top">
                <span>
                  {t(x.kind)}
                  <br />
                  {x.date}
                </span>
                <svg aria-hidden="true" viewBox="0 0 300 300" className="card-art" style={{ width: w === 7 ? "min(230px, 50%)" : w === 5 ? "min(190px, 50%)" : "min(120px, 45%)", background: abg }}>
                  <ArtSvg art={x.art} />
                </svg>
              </span>
              <span className="card-title" style={{ fontSize: w === 7 ? "clamp(26px, 3.1vw, 44px)" : w === 5 ? "clamp(24px, 2.2vw, 32px)" : 22 }}>
                {x.title}
              </span>
            </a>
          );
        })}
      </div>
      {rest > 0 && (
        <button type="button" className="more" onClick={() => setShown((n) => n + PAGE)}>
          {fill(t(ui.output.more), { n: rest })}
        </button>
      )}
    </section>
  );
}
