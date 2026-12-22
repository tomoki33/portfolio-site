# tez — portfolio

宮澤 知輝 (Tomoki Miyazawa) の自己紹介サイト。Next.js 16 / React 19 の1ページ構成です。

```bash
npm ci
npm run dev   # http://localhost:3000
```

## 中身の更新

文章やデータはすべて `src/content/` にあります。コンポーネントを触らずに追加できます。各ファイルは日本語・英語を `{ ja, en }` で持ちます（片方だけの文字列でも可）。

| 追加したいもの | ファイル |
| --- | --- |
| 経歴（新しい会社は配列の先頭へ） | `src/content/career.ts` |
| 使ってきた技術 | `src/content/tech.ts` |
| 登壇資料・会社ブログなど | `src/content/outputs.ts` |
| 読んだ本 | `src/content/books.ts` |
| 生い立ち | `src/content/story.ts` |
| 趣味 | `src/content/hobbies.ts` |
| 旅行（国・都道府県） | `src/content/travel.ts` |
| 名前・リンク・学歴・資格 | `src/content/profile.ts` |

### アウトプット

Zenn の記事は `zenn.dev/api/articles?username=tomoki33` から全件を自動で取得し、1時間ごとに更新します（`src/lib/outputs.ts`）。Zenn 以外は `outputs.ts` に1行足すだけで、日付順に混ざって並びます。

```ts
{ date: "2027-02-10", title: "登壇タイトル", url: "https://speakerdeck.com/…", kind: { ja: "登壇", en: "Talk" }, art: "talk" },
```

Zenn に繋がらない環境で動かすときは、API の JSON を保存して `ZENN_FIXTURE=/path/to/zenn.json npm run dev` と指定できます。

## 機能

- 日本語 / English 切り替え（ヘッダー右上。選択は cookie `lang` に保存）
- 履歴書 PDF: `/api/resume`（`?lang=en` で英語版）。内容は `src/content/` から生成
- 旧ページ（`/career` `/works` `/writing` `/reading` `/interests` `/contact` など）はトップの該当セクションへリダイレクト
- `prefers-reduced-motion` のときはアニメーションを止めます

## チェック

```bash
npm run lint
npx tsc --noEmit
npm run build
```
