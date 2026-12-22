"use client";

import { links, profile } from "@/content/profile";
import { LinkIcon } from "./Icons";
import { useLang } from "./lang";

const YEAR = new Date().getFullYear();

export default function Links() {
  const { t } = useLang();
  return (
    <section id="links" aria-label="Links" data-wipe className="panel" style={{ background: "#D9F85A", color: "#0B1240", padding: "88px var(--pad) 40px" }}>
      <div className="big-links">
        {links.map((l) => (
          <a key={l.key} className="big-link" href={l.url} target="_blank" rel="noopener noreferrer">
            <span>
              <LinkIcon k={l.key} />
            </span>
            {l.label}
          </a>
        ))}
      </div>
      <p className="links-foot">© {YEAR} {t(profile.name)}</p>
    </section>
  );
}
