// ============================================================
//  生い立ち。章を足すと、横スクロールと下のタイムラインに自動で増えます。
//  word は右側に大きく出る白抜きの文字。stats と lesson は省略できます。
// ============================================================
import type { L } from "@/lib/i18n";

export interface Chapter {
  /** タイムラインの名前 */
  stop: L;
  age: L;
  place: L;
  title: L;
  body: L;
  stats?: { value: L; label: L }[];
  lesson?: L;
  word: string;
}

export const storyIntro = {
  title: { ja: "生い立ち", en: "My story" } as L,
  lead: {
    ja: "仕事の話のあとに、少しだけ自分の話を。千葉県浦安市生まれ。中国、ラグビー、浪人、留学を経て、社会に出るまで。",
    en: "After the work, a little about me. Born in Urayasu, Chiba — then China, rugby, a gap year and study abroad, on the way to my first job.",
  } as L,
  hint: { ja: "横にスクロールするか、下の矢印で進めます", en: "Scroll sideways, or use the arrows below" } as L,
};

export const chapters: Chapter[] = [
  {
    stop: { ja: "小・中", en: "Kid" },
    age: { ja: "小・中", en: "Kid" },
    place: { ja: "浦安 → 中国 → 浦安", en: "Urayasu → China → Urayasu" },
    title: { ja: "浦安生まれ、3年間を中国で。", en: "Born in Urayasu, three years in China." },
    body: {
      ja: "千葉県浦安市で生まれ、小学2年生から父の転勤で3年間を中国で過ごしました。帰国後は地元の中学で陸上部に。学年で1、2を争う足の速さで、ゆるく続けていました。",
      en: "Born in Urayasu, Chiba. In second grade my father was transferred, and I spent three years in China. Back home I joined the track team at my local junior high — always one of the two fastest in my year, and never too serious about it.",
    },
    word: "CHINA",
  },
  {
    stop: { ja: "高校", en: "High school" },
    age: { ja: "高校", en: "High school" },
    place: { ja: "桐蔭学園 ラグビー部、神奈川青葉寮", en: "Toin Gakuen rugby club, Kanagawa Aoba dorm" },
    title: { ja: "全国レベルの強豪で、初心者は自分だけ。", en: "A national-level team, and I was the only beginner." },
    body: {
      ja: "強いところで全力でスポーツをしたくて、桐蔭学園のラグビー部へ。中学の担任には「全国レベルは舐めるな」と言われながらの入部でした。同学年の初心者2人はすぐに辞めて、自分だけに。寮生活と体育会の理不尽に揉まれる日々。経験もスキルもない自分が勝負できるのは、みんながやりたがらないところ。そう考えて、ほぼ毎日ジムで筋トレをし、練習して、ノートに書いて分析して、たくさん食べる。文字どおりラグビー漬けの3年間で、最後の学年には試合のメンバーに名を連ね、試合に出るまでになりました。",
      en: "I wanted to play a sport all-out somewhere strong, so I joined the rugby club at Toin Gakuen — while my junior-high teacher warned me not to underestimate the national level. The other two beginners in my year quit almost at once, leaving just me. Dorm life, and all the unreasonable parts of a sports club. With no experience or skill, I decided I could only compete where nobody else wanted to: the gym almost every day, practice, writing it all down and analysing it, and eating a lot. Three years of nothing but rugby, and in my final year I made the match squad and played.",
    },
    stats: [
      { value: "100+", label: { ja: "部員", en: "players" } },
      { value: { ja: "1人", en: "1" }, label: { ja: "同学年の初心者", en: "beginner in my year" } },
      { value: { ja: "毎日", en: "Daily" }, label: { ja: "ジム、ノート、食事", en: "gym, notes, food" } },
    ],
    lesson: {
      ja: "自分を客観視して、勝負できる場所を探す。やり切ると決めて、成果つきでやり切る。",
      en: "See yourself honestly and find the place you can compete. Decide to see it through, and finish with results.",
    },
    word: "RUGBY",
  },
  {
    stop: { ja: "浪人", en: "Gap year" },
    age: { ja: "浪人", en: "Gap year" },
    place: { ja: "1年", en: "One year" },
    title: { ja: "やり切った1年で、努力の仕方を学んだ。", en: "A year I saw through, and how I learned to work." },
    body: {
      ja: "ラグビー漬けの3年間のあと、ちゃんと勉強して大学に入りたくて、親にお願いして1年浪人しました。毎日塾の自習室にこもり、通塾中はずっと英語のリスニング。最後の日まで、一日も欠かさずに。第一志望には届きませんでしたが、立命館大学に進み、関西へ。",
      en: "After three years of rugby I wanted to study properly and get into university, so I asked my parents for a gap year. Every day in the cram school's study room, English listening the whole way there and back — not one day missed, right to the end. I didn't make my first choice, but went on to Ritsumeikan University in Kansai.",
    },
    stats: [
      { value: { ja: "1年", en: "1 year" }, label: { ja: "浪人", en: "gap year" } },
      { value: { ja: "毎日", en: "Daily" }, label: { ja: "自習室とリスニング", en: "study room and listening" } },
    ],
    lesson: {
      ja: "努力は何かにつながるが、必ず報われるわけではない。だから、正しい努力を正しい方法で続ける。結果を嘆くより、その過程で得たものを次に活かす。後悔のないように、全力を尽くす。",
      en: "Effort leads somewhere, but it isn't always rewarded. So keep making the right effort, the right way. Rather than lament the result, carry what you gained into the next thing. Give everything, so there's nothing to regret.",
    },
    word: "毎日",
  },
  {
    stop: { ja: "大学", en: "University" },
    age: { ja: "大学", en: "University" },
    place: { ja: "立命館大学 法学部、アメリカ留学", en: "Ritsumeikan University, Law; study abroad in the US" },
    title: { ja: "英語がやりたくて、海外へ。", en: "I wanted English, so I went abroad." },
    body: {
      ja: "法学部に入ったものの、法律はどうしても好きになれない学生でした。代わりに英語を勉強したくて、海外に関わることに積極的に。大学2年で半年アメリカに留学し、UC系の大学でラグビー部に入りました。アメフトの国ですが、ラグビーもちゃんとやられていて、現地の学生に混じって主力として試合に出ていました。一番長く続けたバイトはゲストハウス。自由で、海外の人とたくさん話せて、とにかく楽しかった。",
      en: "I studied law but never came to like it. What I wanted was English, so I threw myself into anything international. In my second year I spent six months in the US and joined the rugby club at a University of California school — it's a football country, but they play real rugby, and I started for them alongside the local students. My longest part-time job was at a guesthouse: free, full of people from abroad, and a lot of fun.",
    },
    stats: [
      { value: { ja: "半年", en: "6 months" }, label: { ja: "アメリカ留学", en: "in the US" } },
      { value: { ja: "主力", en: "Starter" }, label: { ja: "現地のラグビー部", en: "local rugby club" } },
      { value: { ja: "最長", en: "Longest" }, label: { ja: "ゲストハウスのバイト", en: "job: a guesthouse" } },
    ],
    lesson: {
      ja: "いろんな人生があって、そのすべてが素晴らしく、素敵。月並みだけど、世界は本当に広いと感じた。",
      en: "There are so many ways to live, and every one of them is wonderful. It's a cliché, but the world really is wide.",
    },
    word: "USA",
  },
  {
    stop: { ja: "就活", en: "Job hunt" },
    age: { ja: "就活", en: "Job hunt" },
    place: { ja: "大学3〜4年", en: "Third and fourth year" },
    title: { ja: "大企業と、名前で選んだ。", en: "I chose by size and name." },
    body: {
      ja: "就活は意識高く、金融を中心に。野村證券のほか、日本生命や大手証券会社からも内定をもらい、就活自体はうまくいきました。決め手は、数字を出せば認められる成果主義への憧れ、かっこよく見えた社員の方、よくしてくれたリクルーターの方。ただ振り返ると、大企業や知名度が正解だと小さい頃から無意識に思い込んでいて、それは自分の軸がないことの裏返しでもありました。入社後のことはほとんど考えず、間違った自己像のまま自己分析をしていた。このあと大変な思いをするきっかけは、ここにありました。",
      en: "I job-hunted hard, mostly in finance, and it went well: offers from Nomura Securities, Nippon Life and other major brokers. What decided it was the pull of a results-driven place where numbers speak, employees who looked impressive, and a recruiter who treated me well. Looking back, I'd absorbed since childhood that big names were the right answer — the flip side of having no axis of my own. I barely thought about life after joining, and analysed myself from the wrong self-image. That's where the hard times that followed began.",
    },
    lesson: {
      ja: "見栄を張っても、何もいいことはない。弱さも含めて、ありのままの自分を受け入れることが大事。",
      en: "Putting on a front does no good. What matters is accepting yourself as you are, weaknesses included.",
    },
    word: "?",
  },
];

export const storyEnd = {
  stop: "2020" as L,
  year: "2020",
  title: { ja: "そして、野村證券へ。\nその先は、経歴のとおり。", en: "And then, Nomura Securities.\nThe rest is in my career." } as L,
};
