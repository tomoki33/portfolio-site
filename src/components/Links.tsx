"use client";

import { links, profile } from "@/content/profile";
import { ui } from "@/lib/i18n";
import { LinkIcon, PdfIcon } from "./Icons";
import { useLang } from "./lang";

const YEAR = new Date().getFullYear();

export default function Links() {
  const { t, lang } = useLang();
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
        <a className="big-link" href={`/api/resume?lang=${lang}`} target="_blank" rel="noopener">
          <span>
            <PdfIcon />
          </span>
          {t(ui.links.resume)}
        </a>
      </div>
      <p style={{ margin: "56px 0 0", fontSize: 14 }}>© {YEAR} {t(profile.name)}</p>
    </section>
  );
}
