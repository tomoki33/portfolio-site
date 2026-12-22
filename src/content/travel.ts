// ============================================================
//  旅行。海外は visits に、国内は japanVisited / japanLived に足すだけ。
//  地図のタイル（worldTiles / japanTiles）は位置の定義なので、普段は触りません。
//  地図にない国へ行ったら、worldTiles に1行足してください（c, r は列と行）。
// ============================================================
import type { L } from "@/lib/i18n";

export interface Tile { code: string; name: L; c: number; r: number; w?: number; h?: number }

export interface Visit {
  code: string;
  name: L;
  when: L;
  body: L;
  tag?: L;
  /** public/ 以下の写真のパス */
  photo?: string;
  photoAlt?: L;
  /** アメリカ本土に含めるハワイ・グアムなど。国と地域の数に数えません */
  partOf?: string;
}

export const home = "JP";
export const lived = ["CN"];

export const visits: Visit[] = [
  { code: "CN", name: { ja: "中国", en: "China" }, when: { ja: "小学2年生から3年間", en: "Three years, from second grade" }, body: { ja: "父の転勤で、小学2年生から3年間住んでいました。", en: "My father was transferred there, and I lived in China for three years from second grade." }, tag: { ja: "住んでいた", en: "Lived" } },
  { code: "US", name: { ja: "アメリカ", en: "USA" }, when: { ja: "大学2年の半年間", en: "Six months, second year of university" }, body: { ja: "大学2年で半年留学。UC系の大学のラグビー部で、現地の学生に混じって試合に出ていました。", en: "Six months of study abroad. I played for a University of California rugby club alongside the local students." }, tag: { ja: "留学", en: "Studied" } },
  { code: "TR", name: { ja: "トルコ", en: "Turkey" }, when: "", body: { ja: "一人旅で行きました。", en: "I went on my own." }, tag: { ja: "一人旅", en: "Solo trip" } },
  { code: "VN", name: { ja: "ベトナム", en: "Vietnam" }, when: "", body: { ja: "何度も行っている国。", en: "A country I keep going back to." }, tag: { ja: "何度も", en: "Many times" } },
  { code: "PH", name: { ja: "フィリピン（セブ島ほか）", en: "Philippines (Cebu and more)" }, when: "", body: { ja: "セブ島で、ジンベエザメと一緒に泳ぎました。", en: "In Cebu, I swam with a whale shark." }, photo: "/travel/ph.jpg", photoAlt: { ja: "セブ島でジンベエザメと泳ぐ", en: "Swimming with a whale shark in Cebu" } },
  { code: "NZ", name: { ja: "ニュージーランド", en: "New Zealand" }, when: "", body: "", photo: "/travel/nz.jpg", photoAlt: { ja: "ニュージーランドで食べたハンバーガー", en: "A burger in New Zealand" } },
  { code: "EG", name: { ja: "エジプト", en: "Egypt" }, when: "", body: "" },
  { code: "MN", name: { ja: "モンゴル", en: "Mongolia" }, when: "", body: "" },
  { code: "KR", name: { ja: "韓国", en: "Korea" }, when: "", body: "" },
  { code: "AU", name: { ja: "オーストラリア", en: "Australia" }, when: "", body: "" },
  { code: "HI", name: { ja: "ハワイ", en: "Hawaii" }, when: "", body: "", partOf: "US" },
  { code: "GU", name: { ja: "グアム", en: "Guam" }, when: "", body: "", partOf: "US" },
  { code: "MV", name: { ja: "モルディブ", en: "Maldives" }, when: "", body: "" },
  { code: "HK", name: { ja: "香港", en: "Hong Kong" }, when: "", body: "" },
  { code: "TW", name: { ja: "台湾", en: "Taiwan" }, when: "", body: "" },
  { code: "AE", name: { ja: "ドバイ（UAE）", en: "Dubai (UAE)" }, when: "", body: "" },
  { code: "TH", name: { ja: "タイ", en: "Thailand" }, when: "", body: "" },
  { code: "MY", name: { ja: "マレーシア", en: "Malaysia" }, when: "", body: "" },
  { code: "SG", name: { ja: "シンガポール", en: "Singapore" }, when: "", body: "" },
  { code: "ID", name: { ja: "バリ島（インドネシア）", en: "Bali (Indonesia)" }, when: "", body: "" },
];

export const japanVisited = ["千葉", "東京", "神奈川", "埼玉", "茨城", "栃木", "群馬", "静岡", "京都", "大阪", "広島", "沖縄", "北海道"];
export const japanLived = ["千葉", "静岡", "京都", "大阪"];
export const japanIntro: L = {
  ja: "生まれは千葉の浦安。大学時代は京都と大阪、1社目では静岡に住んでいました。関東はだいたい行っています。",
  en: "Born in Urayasu, Chiba. I lived in Kyoto and Osaka at university and in Shizuoka at my first job. I've been to most of Kanto.",
};

/** 国内の思い出カード。art: okinawa / hokkaido / kyoto / shizuoka */
export const japanTrips: { art: "okinawa" | "hokkaido" | "kyoto" | "shizuoka"; name: L; note: L }[] = [
  { art: "okinawa", name: { ja: "沖縄", en: "Okinawa" }, note: { ja: "本島のほか、石垣島と宮古島にも", en: "The main island, plus Ishigaki and Miyako" } },
  { art: "hokkaido", name: { ja: "北海道", en: "Hokkaido" }, note: "" },
  { art: "kyoto", name: { ja: "京都、大阪", en: "Kyoto, Osaka" }, note: { ja: "大学時代に住んでいた", en: "Where I lived at university" } },
  { art: "shizuoka", name: { ja: "静岡", en: "Shizuoka" }, note: { ja: "1社目で住んでいた", en: "Where I lived at my first job" } },
];

export const worldTiles: Tile[] = [
  { code: "CA", name: { ja: "カナダ", en: "Canada" }, c: 1, r: 0, w: 3 },
  { code: "US", name: { ja: "アメリカ", en: "USA" }, c: 1, r: 1, w: 3 },
  { code: "MX", name: { ja: "メキシコ", en: "Mexico" }, c: 2, r: 2 },
  { code: "CU", name: { ja: "キューバ", en: "Cuba" }, c: 3, r: 3 },
  { code: "CO", name: { ja: "コロンビア", en: "Colombia" }, c: 3, r: 4 },
  { code: "PE", name: { ja: "ペルー", en: "Peru" }, c: 3, r: 5 },
  { code: "BR", name: { ja: "ブラジル", en: "Brazil" }, c: 4, r: 5 },
  { code: "CL", name: { ja: "チリ", en: "Chile" }, c: 3, r: 6 },
  { code: "AR", name: { ja: "アルゼンチン", en: "Argentina" }, c: 4, r: 6 },
  { code: "IS", name: { ja: "アイスランド", en: "Iceland" }, c: 6, r: 0 },
  { code: "IE", name: { ja: "アイルランド", en: "Ireland" }, c: 6, r: 1 },
  { code: "GB", name: { ja: "イギリス", en: "UK" }, c: 7, r: 1 },
  { code: "NO", name: { ja: "ノルウェー", en: "Norway" }, c: 8, r: 0 },
  { code: "SE", name: { ja: "スウェーデン", en: "Sweden" }, c: 9, r: 0 },
  { code: "FI", name: { ja: "フィンランド", en: "Finland" }, c: 10, r: 0 },
  { code: "NL", name: { ja: "オランダ", en: "Netherlands" }, c: 8, r: 1 },
  { code: "DE", name: { ja: "ドイツ", en: "Germany" }, c: 9, r: 1 },
  { code: "PL", name: { ja: "ポーランド", en: "Poland" }, c: 10, r: 1 },
  { code: "FR", name: { ja: "フランス", en: "France" }, c: 8, r: 2 },
  { code: "CH", name: { ja: "スイス", en: "Switzerland" }, c: 9, r: 2 },
  { code: "AT", name: { ja: "オーストリア", en: "Austria" }, c: 10, r: 2 },
  { code: "PT", name: { ja: "ポルトガル", en: "Portugal" }, c: 7, r: 3 },
  { code: "ES", name: { ja: "スペイン", en: "Spain" }, c: 8, r: 3 },
  { code: "IT", name: { ja: "イタリア", en: "Italy" }, c: 9, r: 3 },
  { code: "GR", name: { ja: "ギリシャ", en: "Greece" }, c: 10, r: 3 },
  { code: "TR", name: { ja: "トルコ", en: "Turkey" }, c: 11, r: 3 },
  { code: "MA", name: { ja: "モロッコ", en: "Morocco" }, c: 8, r: 4 },
  { code: "EG", name: { ja: "エジプト", en: "Egypt" }, c: 10, r: 4 },
  { code: "KE", name: { ja: "ケニア", en: "Kenya" }, c: 11, r: 6 },
  { code: "ZA", name: { ja: "南アフリカ", en: "South Africa" }, c: 10, r: 7 },
  { code: "RU", name: { ja: "ロシア", en: "Russia" }, c: 11, r: 0, w: 5 },
  { code: "MN", name: { ja: "モンゴル", en: "Mongolia" }, c: 14, r: 1, w: 2 },
  { code: "AE", name: { ja: "UAE", en: "UAE" }, c: 12, r: 4 },
  { code: "MV", name: { ja: "モルディブ", en: "Maldives" }, c: 12, r: 6 },
  { code: "GU", name: { ja: "グアム", en: "Guam" }, c: 17, r: 5 },
  { code: "HI", name: { ja: "ハワイ", en: "Hawaii" }, c: 0, r: 3 },
  { code: "IN", name: { ja: "インド", en: "India" }, c: 13, r: 5 },
  { code: "NP", name: { ja: "ネパール", en: "Nepal" }, c: 14, r: 4 },
  { code: "CN", name: { ja: "中国", en: "China" }, c: 14, r: 2, w: 2, h: 2 },
  { code: "KR", name: { ja: "韓国", en: "Korea" }, c: 16, r: 2 },
  { code: "JP", name: { ja: "日本", en: "Japan" }, c: 17, r: 2, h: 2 },
  { code: "TW", name: { ja: "台湾", en: "Taiwan" }, c: 16, r: 4 },
  { code: "HK", name: { ja: "香港", en: "Hong Kong" }, c: 15, r: 4 },
  { code: "TH", name: { ja: "タイ", en: "Thailand" }, c: 14, r: 5 },
  { code: "VN", name: { ja: "ベトナム", en: "Vietnam" }, c: 15, r: 5 },
  { code: "KH", name: { ja: "カンボジア", en: "Cambodia" }, c: 15, r: 6 },
  { code: "PH", name: { ja: "フィリピン", en: "Philippines" }, c: 16, r: 5 },
  { code: "MY", name: { ja: "マレーシア", en: "Malaysia" }, c: 14, r: 6 },
  { code: "SG", name: { ja: "シンガポール", en: "Singapore" }, c: 14, r: 7 },
  { code: "ID", name: { ja: "インドネシア", en: "Indonesia" }, c: 15, r: 7, w: 2 },
  { code: "AU", name: { ja: "オーストラリア", en: "Australia" }, c: 15, r: 8, w: 2, h: 2 },
  { code: "NZ", name: { ja: "ニュージーランド", en: "New Zealand" }, c: 18, r: 9 },
];

export const japanTiles: Tile[] = [
  { code: "北海道", name: { ja: "北海道", en: "Hokkaido" }, c: 12, r: 0, w: 2, h: 2 },
  { code: "福島", name: { ja: "福島", en: "Fukushima" }, c: 11, r: 5, w: 2 },
  { code: "青森", name: { ja: "青森", en: "Aomori" }, c: 12, r: 2 },
  { code: "秋田", name: { ja: "秋田", en: "Akita" }, c: 11, r: 3 },
  { code: "岩手", name: { ja: "岩手", en: "Iwate" }, c: 12, r: 3 },
  { code: "山形", name: { ja: "山形", en: "Yamagata" }, c: 11, r: 4 },
  { code: "宮城", name: { ja: "宮城", en: "Miyagi" }, c: 12, r: 4 },
  { code: "石川", name: { ja: "石川", en: "Ishikawa" }, c: 8, r: 5 },
  { code: "富山", name: { ja: "富山", en: "Toyama" }, c: 9, r: 5 },
  { code: "新潟", name: { ja: "新潟", en: "Niigata" }, c: 10, r: 5 },
  { code: "福井", name: { ja: "福井", en: "Fukui" }, c: 8, r: 6 },
  { code: "岐阜", name: { ja: "岐阜", en: "Gifu" }, c: 9, r: 6 },
  { code: "長野", name: { ja: "長野", en: "Nagano" }, c: 10, r: 6 },
  { code: "群馬", name: { ja: "群馬", en: "Gunma" }, c: 11, r: 6 },
  { code: "栃木", name: { ja: "栃木", en: "Tochigi" }, c: 12, r: 6 },
  { code: "茨城", name: { ja: "茨城", en: "Ibaraki" }, c: 13, r: 6 },
  { code: "山口", name: { ja: "山口", en: "Yamaguchi" }, c: 3, r: 6 },
  { code: "島根", name: { ja: "島根", en: "Shimane" }, c: 4, r: 6 },
  { code: "鳥取", name: { ja: "鳥取", en: "Tottori" }, c: 5, r: 6 },
  { code: "兵庫", name: { ja: "兵庫", en: "Hyogo" }, c: 6, r: 6 },
  { code: "京都", name: { ja: "京都", en: "Kyoto" }, c: 7, r: 6 },
  { code: "長崎", name: { ja: "長崎", en: "Nagasaki" }, c: 0, r: 7 },
  { code: "佐賀", name: { ja: "佐賀", en: "Saga" }, c: 1, r: 7 },
  { code: "福岡", name: { ja: "福岡", en: "Fukuoka" }, c: 2, r: 7 },
  { code: "広島", name: { ja: "広島", en: "Hiroshima" }, c: 4, r: 7 },
  { code: "岡山", name: { ja: "岡山", en: "Okayama" }, c: 5, r: 7 },
  { code: "大阪", name: { ja: "大阪", en: "Osaka" }, c: 6, r: 7 },
  { code: "滋賀", name: { ja: "滋賀", en: "Shiga" }, c: 7, r: 7 },
  { code: "三重", name: { ja: "三重", en: "Mie" }, c: 8, r: 7 },
  { code: "愛知", name: { ja: "愛知", en: "Aichi" }, c: 9, r: 7 },
  { code: "山梨", name: { ja: "山梨", en: "Yamanashi" }, c: 10, r: 7 },
  { code: "埼玉", name: { ja: "埼玉", en: "Saitama" }, c: 11, r: 7 },
  { code: "東京", name: { ja: "東京", en: "Tokyo" }, c: 12, r: 7 },
  { code: "千葉", name: { ja: "千葉", en: "Chiba" }, c: 13, r: 7 },
  { code: "熊本", name: { ja: "熊本", en: "Kumamoto" }, c: 1, r: 8 },
  { code: "大分", name: { ja: "大分", en: "Oita" }, c: 2, r: 8 },
  { code: "和歌山", name: { ja: "和歌山", en: "Wakayama" }, c: 6, r: 8 },
  { code: "奈良", name: { ja: "奈良", en: "Nara" }, c: 7, r: 8 },
  { code: "静岡", name: { ja: "静岡", en: "Shizuoka" }, c: 10, r: 8 },
  { code: "神奈川", name: { ja: "神奈川", en: "Kanagawa" }, c: 11, r: 8 },
  { code: "鹿児島", name: { ja: "鹿児島", en: "Kagoshima" }, c: 1, r: 9 },
  { code: "宮崎", name: { ja: "宮崎", en: "Miyazaki" }, c: 2, r: 9 },
  { code: "愛媛", name: { ja: "愛媛", en: "Ehime" }, c: 4, r: 9 },
  { code: "香川", name: { ja: "香川", en: "Kagawa" }, c: 5, r: 9 },
  { code: "高知", name: { ja: "高知", en: "Kochi" }, c: 4, r: 10 },
  { code: "徳島", name: { ja: "徳島", en: "Tokushima" }, c: 5, r: 10 },
  { code: "沖縄", name: { ja: "沖縄", en: "Okinawa" }, c: 0, r: 10 },
];
