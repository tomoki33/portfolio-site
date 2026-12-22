// ============================================================
//  使ってきた技術。グループと並び順はここで決まります。
//  押したときに出る「どこで使ったか」は、career.ts の stack と
//  下の personal から自動で作られます。
// ============================================================
import type { L } from "@/lib/i18n";

export const techGroups: { name: L; items: string[] }[] = [
  { name: { ja: "画面", en: "Front end" }, items: ["Next.js", "TypeScript", "React Native", "Expo", "Tailwind CSS"] },
  { name: { ja: "サーバー", en: "Back end" }, items: ["Python", "FastAPI", "Prisma", "Drizzle", "Entra ID", "OIDC"] },
  { name: { ja: "データ", en: "Data" }, items: ["DocumentDB", "DynamoDB", "MongoDB", "Supabase", "SQLite", "Redis", "Databricks"] },
  { name: { ja: "クラウド", en: "Cloud" }, items: ["AWS", "GCP", "Azure", "Terraform", "Docker", "GitHub Actions"] },
  { name: "AI", items: ["RAG", "LangChain"] },
];

/** 個人開発で使った技術。押すと「個人開発」と表示されます。 */
export const personal = ["Next.js", "TypeScript", "React Native", "Expo", "SQLite", "Drizzle", "Supabase", "Redis", "Tailwind CSS"];
