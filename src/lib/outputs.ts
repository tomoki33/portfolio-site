import { readFile } from "node:fs/promises";
import { zennUser } from "@/content/profile";
import { outputs as manual } from "@/content/outputs";
import type { L } from "@/lib/i18n";

export type Art = "think" | "infra" | "dev" | "llm" | "web" | "talk" | "corp";

export interface Output {
  /** "YYYY.MM.DD" in JST */
  date: string;
  title: string;
  url: string;
  kind: L;
  art: Art;
}

interface ZennArticle {
  title: string;
  path: string;
  published_at: string;
}

function jstDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const j = new Date(d.getTime() + 9 * 3600 * 1000);
  return `${j.getUTCFullYear()}.${String(j.getUTCMonth() + 1).padStart(2, "0")}.${String(j.getUTCDate()).padStart(2, "0")}`;
}

/** Picks a card drawing from the title. Order matters: the first match wins. */
export function artFor(title: string): Art {
  if (/RAG|Gemini|gpt|GPT|LLM|AIトレンド|プロンプト/.test(title)) return "llm";
  if (/AWS|Azure|GCP|Terraform|install|DB|アクセストークン|クラウド|ログ|セキュリティ|脆弱性/.test(title)) return "infra";
  if (/skill|PR|deploy|pr create|トークン|Claude|開発フロー|レビュー/.test(title)) return "dev";
  if (/iOS|TanStack|GIT|Git|React|Next|フロント|SSR/.test(title)) return "web";
  return "think";
}

async function zenn(): Promise<ZennArticle[]> {
  // For local checks without network access: ZENN_FIXTURE=/path/to/articles.json
  const fixture = process.env.ZENN_FIXTURE;
  if (fixture) return JSON.parse(await readFile(fixture, "utf8")) as ZennArticle[];

  const all: ZennArticle[] = [];
  let page: number | null = 1;
  try {
    while (page && all.length < 1000) {
      const res: Response = await fetch(`https://zenn.dev/api/articles?username=${zennUser}&order=latest&page=${page}`, {
        next: { revalidate: 3600 },
      });
      if (!res.ok) break;
      const json = (await res.json()) as { articles: ZennArticle[]; next_page: number | null };
      all.push(...json.articles);
      page = json.next_page;
    }
  } catch {
    // Network trouble: show what we have (the manual outputs at least).
  }
  return all;
}

/** Zenn articles (all of them) and the manual outputs, newest first. */
export async function getOutputs(): Promise<Output[]> {
  const fromZenn: Output[] = (await zenn()).map((a) => ({
    date: jstDate(a.published_at),
    title: a.title,
    url: `https://zenn.dev${a.path}`,
    kind: "Zenn",
    art: artFor(a.title),
  }));
  const fromFile: Output[] = manual.map((m) => ({
    date: m.date.replaceAll("-", "."),
    title: m.title,
    url: m.url,
    kind: m.kind,
    art: m.art ?? artFor(m.title),
  }));
  return [...fromZenn, ...fromFile].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}
