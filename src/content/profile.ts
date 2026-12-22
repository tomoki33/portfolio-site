// ============================================================
//  プロフィールとリンク。履歴書PDFもここを読みます。
// ============================================================
import type { L } from "@/lib/i18n";

export const profile = {
  handle: "tez",
  name: { ja: "宮澤 知輝", en: "Tomoki Miyazawa" } as L,
  nameRoman: "TOMOKI MIYAZAWA",
  role: { ja: "フルスタックエンジニア", en: "Full-stack Engineer" } as L,
  location: { ja: "千葉県浦安市", en: "Urayasu, Chiba, Japan" } as L,
  description: {
    ja: "宮澤 知輝（tez）のポートフォリオ。経歴、使ってきた技術、アウトプット、生い立ち、本、趣味。",
    en: "Portfolio of Tomoki Miyazawa (tez): career, tech, writing, story, books and hobbies.",
  } as L,
  /** 履歴書PDFの職務要約 */
  summary: {
    ja: "TypeScript / React / Next.js のフロントエンド、Python / FastAPI のバックエンド、AWS・Azure・GCP のマルチクラウド、Terraform と GitHub Actions による CI/CD まで、一貫して設計・実装・運用を担ってきました。AI 関連では RAG システムの実装やアーキテクチャ設計フェーズから関与し、技術リードも担当。金融ドメイン（証券リテール営業、銀行業務システム）の実務経験を、そのままプロダクト設計に持ち込めます。",
    en: "I design, build and operate systems end to end — TypeScript / React / Next.js on the front, Python / FastAPI behind it, across AWS, Azure and GCP, with Terraform and GitHub Actions carrying the delivery. On AI work I join from the architecture phase, implement RAG systems, and lead technically. A background in finance — securities retail sales, then bank trading systems — comes with me into product decisions.",
  } as L,
};

export type LinkKey = "x" | "linkedin" | "github" | "zenn";

export const links: { key: LinkKey; label: string; handle: string; url: string }[] = [
  { key: "x", label: "X", handle: "@tez33_dev", url: "https://x.com/tez33_dev" },
  { key: "linkedin", label: "LinkedIn", handle: "in/tomoki-miyazawa", url: "https://www.linkedin.com/in/tomoki-miyazawa-a7947b302/" },
  { key: "github", label: "GitHub", handle: "github.com/tomoki33", url: "https://github.com/tomoki33" },
  { key: "zenn", label: "Zenn", handle: "zenn.dev/tomoki33", url: "https://zenn.dev/tomoki33" },
];

/** Zenn のユーザー名。記事は自動で全件取得されます。 */
export const zennUser = "tomoki33";

export const education = [
  { school: { ja: "立命館大学 法学部（租税法専攻）", en: "Ritsumeikan University — Faculty of Law (Tax Law)" } as L, from: "2016-04", to: "2020-03" },
];

export const certifications = [
  { name: { ja: "TOEIC L&R 975 点", en: "TOEIC L&R — 975" } as L, date: "2024-06" },
  { name: "AWS Certified DevOps Engineer – Professional" as L, date: "2024-05" },
  { name: "AWS Certified Developer – Associate" as L, date: "2023-11" },
  { name: "AWS Certified Solutions Architect – Associate" as L, date: "2023-09" },
];
