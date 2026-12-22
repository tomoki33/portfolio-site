import { FaGithub, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { SiZenn } from "react-icons/si";
import type { LinkKey } from "@/content/profile";

export function LinkIcon({ k }: { k: LinkKey }) {
  const props = { "aria-hidden": true, focusable: false } as const;
  if (k === "x") return <FaXTwitter {...props} />;
  if (k === "linkedin") return <FaLinkedinIn {...props} />;
  if (k === "github") return <FaGithub {...props} />;
  return <SiZenn {...props} />;
}

export function PdfIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z" />
      <path d="M14 3v5h5M9 13h6M9 17h6" />
    </svg>
  );
}

export function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d={dir === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
    </svg>
  );
}

/** The little "e" with legs that runs around the page. */
export function ELegs({ fill = "#D9F85A", legs = "#FFFFFF", running = false }: { fill?: string; legs?: string; running?: boolean }) {
  return (
    <>
      <path className={running ? "leg" : undefined} d="M40 82l-10 30" stroke={legs} strokeWidth="9" strokeLinecap="round" />
      <path className={running ? "leg leg2" : undefined} d="M60 82l10 30" stroke={legs} strokeWidth="9" strokeLinecap="round" />
      <text x="50" y="86" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="104" fill={fill} stroke="#0B1240" strokeWidth="5" paintOrder="stroke">
        e
      </text>
    </>
  );
}
