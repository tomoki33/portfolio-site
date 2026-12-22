export type Lang = "ja" | "en";

/** A plain string (same in both languages) or a { ja, en } pair. */
export type L = string | { ja: string; en: string };

export const LANG_COOKIE = "lang";

export function pick(value: L | null | undefined, lang: Lang): string {
  if (value == null) return "";
  if (typeof value === "string") return value;
  return value[lang] ?? value.ja;
}

/** Labels used by the page chrome (not by the content files). */
export const ui = {
  nav: {
    career: { ja: "経歴", en: "Career" },
    tech: { ja: "技術", en: "Tech" },
    output: { ja: "アウトプット", en: "Output" },
    story: { ja: "生い立ち", en: "Story" },
    books: { ja: "本", en: "Books" },
    hobby: { ja: "趣味", en: "Hobbies" },
  },
  toTop: { ja: "tez トップへ", en: "tez, back to top" },
  langSwitch: { ja: "表示言語", en: "Language" },
  career: {
    title: { ja: "経歴", en: "Career" },
    lead: { ja: "帯を押すと、その仕事の中身に飛びます。", en: "Click a bar to jump to that role." },
    now: { ja: "現在", en: "Now" },
    fullTime: { ja: "正社員", en: "Full-time" },
    contract: { ja: "業務委託", en: "Contract" },
    more: { ja: "やったことを見る", en: "What I did" },
    less: { ja: "閉じる", en: "Close" },
  },
  tech: {
    title: { ja: "使ってきた技術", en: "Tech I've used" },
    personal: { ja: "個人開発", en: "Personal projects" },
  },
  output: {
    title: { ja: "アウトプット", en: "Output" },
    more: { ja: "もっと見る（あと{n}件）", en: "Show more ({n} left)" },
    read: { ja: "読む", en: "Read" },
  },
  story: {
    region: { ja: "生い立ち。横にスクロールできます", en: "My story. Scrolls sideways" },
    prev: { ja: "前の章へ", en: "Previous chapter" },
    next: { ja: "次の章へ", en: "Next chapter" },
    lesson: { ja: "学び", en: "Lesson" },
    back: { ja: "経歴をもう一度見る", en: "Back to my career" },
  },
  books: {
    title: { ja: "読んだ本", en: "Books I've read" },
    total: { ja: "ぜんぶで{n}冊", en: "{n} books in all" },
    shelf: { ja: "本棚", en: "Bookshelf" },
  },
  hobby: {
    title: { ja: "趣味", en: "Hobbies" },
    play: { ja: "{name}の絵を動かす", en: "Animate {name}" },
    pressToLift: { ja: "押すと上げる", en: "Click to lift" },
    lifted: { ja: "{n}回 上げた", en: "{n} reps" },
  },
  travel: {
    title: { ja: "旅行", en: "Travel" },
    world: { ja: "海外", en: "World" },
    japan: { ja: "日本", en: "Japan" },
    map: { ja: "旅行の地図", en: "Travel map" },
    places: { ja: "の国と地域", en: " countries & regions" },
    prefs: { ja: " / 47 都道府県", en: " / 47 prefectures" },
    went: { ja: "行った", en: "Visited" },
    lived: { ja: "住んでいた", en: "Lived" },
    notYet: { ja: "まだ", en: "Not yet" },
    introTitle: { ja: "国を押すと、e が飛んでいきます。", en: "Click a country and e flies there." },
    introBody: {
      ja: "青は行った国、黄色は住んでいた国。行った国には、それぞれのエピソードがあります。",
      en: "Blue is somewhere I've been, yellow is where I lived. Each one has a story.",
    },
    notVisited: { ja: "まだ行っていません。行ったら、ここにエピソードを書きます。", en: "Not yet. When I go, the story goes here." },
    jpHint: { ja: "タイルを押すと、e がそこへ跳んでいきます。", en: "Click a tile and e hops there." },
  },
  links: { resume: { ja: "履歴書 (PDF)", en: "Résumé (PDF)" } },
} as const;

export function fill(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? ""));
}
