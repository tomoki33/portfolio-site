// ============================================================
//  読んだ本。読んだら items に1行足すだけ。冊数と本棚は自動で増えます。
//  新しいジャンルを作るときは、背表紙の色（bg / fg）も決めてください。
// ============================================================
import type { L } from "@/lib/i18n";

export interface Genre {
  name: L;
  bg: string;
  fg: string;
  items: { title: string; author: string }[];
}

export const books: Genre[] = [
  {
    name: { ja: "技術", en: "Engineering" },
    bg: "#2A4BFF",
    fg: "#FFFFFF",
    items: [
      { title: "システム設計の面接試験", author: "アレックス・シュウ" },
      { title: "Webを支える技術", author: "山本陽平" },
      { title: "良いコード／悪いコードで学ぶ設計入門", author: "仙塲大也" },
      { title: "システム開発と「具体と抽象」", author: "細谷功" },
      { title: "AWSコンテナ設計・構築［本格］入門", author: "新井雅也・馬勝淳史" },
      { title: "AWS 開発を《成功》させる技術", author: "高岡将・佐々木亨" },
      { title: "プロフェッショナルAI駆動開発", author: "松本淳太郎 ほか" },
      { title: "世界一流エンジニアの思考法", author: "牛尾剛" },
    ],
  },
  {
    name: { ja: "キャリア・仕事", en: "Career & work" },
    bg: "#0B1240",
    fg: "#FFFFFF",
    items: [
      { title: "CAREER SKILLS ソフトウェア開発者の完全キャリアガイド", author: "ジョン・ソンメズ" },
      { title: "ITエンジニアの転職学", author: "赤川朗" },
      { title: "21世紀最強の職業 Web系エンジニアになろう", author: "勝又健太" },
      { title: "替えがきかない人材になるための専門性の身につけ方", author: "国分峰樹" },
      { title: "働き方の科学", author: "佐藤豪竜" },
      { title: "The Long Game", author: "ドリー・クラーク" },
      { title: "LIFE SHIFT", author: "リンダ・グラットン・アンドリュー・スコット" },
      { title: "LIFE SHIFT 2", author: "アンドリュー・スコット・リンダ・グラットン" },
      { title: "人生の経営戦略", author: "山口周" },
      { title: "起業のすすめ", author: "佐々木紀彦" },
      { title: "世界の起業家が学んでいるMBA経営理論の必読書50冊を1冊にまとめてみた", author: "永井孝尚" },
    ],
  },
  {
    name: { ja: "思考・言葉", en: "Thinking & language" },
    bg: "#D9F85A",
    fg: "#0B1240",
    items: [
      { title: "アウトプット思考", author: "内田和成" },
      { title: "まっすぐ考える", author: "ダリウス・フォルー" },
      { title: "脳の外で考える", author: "アニー・マーフィー・ポール" },
      { title: "HIDDEN POTENTIAL 可能性の科学", author: "アダム・グラント" },
      { title: "瞬時に「言語化できる人」が、うまくいく", author: "荒木俊哉" },
      { title: "「何回説明しても伝わらない」はなぜ起こるのか？", author: "今井むつみ" },
      { title: "言語の力", author: "ビオリカ・マリアン" },
      { title: "Think Fast, Talk Smart", author: "マット・エイブラハムズ" },
      { title: "FACTFULNESS", author: "ハンス・ロスリング ほか" },
      { title: "世界の「頭のいい人」がやっていることを1冊にまとめてみた", author: "中野信子" },
    ],
  },
  {
    name: { ja: "お金・経済・教養", en: "Money & economy" },
    bg: "#2A4BFF",
    fg: "#FFFFFF",
    items: [
      { title: "DIE WITH ZERO", author: "ビル・パーキンス" },
      { title: "SAME AS EVER", author: "モーガン・ハウセル" },
      { title: "The Algebra of Wealth 富の方程式", author: "スコット・ギャロウェイ" },
      { title: "きみのお金は誰のため", author: "田内学" },
      { title: "僕がウォール街で学んだ勝利の投資術", author: "高橋ダン" },
      { title: "決算書の比較図鑑", author: "矢部謙介" },
      { title: "行動経済学が最強の学問である", author: "相良奈美香" },
      { title: "世界経済地図", author: "すあし社長" },
      { title: "地政学が最強の教養である", author: "田村耕太郎" },
      { title: "今さら聞けない 教養の超基本", author: "上田紀行 監修" },
    ],
  },
  {
    name: { ja: "脳・心・からだ", en: "Mind & body" },
    bg: "#C2CDFF",
    fg: "#0B1240",
    items: [
      { title: "運動脳", author: "アンデシュ・ハンセン" },
      { title: "筋肉が全て", author: "ガブリエル・ライオン" },
      { title: "不夜脳", author: "東島威史" },
      { title: "「脳にいいこと」だけをやりなさい！", author: "マーシー・シャイモフ" },
      { title: "科学者たちが語る食欲", author: "デイヴィッド・ローベンハイマー・スティーヴン・J・シンプソン" },
      { title: "瞬間ストレスリセット", author: "ジェニファー・L・タイツ" },
      { title: "CALM YOUR MIND", author: "クリス・ベイリー" },
      { title: "Chatter", author: "イーサン・クロス" },
      { title: "「繊細さん」の本", author: "武田友紀" },
      { title: "「繊細さん」の4つの才能", author: "コートニー・マルケサーニ" },
      { title: "「静かな人」の戦略書", author: "ジル・チャン" },
      { title: "人は、なぜさみしさに苦しむのか？", author: "中野信子" },
    ],
  },
  {
    name: { ja: "生き方", en: "How to live" },
    bg: "#0B1240",
    fg: "#FFFFFF",
    items: [
      { title: "YOUR TIME", author: "鈴木祐" },
      { title: "不完全主義", author: "オリバー・バークマン" },
      { title: "グッド・ライフ", author: "ロバート・ウォールディンガー・マーク・シュルツ" },
      { title: "一度しかない人生を最高の人生にする方法", author: "スコット・アラン" },
      { title: "このプリン、いま食べるか？ ガマンするか？", author: "柿内尚文" },
      { title: "やり抜く力 GRIT", author: "アンジェラ・ダックワース" },
      { title: "幸せになる勇気", author: "岸見一郎・古賀史健" },
      { title: "小さいことにくよくよするな！", author: "リチャード・カールソン" },
      { title: "サレンダー", author: "マイケル・A・シンガー" },
      { title: "スマホ時代の哲学", author: "谷川嘉浩" },
      { title: "夢をかなえるゾウ2", author: "水野敬也" },
      { title: "教養としてのコーヒー", author: "井崎英典" },
    ],
  },
  {
    name: { ja: "小説", en: "Fiction" },
    bg: "#D9F85A",
    fg: "#0B1240",
    items: [
      { title: "旅のラゴス", author: "筒井康隆" },
    ],
  },
];
