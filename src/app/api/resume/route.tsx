import path from "node:path";
import { Document, Font, Page, StyleSheet, Text, View, renderToBuffer } from "@react-pdf/renderer";
import { career } from "@/content/career";
import { certifications, education, links, profile } from "@/content/profile";
import { techGroups } from "@/content/tech";
import { pick, type L, type Lang } from "@/lib/i18n";

// PDF generation needs Node's filesystem (to load the embedded font).
export const runtime = "nodejs";

Font.register({
  family: "M PLUS 1p",
  fonts: [
    { src: path.join(process.cwd(), "src/assets/fonts/MPLUS1p-Regular.ttf"), fontWeight: 400 },
    { src: path.join(process.cwd(), "src/assets/fonts/MPLUS1p-Bold.ttf"), fontWeight: 700 },
  ],
});
// react-pdf treats every script change in Japanese text as a hyphenation point.
// A no-op callback plus zero-width spaces gives it clean break points instead.
Font.registerHyphenationCallback((word) => [word]);
const ZWSP = String.fromCharCode(0x200b);
const zw = (text: string) => Array.from(text).join(ZWSP);

// The site's colours.
const BLUE = "#2A4BFF";
const NAVY = "#0B1240";
const LIME = "#D9F85A";
const MIST = "#DFE5FF";
const MUTED = "#4A5590";

const s = StyleSheet.create({
  page: { fontFamily: "M PLUS 1p", fontSize: 9.5, lineHeight: 1.7, color: NAVY, padding: "0 0 52" },
  band: { backgroundColor: BLUE, color: "#FFFFFF", padding: "30 44 24", marginBottom: 20, flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end" },
  logo: { fontSize: 44, fontWeight: 700, lineHeight: 1, letterSpacing: -2 },
  logoE: { color: LIME },
  kicker: { fontSize: 9, letterSpacing: 2, color: LIME, marginBottom: 4 },
  name: { fontSize: 22, fontWeight: 700, lineHeight: 1.3 },
  meta: { fontSize: 9, lineHeight: 1.5, marginTop: 4 },
  links: { flexDirection: "row", flexWrap: "wrap", fontSize: 8.5, marginTop: 6 },
  linkItem: { marginRight: 10 },
  body: { padding: "0 44" },
  section: { marginBottom: 16 },
  h: { flexDirection: "row", alignItems: "center", marginBottom: 8 },
  hBar: { width: 10, height: 10, borderRadius: 5, backgroundColor: LIME, borderWidth: 1.5, borderColor: NAVY, marginRight: 7 },
  hText: { fontSize: 13, fontWeight: 700, color: BLUE, lineHeight: 1.3 },
  text: { fontSize: 9.5, lineHeight: 1.8 },
  job: { marginBottom: 11, paddingLeft: 10, borderLeftWidth: 3, borderLeftColor: MIST },
  jobNow: { borderLeftColor: LIME },
  jobTop: { flexDirection: "row", alignItems: "baseline", marginBottom: 2 },
  org: { fontSize: 12, fontWeight: 700, lineHeight: 1.4 },
  emp: { fontSize: 8.5, color: MUTED, marginLeft: 6 },
  period: { fontSize: 9, color: MUTED, marginLeft: "auto" },
  title: { fontSize: 9.5, color: BLUE, fontWeight: 700, marginBottom: 4 },
  bullet: { flexDirection: "row", marginBottom: 1.5 },
  dot: { color: BLUE, marginRight: 5, fontSize: 9 },
  bulletText: { fontSize: 9, lineHeight: 1.6, flex: 1 },
  stack: { fontSize: 8.5, color: MUTED, marginTop: 4 },
  row: { flexDirection: "row", paddingVertical: 4, borderBottomWidth: 1, borderBottomColor: MIST },
  rowLabel: { width: 90, fontSize: 9, color: MUTED },
  rowValue: { flex: 1, fontSize: 9 },
  plain: { flexDirection: "row", fontSize: 9.5, marginBottom: 3 },
  plainRight: { marginLeft: "auto", color: MUTED },
  footer: { position: "absolute", bottom: 22, left: 44, right: 44, flexDirection: "row", justifyContent: "space-between", fontSize: 8, color: MUTED, borderTopWidth: 1, borderTopColor: MIST, paddingTop: 6 },
});

const T = {
  doc: { ja: "職務経歴書", en: "Résumé" },
  summary: { ja: "職務要約", en: "Summary" },
  career: { ja: "職務経歴", en: "Experience" },
  skills: { ja: "使ってきた技術", en: "Tech I've used" },
  education: { ja: "学歴", en: "Education" },
  certs: { ja: "資格", en: "Certifications" },
  now: { ja: "現在", en: "Present" },
  ft: { ja: "正社員", en: "Full-time" },
  contract: { ja: "業務委託", en: "Contract" },
  stack: { ja: "技術環境", en: "Stack" },
  updated: { ja: "更新", en: "Updated" },
};

function H({ children }: { children: string }) {
  return (
    <View style={s.h}>
      <View style={s.hBar} />
      <Text style={s.hText}>{children}</Text>
    </View>
  );
}

function ResumeDocument({ lang }: { lang: Lang }) {
  const p = (v: L) => pick(v, lang);
  const ym = (v: string | null) => {
    if (!v) return p(T.now);
    const [y, m] = v.split("-");
    return lang === "ja" ? `${y}年${Number(m)}月` : `${m}/${y}`;
  };
  const now = new Date();
  const today = lang === "ja" ? `${now.getFullYear()}年${now.getMonth() + 1}月` : now.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
  return (
    <Document title={`${p(T.doc)}_${pick(profile.name, "ja")}`} author={pick(profile.name, "ja")} subject={p(T.doc)}>
      <Page size="A4" style={s.page} wrap>
        <View style={s.band} fixed={false}>
          <View>
            <Text style={s.kicker}>{p(T.doc).toUpperCase()}</Text>
            <Text style={s.name}>
              {p(profile.name)}　{lang === "ja" ? profile.nameRoman : pick(profile.name, "ja")}
            </Text>
            <Text style={s.meta}>
              {p(profile.role)} ／ {p(profile.location)} ／ {p(T.updated)} {today}
            </Text>
            <View style={s.links}>
              {links.map((l) => (
                <Text key={l.url} style={s.linkItem}>
                  {l.label} {l.handle}
                </Text>
              ))}
            </View>
          </View>
          <Text style={s.logo}>
            t<Text style={s.logoE}>e</Text>z
          </Text>
        </View>

        <View style={s.body}>
          <View style={s.section}>
            <H>{p(T.summary)}</H>
            <Text style={s.text}>{lang === "ja" ? zw(p(profile.summary)) : p(profile.summary)}</Text>
          </View>

          <View style={s.section}>
            <H>{p(T.career)}</H>
            {career.map((j) => (
              <View key={j.org} style={j.to === null ? [s.job, s.jobNow] : s.job} wrap={false}>
                <View style={s.jobTop}>
                  <Text style={s.org}>{p(j.orgFull)}</Text>
                  <Text style={s.emp}>{p(j.employment === "ft" ? T.ft : T.contract)}</Text>
                  <Text style={s.period}>
                    {ym(j.from)} – {ym(j.to)}
                  </Text>
                </View>
                <Text style={s.title}>{p(j.title)}</Text>
                <Text style={[s.text, { marginBottom: 3 }]}>{lang === "ja" ? zw(p(j.about)) : p(j.about)}</Text>
                {j.did.map((d, i) => (
                  <View key={i} style={s.bullet}>
                    <Text style={s.dot}>●</Text>
                    <Text style={s.bulletText}>{lang === "ja" ? zw(p(d)) : p(d)}</Text>
                  </View>
                ))}
                {j.stack.length > 0 && (
                  <Text style={s.stack}>
                    {p(T.stack)}　{j.stack.join(" / ")}
                  </Text>
                )}
              </View>
            ))}
          </View>

          <View style={s.section} wrap={false}>
            <H>{p(T.skills)}</H>
            {techGroups.map((g, i) => (
              <View key={i} style={s.row}>
                <Text style={s.rowLabel}>{p(g.name)}</Text>
                <Text style={s.rowValue}>{g.items.join(lang === "ja" ? "、" : ", ")}</Text>
              </View>
            ))}
          </View>

          <View style={s.section} wrap={false}>
            <H>{p(T.education)}</H>
            {education.map((e, i) => (
              <View key={i} style={s.plain}>
                <Text>{p(e.school)}</Text>
                <Text style={s.plainRight}>
                  {ym(e.from)} – {ym(e.to)}
                </Text>
              </View>
            ))}
          </View>

          <View wrap={false}>
            <H>{p(T.certs)}</H>
            {certifications.map((c, i) => (
              <View key={i} style={s.plain}>
                <Text>{p(c.name)}</Text>
                <Text style={s.plainRight}>{ym(c.date)}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={s.footer} fixed>
          <Text>
            {p(profile.name)} · tez
          </Text>
          <Text render={({ pageNumber, totalPages }) => `${p(T.doc)} · ${today} · ${pageNumber} / ${totalPages}`} />
        </View>
      </Page>
    </Document>
  );
}

export async function GET(request: Request) {
  const lang: Lang = new URL(request.url).searchParams.get("lang") === "en" ? "en" : "ja";
  const buffer = await renderToBuffer(<ResumeDocument lang={lang} />);
  const d = new Date();
  const stamp = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}`;
  const name = lang === "ja" ? `職務経歴書_${pick(profile.name, "ja")}_${stamp}.pdf` : `Resume_Tomoki_Miyazawa_${stamp}.pdf`;
  return new Response(new Uint8Array(buffer), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="resume.pdf"; filename*=UTF-8''${encodeURIComponent(name)}`,
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
