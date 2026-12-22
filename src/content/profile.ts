// ============================================================
//  プロフィールとリンク。
// ============================================================
import type { L } from "@/lib/i18n";

export const profile = {
 
  name: { ja: "宮澤 知輝", en: "Tomoki Miyazawa" } as L,
  role: { ja: "フルスタックエンジニア", en: "Full-stack Engineer" } as L,
  description: {
    ja: "宮澤 知輝（tez）のポートフォリオ。経歴、使ってきた技術、アウトプット、生い立ち、本、趣味。",
    en: "Portfolio of Tomoki Miyazawa (tez): career, tech, writing, story, books and hobbies.",
  } as L,
};

export type LinkKey = "x" | "linkedin" | "github" | "zenn";

export const links: { key: LinkKey; label: string; url: string }[] = [
  { key: "x", label: "X", url: "https://x.com/tez33_dev" },
  { key: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/tomoki-miyazawa-a7947b302/" },
  { key: "github", label: "GitHub", url: "https://github.com/tomoki33" },
  { key: "zenn", label: "Zenn", url: "https://zenn.dev/tomoki33" },
];

/** Zenn のユーザー名。記事は自動で全件取得されます。 */
export const zennUser = "tomoki33";

