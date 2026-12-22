// ============================================================
//  趣味。kind で絵が決まります（surf / gym / coffee / golf）。
// ============================================================
import type { L } from "@/lib/i18n";

export type HobbyKind = "surf" | "gym" | "coffee" | "golf";

export const hobbies: { kind: HobbyKind; name: L; note?: L; tag?: L }[] = [
  { kind: "surf", name: { ja: "サーフィン", en: "Surfing" }, note: { ja: "いつもは九十九里浜", en: "Usually at Kujukuri Beach" }, tag: { ja: "超初心者", en: "Total beginner" } },
  { kind: "gym", name: { ja: "筋トレ", en: "Training" }, note: { ja: "14年続けています。フィジークの大会にも出ました", en: "14 years and counting. I've competed in physique, too" } },
  { kind: "coffee", name: { ja: "コーヒー", en: "Coffee" }, note: { ja: "エチオピアの浅煎りが好き", en: "Light-roast Ethiopian, please" }, tag: { ja: "浅煎り派", en: "Light roast" } },
  { kind: "golf", name: { ja: "ゴルフ", en: "Golf" }, tag: { ja: "練習中", en: "Still practising" } },
];
