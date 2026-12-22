"use client";

import { useState } from "react";
import { hobbies, type HobbyKind } from "@/content/hobbies";
import { fill, ui } from "@/lib/i18n";
import { useLang } from "./lang";
import { prefersReducedMotion } from "./motion";
import Travel from "./Travel";

const E = ({ x, y, size, color }: { x: number; y: number; size: number; color: string }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="900" fontSize={size} fill={color}>
    e
  </text>
);

const LOOK: Record<HobbyKind, { cls: string; bg: string; fg: string; w: number }> = {
  surf: { cls: "h7", bg: "#2A4BFF", fg: "#FFFFFF", w: 640 },
  gym: { cls: "h5", bg: "#FFFFFF", fg: "#0B1240", w: 480 },
  coffee: { cls: "h5", bg: "#2A4BFF", fg: "#FFFFFF", w: 480 },
  golf: { cls: "h7", bg: "#0B1240", fg: "#FFFFFF", w: 640 },
};

function Drawing({ kind }: { kind: HobbyKind }) {
  if (kind === "surf")
    return (
      <>
        <rect width="640" height="360" fill="#8CA0FF" />
        <circle className="bob" cx="540" cy="84" r="46" fill="#FFFFFF" />
        <g className="w1">
          <path d="M0 210q40-40 80 0t80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0V360H0z" fill="#5E78FF" />
        </g>
        <g className="ride">
          <g data-flip className="flip">
            <path d="M-96 8q96 30 192-10q-10 34-96 34t-96-24z" fill="#FFFFFF" />
            <path d="M-18-22l-18 34M18-22l22 30M-28-62l-44-18M28-62l46-14" stroke="#0B1240" strokeWidth="11" strokeLinecap="round" />
            <E x={0} y={-24} size={124} color="#D9F85A" />
          </g>
        </g>
        <g className="w2">
          <path d="M0 284q40-46 80 0t80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0V360H0z" fill="#2A4BFF" />
        </g>
      </>
    );
  if (kind === "gym")
    return (
      <>
        <rect width="480" height="360" fill="#D9F85A" />
        <rect y="318" width="480" height="42" fill="#0B1240" />
        <path d="M214 268l-22 50M266 268l22 50" stroke="#0B1240" strokeWidth="13" strokeLinecap="round" />
        <g className="arms" stroke="#0B1240" strokeWidth="13" strokeLinecap="round">
          <path d="M196 216L162 92M284 216l34-124" />
        </g>
        <E x={240} y={274} size={150} color="#2A4BFF" />
        <g className="press" fill="#0B1240">
          <rect x="50" y="86" width="380" height="10" rx="5" />
          <rect x="72" y="44" width="26" height="94" rx="8" />
          <rect x="104" y="58" width="18" height="66" rx="6" />
          <rect x="382" y="44" width="26" height="94" rx="8" />
          <rect x="358" y="58" width="18" height="66" rx="6" />
        </g>
      </>
    );
  if (kind === "coffee")
    return (
      <>
        <rect width="480" height="360" fill="#0B1240" />
        <rect y="318" width="480" height="42" fill="#2A4BFF" />
        <path d="M112 268l-14 50M158 268l14 50M180 206l48-70" stroke="#FFFFFF" strokeWidth="12" strokeLinecap="round" />
        <E x={136} y={272} size={140} color="#D9F85A" />
        <g className="pour">
          <path d="M214 74h70v56h-70zM284 92l44-16 6 10-50 30z" fill="#FFFFFF" />
          <path d="M214 84h-22v36h22" fill="none" stroke="#FFFFFF" strokeWidth="10" />
        </g>
        <rect className="stream" x="342" y="92" width="6" height="60" rx="3" fill="#8CA0FF" />
        <path d="M290 146h110l-36 46h-38z" fill="#FFFFFF" />
        <circle className="dr" cx="345" cy="200" r="6" fill="#D9F85A" />
        <path d="M300 218h90v84a16 16 0 0 1-16 16h-58a16 16 0 0 1-16-16z" fill="#8CA0FF" />
        <rect className="fill" x="308" y="232" width="74" height="78" rx="8" fill="#D9F85A" />
        <path d="M390 238h12a20 20 0 0 1 0 44h-12" fill="none" stroke="#8CA0FF" strokeWidth="10" />
      </>
    );
  return (
    <>
      <rect width="640" height="360" fill="#FFFFFF" />
      <path d="M0 300q160-44 320-14t320-10V360H0z" fill="#8CA0FF" />
      <path d="M536 278V116l-66 28 66 26" fill="#2A4BFF" stroke="#0B1240" strokeWidth="7" strokeLinejoin="round" />
      <ellipse cx="536" cy="282" rx="32" ry="9" fill="#0B1240" />
      <path d="M100 246l-14 46M144 246l16 46" stroke="#0B1240" strokeWidth="12" strokeLinecap="round" />
      <E x={122} y={252} size={136} color="#2A4BFF" />
      <g className="swing">
        <path d="M146 198l44 86" stroke="#0B1240" strokeWidth="10" strokeLinecap="round" />
        <path d="M184 280h30l2 12h-30z" fill="#0B1240" />
      </g>
      <g className="ballx">
        <g className="bally">
          <circle cx="226" cy="282" r="12" fill="#D9F85A" stroke="#0B1240" strokeWidth="5" />
        </g>
      </g>
    </>
  );
}

export default function Hobbies() {
  const { t } = useLang();
  const [reps, setReps] = useState(0);

  const play = (kind: HobbyKind) => (e: React.MouseEvent<HTMLButtonElement>) => {
    if (kind === "gym") setReps((r) => r + 1);
    if (prefersReducedMotion()) return;
    const b = e.currentTarget;
    if (kind === "surf") {
      b.querySelector("[data-flip]")?.animate(
        [{ transform: "none" }, { transform: "translateY(-110px) rotate(-200deg)", offset: 0.5 }, { transform: "translateY(0) rotate(-360deg)" }],
        { duration: 900, easing: "cubic-bezier(.3,.6,.5,1)" },
      );
      return;
    }
    // Restart the drawing's loop from the top (the lift from mid-rep).
    b.getAnimations({ subtree: true }).forEach((a) => (a.currentTime = kind === "gym" ? 400 : 0));
  };

  return (
    <section id="hobby" data-wipe className="panel panel-pad" style={{ background: "#C2CDFF", color: "#0B1240" }}>
      <div style={{ marginBottom: 48 }}>
        <h2 data-rise className="h2" style={{ color: "#2A4BFF" }}>
          {t(ui.hobby.title)}
        </h2>
      </div>
      <div className="hob">
        {hobbies.map((h) => {
          const look = LOOK[h.kind];
          const tag = h.kind === "gym" ? (reps ? fill(t(ui.hobby.lifted), { n: reps }) : t(ui.hobby.pressToLift)) : t(h.tag);
          return (
            <article key={h.kind} data-pop className={`tile ${look.cls}`} style={{ background: look.bg, color: look.fg }}>
              <button type="button" className="tile-art" aria-label={fill(t(ui.hobby.play), { name: t(h.name) })} onClick={play(h.kind)}>
                <svg aria-hidden="true" viewBox={`0 0 ${look.w} 360`} preserveAspectRatio="xMidYMax slice">
                  <Drawing kind={h.kind} />
                </svg>
              </button>
              <div className="tile-foot">
                <div>
                  <h3>{t(h.name)}</h3>
                  {h.note && <p>{t(h.note)}</p>}
                </div>
                {tag && (
                  <span className="tag" aria-live={h.kind === "gym" ? "polite" : undefined}>
                    {tag}
                  </span>
                )}
              </div>
            </article>
          );
        })}
      </div>
      <Travel />
    </section>
  );
}
