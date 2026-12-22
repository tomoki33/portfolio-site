"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { home, japanIntro, japanLived, japanTiles, japanTrips, japanVisited, lived, visits, worldTiles, type Tile } from "@/content/travel";
import { ui } from "@/lib/i18n";
import { ELegs } from "./Icons";
import { useLang } from "./lang";
import { prefersReducedMotion } from "./motion";

const VISIT = new Map(visits.map((v) => [v.code, v]));
const COUNT = visits.filter((v) => !v.partOf).length;
const W_COLS = Math.max(...worldTiles.map((t) => t.c + (t.w ?? 1)));
const J_COLS = Math.max(...japanTiles.map((t) => t.c + (t.w ?? 1)));

function place(t: Tile) {
  const w = t.w ?? 1;
  const h = t.h ?? 1;
  return { gridColumn: `${t.c + 1} / span ${w}`, gridRow: `${t.r + 1} / span ${h}`, aspectRatio: w === 1 && h === 1 ? "1 / 1" : "auto" };
}

/** Moves the map's "e" onto a tile; with `arc`, it flips along a curve and leaves a dotted trail. */
function useFlyer(mapRef: React.RefObject<HTMLDivElement | null>) {
  const pos = useRef<{ x: number; y: number } | null>(null);
  return useCallback(
    (code: string, arc: boolean, onLand?: () => void) => {
      const map = mapRef.current;
      const tile = map?.querySelector<HTMLElement>(`[data-code="${code}"]`);
      const me = map?.querySelector<SVGElement>("[data-me]");
      if (!map || !tile || !me) return;
      const x = tile.offsetLeft + tile.offsetWidth / 2;
      const y = tile.offsetTop + tile.offsetHeight / 2;
      const from = pos.current;
      pos.current = { x, y };
      me.style.left = `${x}px`;
      me.style.top = `${y}px`;
      const box = map.parentElement!;
      if (box.scrollWidth > box.clientWidth + 2) box.scrollTo({ left: x - box.clientWidth / 2, behavior: arc && !prefersReducedMotion() ? "smooth" : "auto" });
      if (!arc || !from || prefersReducedMotion() || (from.x === x && from.y === y)) return onLand?.();

      const d = Math.hypot(x - from.x, y - from.y);
      const cx = (from.x + x) / 2;
      const cy = Math.min(from.y, y) - Math.min(170, 40 + d * 0.4);
      const dur = Math.min(1500, 650 + d * 1.1);
      const dir = x < from.x ? -1 : 1;
      const frames: Keyframe[] = [];
      for (let i = 0; i <= 14; i++) {
        const u = i / 14;
        const px = (1 - u) ** 2 * from.x + 2 * (1 - u) * u * cx + u * u * x;
        const py = (1 - u) ** 2 * from.y + 2 * (1 - u) * u * cy + u * u * y;
        frames.push({ transform: `translate(${(px - x).toFixed(1)}px,${(py - y).toFixed(1)}px) translate(-50%, -82%) rotate(${dir * u * 360}deg) scale(${(1 + 0.6 * Math.sin(Math.PI * u)).toFixed(2)})` });
      }
      me.animate(frames, { duration: dur, easing: "cubic-bezier(.45,0,.35,1)" });
      const path = `M${from.x} ${from.y} Q${cx} ${cy} ${x} ${y}`;
      const tp = map.querySelector<SVGPathElement>("[data-tp]");
      const tm = map.querySelector<SVGPathElement>("[data-tm]");
      if (tp && tm) {
        tp.setAttribute("d", path);
        tm.setAttribute("d", path);
        const len = tm.getTotalLength();
        tm.style.strokeDasharray = String(len);
        tm.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: dur, easing: "cubic-bezier(.45,0,.35,1)", fill: "both" });
      }
      setTimeout(() => {
        map.querySelectorAll<HTMLElement>("[data-code]").forEach((b) => {
          const k = Math.hypot(Number(b.dataset.c) - Number(tile.dataset.c), Number(b.dataset.r) - Number(tile.dataset.r));
          if (k < 4) b.animate([{ transform: "none" }, { transform: "translateY(-10px) scale(1.1)" }, { transform: "none" }], { duration: 420, delay: k * 60, easing: "ease-in-out" });
        });
        onLand?.();
      }, dur - 120);
    },
    [mapRef],
  );
}

function World() {
  const { t } = useLang();
  const [sel, setSel] = useState("");
  const mapRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const fly = useFlyer(mapRef);

  useEffect(() => {
    const put = () => fly(home, false);
    const id = setTimeout(put, 100);
    window.addEventListener("resize", put);
    return () => {
      clearTimeout(id);
      window.removeEventListener("resize", put);
    };
  }, [fly]);

  const pick = (code: string) => {
    setSel(code);
    fly(code, true, () => {
      if (!prefersReducedMotion())
        cardRef.current?.animate([{ transform: "translateY(24px)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 420, easing: "cubic-bezier(.2,1.2,.4,1)" });
    });
  };

  const v = VISIT.get(sel);
  const tile = worldTiles.find((x) => x.code === sel);

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "32px 48px", alignItems: "flex-start" }}>
      <div style={{ flex: "999 1 640px", minWidth: 0 }}>
        <p className="big-count" aria-live="polite">
          {COUNT}
          <span>{t(ui.travel.places)}</span>
        </p>
        <div className="key">
          <span>
            <i style={{ background: "#2A4BFF" }} />
            {t(ui.travel.went)}
          </span>
          <span>
            <i style={{ background: "#D9F85A", boxShadow: "inset 0 0 0 2px #0B1240" }} />
            {t(ui.travel.lived)}
          </span>
          <span>
            <i style={{ background: "#FFFFFF" }} />
            {t(ui.travel.notYet)}
          </span>
        </div>
        <div className="map-scroll" style={{ padding: "56px 4px 16px" }}>
          <div ref={mapRef} className="map" role="group" aria-label={t(ui.travel.map)} style={{ gridTemplateColumns: `repeat(${W_COLS}, minmax(0, 1fr))`, gap: 4, minWidth: 760 }}>
            {worldTiles.map((x) => {
              const isLived = lived.includes(x.code);
              const went = VISIT.has(x.code);
              const isHome = x.code === home;
              return (
                <button
                  key={x.code}
                  type="button"
                  className="mt"
                  data-code={x.code}
                  data-c={x.c}
                  data-r={x.r}
                  aria-label={t(x.name)}
                  aria-pressed={sel === x.code}
                  onClick={() => pick(x.code)}
                  style={{
                    ...place(x),
                    borderRadius: 8,
                    fontSize: 12,
                    background: isLived ? "#D9F85A" : went ? "#2A4BFF" : isHome ? "#0B1240" : "#FFFFFF",
                    color: (went && !isLived) || isHome ? "#FFFFFF" : "#0B1240",
                    boxShadow: sel === x.code ? "0 0 0 3px #0B1240" : isLived ? "inset 0 0 0 2px #0B1240" : "none",
                  }}
                >
                  {x.code}
                </button>
              );
            })}
            <svg aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", overflow: "visible", zIndex: 2 }}>
              <defs>
                <mask id="trail" maskUnits="userSpaceOnUse" x="-500" y="-500" width="3000" height="3000">
                  <path data-tm d="" fill="none" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" />
                </mask>
              </defs>
              <path data-tp d="" fill="none" stroke="#0B1240" strokeWidth="4" strokeLinecap="round" strokeDasharray="1 10" mask="url(#trail)" />
            </svg>
            <svg data-me className="me" aria-hidden="true" viewBox="0 0 100 100">
              <ELegs legs="#0B1240" />
            </svg>
          </div>
        </div>
      </div>
      <div className="wcard">
        <div ref={cardRef} className="wcard-in" aria-live="polite">
          {!sel && (
            <>
              <h4 style={{ fontSize: 30, lineHeight: 1.35 }}>{t(ui.travel.introTitle)}</h4>
              <p style={{ margin: 0, fontSize: 17 }}>{t(ui.travel.introBody)}</p>
            </>
          )}
          {sel && !v && (
            <>
              <h4>{tile ? t(tile.name) : sel}</h4>
              <p style={{ margin: 0, fontSize: 17 }}>{t(ui.travel.notVisited)}</p>
            </>
          )}
          {v && (
            <>
              <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
                <span className="code">{v.code}</span>
                <h4>{t(v.name)}</h4>
                {v.tag && <span className="pill-tag">{t(v.tag)}</span>}
              </div>
              {t(v.when) && <p style={{ margin: 0, fontSize: 15 }}>{t(v.when)}</p>}
              {v.photo && (
                <Image src={v.photo} alt={t(v.photoAlt)} width={1400} height={1050} sizes="(max-width: 860px) 90vw, 420px" style={{ width: "100%", height: "auto", aspectRatio: "4 / 3", objectFit: "cover", borderRadius: 16 }} />
              )}
              {t(v.body) && <p style={{ margin: 0, fontWeight: 500, fontSize: 17, lineHeight: 1.8 }}>{t(v.body)}</p>}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function TripArt({ art }: { art: (typeof japanTrips)[number]["art"] }) {
  if (art === "okinawa")
    return (
      <>
        <rect width="300" height="220" fill="#8CA0FF" />
        <circle className="bob" cx="216" cy="66" r="34" fill="#D9F85A" />
        <g className="sw">
          <path d="M0 130q30-26 60 0t60 0 60 0 60 0 60 0 60 0 60 0V220H0z" fill="#2A4BFF" />
        </g>
        <g className="sw" style={{ animationDuration: "2.2s" }}>
          <path d="M0 172q30-22 60 0t60 0 60 0 60 0 60 0 60 0 60 0V220H0z" fill="#FFFFFF" />
        </g>
      </>
    );
  if (art === "hokkaido")
    return (
      <>
        <rect width="300" height="220" fill="#2A4BFF" />
        <circle className="bob" cx="70" cy="56" r="22" fill="#FFFFFF" />
        <path d="M-20 220L110 60l130 160z" fill="#0B1240" />
        <path d="M110 60l-34 42 20-6 14 16 16-16 20 6z" fill="#FFFFFF" />
        <path d="M120 220L220 96l110 124z" fill="#8CA0FF" />
        <path d="M220 96l-26 32 16-4 12 12 12-12 14 4z" fill="#FFFFFF" />
      </>
    );
  if (art === "kyoto")
    return (
      <>
        <rect width="300" height="220" fill="#FFFFFF" />
        <circle cx="150" cy="100" r="66" fill="#D9F85A" />
        <g fill="#0B1240">
          <path d="M48 56q102 22 204 0l8 22q-110 20-220 0z" />
          <rect x="74" y="100" width="152" height="14" />
          <path d="M88 74h20l-6 146H82zM192 74h20l6 146h-20z" />
        </g>
      </>
    );
  return (
    <>
      <rect width="300" height="220" fill="#8CA0FF" />
      <circle className="bob" cx="232" cy="58" r="26" fill="#D9F85A" />
      <path d="M20 220L126 70h48l106 150z" fill="#2A4BFF" />
      <path d="M126 70h48l26 38-18-8-14 14-14-12-14 12-14-14-18 8z" fill="#FFFFFF" />
      <g className="sw" style={{ animationDuration: "4s" }}>
        <path d="M0 196q30-14 60 0t60 0 60 0 60 0 60 0 60 0 60 0V220H0z" fill="#0B1240" />
      </g>
    </>
  );
}
const TRIP_LOOK = { okinawa: ["#2A4BFF", "#FFFFFF"], hokkaido: ["#DFE5FF", "#0B1240"], kyoto: ["#D9F85A", "#0B1240"], shizuoka: ["#0B1240", "#FFFFFF"] } as const;

function Japan() {
  const { t } = useLang();
  const mapRef = useRef<HTMLDivElement>(null);
  const fly = useFlyer(mapRef);

  useEffect(() => {
    const put = () => fly("千葉", false);
    const id = setTimeout(put, 100);
    window.addEventListener("resize", put);
    return () => {
      clearTimeout(id);
      window.removeEventListener("resize", put);
    };
  }, [fly]);

  return (
    <>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "32px 64px", alignItems: "flex-start" }}>
        <div style={{ flex: "1 1 300px", maxWidth: 420 }}>
          <p className="big-count" aria-live="polite">
            {japanVisited.length}
            <span>{t(ui.travel.prefs)}</span>
          </p>
          <div className="key" style={{ margin: "8px 0 20px" }}>
            <span>
              <i style={{ background: "#2A4BFF" }} />
              {t(ui.travel.went)}
            </span>
            <span>
              <i style={{ background: "#D9F85A", boxShadow: "inset 0 0 0 2px #0B1240" }} />
              {t(ui.travel.lived)}
            </span>
          </div>
          <p style={{ margin: "0 0 12px", fontSize: 17 }}>{t(japanIntro)}</p>
          <p style={{ margin: 0, fontSize: 15 }}>{t(ui.travel.jpHint)}</p>
        </div>
        <div className="map-scroll" style={{ flex: "1 1 620px", minWidth: 0, padding: "40px 4px 16px" }}>
          <div ref={mapRef} className="map" role="group" aria-label={t(ui.travel.map)} style={{ gridTemplateColumns: `repeat(${J_COLS}, minmax(0, 1fr))`, gap: 5, minWidth: 620 }}>
            {japanTiles.map((x) => {
              const isLived = japanLived.includes(x.code);
              const went = japanVisited.includes(x.code);
              return (
                <button
                  key={x.code}
                  type="button"
                  className="mt"
                  data-code={x.code}
                  data-c={x.c}
                  data-r={x.r}
                  onClick={() => fly(x.code, true)}
                  style={{ ...place(x), borderRadius: 10, fontSize: 13, background: isLived ? "#D9F85A" : went ? "#2A4BFF" : "#FFFFFF", color: went && !isLived ? "#FFFFFF" : "#0B1240" }}
                >
                  {t(x.name)}
                </button>
              );
            })}
            <svg aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", overflow: "visible", zIndex: 2 }}>
              <defs>
                <mask id="trail-jp" maskUnits="userSpaceOnUse" x="-500" y="-500" width="3000" height="3000">
                  <path data-tm d="" fill="none" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" />
                </mask>
              </defs>
              <path data-tp d="" fill="none" stroke="#0B1240" strokeWidth="4" strokeLinecap="round" strokeDasharray="1 10" mask="url(#trail-jp)" />
            </svg>
            <svg data-me className="me" aria-hidden="true" viewBox="0 0 100 100">
              <ELegs legs="#0B1240" />
            </svg>
          </div>
        </div>
      </div>
      <div className="trips">
        {japanTrips.map((x) => (
          <figure key={x.art} className="trip" data-pop style={{ background: TRIP_LOOK[x.art][0], color: TRIP_LOOK[x.art][1] }}>
            <svg aria-hidden="true" viewBox="0 0 300 220" preserveAspectRatio="xMidYMid slice">
              <TripArt art={x.art} />
            </svg>
            <figcaption>
              {t(x.name)}
              {t(x.note) && <span>{t(x.note)}</span>}
            </figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}

export default function Travel() {
  const { t } = useLang();
  const [tab, setTab] = useState<"world" | "japan">("world");
  return (
    <div style={{ marginTop: 72 }}>
      <div aria-hidden="true" style={{ height: 190, position: "relative", overflow: "hidden", marginBottom: 8 }}>
        <svg className="fly" viewBox="0 0 300 160" style={{ position: "absolute", left: 0, top: 10, width: 270 }}>
          <path d="M30 74l-18-40h22l30 34z" fill="#0B1240" />
          <path d="M40 70h190q44 2 56 26-14 22-56 22H76q-34-4-36-48z" fill="#FFFFFF" />
          <path d="M128 100l-40 54h28l62-54z" fill="#2A4BFF" />
          <text x="204" y="82" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="84" fill="#2A4BFF">
            e
          </text>
          <path d="M228 62l24-18" stroke="#0B1240" strokeWidth="8" strokeLinecap="round" />
        </svg>
      </div>
      <div className="travel-head">
        <h3>{t(ui.travel.title)}</h3>
        <div role="group" aria-label={t(ui.travel.map)} style={{ display: "flex", gap: 8 }}>
          {(["world", "japan"] as const).map((k) => (
            <button key={k} type="button" className="tab" aria-pressed={tab === k} onClick={() => setTab(k)}>
              {t(ui.travel[k])}
            </button>
          ))}
        </div>
      </div>
      {tab === "world" ? <World /> : <Japan />}
    </div>
  );
}
