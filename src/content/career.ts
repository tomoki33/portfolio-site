// ============================================================
//  経歴。新しい順に並べてください。
//  from / to は "YYYY-MM"。to: null は現在。年表の帯と年号は自動で計算されます。
//  employment: "ft" = 正社員, "contract" = 業務委託
// ============================================================
import type { L } from "@/lib/i18n";

export interface Job {
  org: string;
  orgFull: L;
  employment: "ft" | "contract";
  role: L;
  title: L;
  from: string;
  to: string | null;
  about: L;
  did: L[];
  stack: string[];
}

export const career: Job[] = [
  {
    org: "Japan Digital Design",
    orgFull: { ja: "Japan Digital Design 株式会社", en: "Japan Digital Design, Inc." },
    employment: "ft",
    role: { ja: "フルスタック、銀行向け業務ツール", en: "Full-stack, trading tools for banking" },
    title: { ja: "Software Developer / フルスタックエンジニア", en: "Software Developer / Full-stack Engineer" },
    from: "2026-06",
    to: null,
    about: {
      ja: "銀行トレーダー向け類似相場検索ツールをはじめとする各種業務システム・Web アプリケーションのフルスタック開発を担当。設計から実装、運用まで一貫して参画し、Data Science チームとの協働やチーム運用改善にも取り組む。",
      en: "Full-stack development of internal systems and web applications, starting with a similar-market-search tool for bank traders. Involved from design through implementation and operations, plus collaboration with the Data Science team and team-process improvement.",
    },
    did: [
      { ja: "フロントエンド・バックエンドの設計および開発", en: "Front-end and back-end design and development" },
      { ja: "データベースおよび API 設計・実装", en: "Database and API design and implementation" },
      { ja: "AWS を活用したクラウド構成設計・実装、クラウドコストの削減検討および実行", en: "Cloud architecture on AWS, plus cloud cost reduction analysis and execution" },
      { ja: "UI/UX 設計およびフロントエンド実装", en: "UI/UX design and front-end implementation" },
      { ja: "AI プロジェクトへのアーキテクチャ設計フェーズからの参画、エージェントベースの AI 機能実装", en: "Joining AI projects from the architecture phase; implementing agent-based AI features" },
      { ja: "Data Science チームとの協働によるモデル活用機能の開発", en: "Model-backed feature development with the Data Science team" },
      { ja: "コードレビュー、トラブルシューティング、チーム開発プロセスの運用改善", en: "Code review, troubleshooting, and team development-process improvement" },
    ],
    stack: ["AWS", "Docker", "Next.js", "TypeScript", "FastAPI", "Python", "DocumentDB", "DynamoDB", "GitHub Actions", "Databricks"],
  },
  {
    org: "AlphaVision",
    orgFull: { ja: "株式会社 AlphaVision", en: "AlphaVision, Inc." },
    employment: "contract",
    role: { ja: "フルスタック、AI Agent プロダクト立ち上げ", en: "Full-stack, launching an AI agent product" },
    title: { ja: "Software Developer / フルスタックエンジニア（AI Agent プロジェクト）", en: "Software Developer / Full-stack Engineer (AI Agent project)" },
    from: "2025-12",
    to: "2026-06",
    about: {
      ja: "AI Agent プロダクトの立ち上げフェーズから参画し、技術選定〜設計〜実装〜デプロイまでを一貫して担当。",
      en: "Joined an AI agent product at inception and owned it from stack selection through architecture, implementation and deployment.",
    },
    did: [
      { ja: "技術スタック選定およびアーキテクチャ設計", en: "Technology selection and architecture design" },
      { ja: "TypeScript および Prisma を用いた API・UI 実装", en: "API and UI implementation with TypeScript and Prisma" },
      { ja: "Terraform による GCP インフラ構築、Docker によるコンテナ化", en: "GCP infrastructure with Terraform; containerisation with Docker" },
      { ja: "GitHub Actions を用いた CI/CD パイプライン構築、開発全体の品質管理", en: "CI/CD pipelines on GitHub Actions and overall delivery quality" },
    ],
    stack: ["TypeScript", "Next.js", "GCP", "Terraform", "Docker", "Prisma", "GitHub Actions"],
  },
  {
    org: "DMM 生成AI CAMP",
    orgFull: { ja: "DMM 生成 AI CAMP", en: "DMM Generative AI CAMP" },
    employment: "contract",
    role: { ja: "メンター、AI エンジニア講座", en: "Mentor, AI engineering course" },
    title: { ja: "AI エンジニア カリキュラムメンター", en: "AI Engineering Curriculum Mentor" },
    from: "2025-06",
    to: "2025-12",
    about: {
      ja: "AI エンジニアリング講座の受講生に対する技術支援とメンタリング。",
      en: "Technical support and mentoring for students on an AI engineering course.",
    },
    did: [
      { ja: "AI エンジニアリングに関する技術質問対応", en: "Answering technical questions on AI engineering" },
      { ja: "RAG・LangChain に関する技術支援", en: "Hands-on support with RAG and LangChain" },
      { ja: "受講生の学習サポートおよびモチベーション管理", en: "Learning support and motivation management" },
    ],
    stack: [],
  },
  {
    org: "Ambient Lab",
    orgFull: { ja: "Ambient Lab 株式会社", en: "Ambient Lab, Inc." },
    employment: "contract",
    role: { ja: "フルスタック、人事管理システム", en: "Full-stack, HR management system" },
    title: { ja: "Software Developer / フルスタックエンジニア", en: "Software Developer / Full-stack Engineer" },
    from: "2024-10",
    to: "2025-04",
    about: {
      ja: "人事管理システムのフルスタック開発を副業として担当。",
      en: "Full-stack development of an HR management system as side work.",
    },
    did: [
      { ja: "API 設計・実装", en: "API design and implementation" },
      { ja: "フロントエンド画面設計・実装", en: "Front-end screen design and implementation" },
      { ja: "不具合調査および修正", en: "Defect investigation and fixes" },
    ],
    stack: [],
  },
  {
    org: "AIFUL",
    orgFull: { ja: "アイフル株式会社", en: "Aiful Corporation" },
    employment: "ft",
    role: { ja: "フルスタック、社内 RAG チャットの技術リード", en: "Full-stack, tech lead on an internal RAG chat" },
    title: { ja: "Software Developer / フルスタックエンジニア", en: "Software Developer / Full-stack Engineer" },
    from: "2023-01",
    to: "2026-05",
    about: {
      ja: "社内 AI チャットプロジェクトを中心に、Web アプリケーションのフルスタック開発を担当。設計から実装、運用まで一貫して参画。",
      en: "Full-stack web application development centred on an internal AI chat project, from design through implementation and operations.",
    },
    did: [
      { ja: "AWS・Azure を活用したマルチクラウド構成設計・実装", en: "Multi-cloud architecture across AWS and Azure" },
      { ja: "認証・認可設計（Microsoft Entra ID / OIDC）", en: "Authentication and authorisation design (Microsoft Entra ID / OIDC)" },
      { ja: "AI プロジェクトにおけるアーキテクチャ設計フェーズからの技術リード", en: "Technical lead on AI projects from the architecture phase" },
      { ja: "RAG ベースの AI 機能実装", en: "RAG-based AI feature implementation" },
      { ja: "データベースおよび API 設計・実装、UI/UX 設計およびフロントエンド実装", en: "Database and API design; UI/UX design and front-end implementation" },
    ],
    stack: ["Azure", "AWS", "Docker", "Next.js", "TypeScript", "FastAPI", "Python", "Entra ID", "OIDC", "MongoDB", "RAG", "LangChain", "GitHub Actions"],
  },
  {
    org: "NRI",
    orgFull: { ja: "株式会社野村総合研究所（NRI）", en: "Nomura Research Institute (NRI)" },
    employment: "contract",
    role: { ja: "サポートエンジニア、PM・設計レビュー支援", en: "Support engineer, PM and design reviews" },
    title: { ja: "サポートエンジニア", en: "Support Engineer" },
    from: "2021-04",
    to: "2022-10",
    about: {
      ja: "プロジェクト管理・運用サポート、要件定義・基本設計レビューの支援。",
      en: "Project management and operations support, plus requirements and basic-design review support.",
    },
    did: [
      { ja: "プロジェクト管理・運用サポート", en: "Project management and operations support" },
      { ja: "ドキュメント作成、データ管理、JIRA 管理", en: "Documentation, data management, JIRA administration" },
      { ja: "要件定義・基本設計レビュー支援", en: "Requirements and basic-design review support" },
    ],
    stack: ["JIRA"],
  },
  {
    org: "Nomura Securities",
    orgFull: { ja: "野村證券株式会社", en: "Nomura Securities Co., Ltd." },
    employment: "ft",
    role: { ja: "リテール営業", en: "Retail sales" },
    title: { ja: "リテール営業", en: "Retail Sales" },
    from: "2020-03",
    to: "2021-02",
    about: {
      ja: "個人・法人顧客に対する資産運用コンサルティング営業。金融商品知識と顧客ヒアリングを通じた課題整理・提案力を培う。",
      en: "Asset-management consulting sales to individual and corporate clients — where the habit of listening for the real problem before proposing came from.",
    },
    did: [
      { ja: "個人・法人顧客への資産運用提案（株式・投資信託・債券等）", en: "Investment proposals to individual and corporate clients (equities, funds, bonds)" },
      { ja: "顧客ニーズのヒアリングおよび提案資料作成", en: "Client needs interviews and proposal materials" },
      { ja: "市場動向のキャッチアップと顧客への情報提供", en: "Tracking market movements and briefing clients" },
    ],
    stack: [],
  },
];
