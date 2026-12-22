// ============================================================
//  アウトプット。Zenn の記事は自動で全件取得されるので、ここには書きません。
//  会社ブログ、登壇資料、ほかの媒体の記事などを足してください。
//  新しいものも古いものも、日付順に自動で混ざります。
//
//  例:
//  { date: "2027-03-15", title: "○○で話しました", url: "https://speakerdeck.com/...", kind: { ja: "登壇資料", en: "Slides" } },
// ============================================================
import type { L } from "@/lib/i18n";

export interface ManualOutput {
  /** "YYYY-MM-DD" */
  date: string;
  title: string;
  url: string;
  /** カードの左上に出る種類の名前 */
  kind: L;
  /** カードの絵: "talk"（登壇）, "corp"（会社ブログ）。省略するとタイトルから自動で選びます */
  art?: "talk" | "corp";
}

export const outputs: ManualOutput[] = [];
