# PITCHSIDE GUIDE

公開URL: https://pitchside-guide.vercel.app

プレミアリーグを見始めた人のための、日本語のクラブ・選手ガイドです。

## 主な画面

- 2026-27シーズンの20クラブ一覧
- クラブごとの戦い方・見どころ・主力選手
- 160名の主力選手一覧、検索、ポジション・役割フィルター
- 選手ごとの能力レーダーとピッチ上の役割図

選手写真や公式クラブロゴは使わず、クラブ略号・背番号・SVG図解で構成しています。能力値と解説は観戦の手助けを目的とした編集ガイドで、公式評価ではありません。

## 開発

```bash
npm install
npm run dev
```

開発サーバーは通常 `http://localhost:3000` で起動します。

## 検証

```bash
npm run lint
npm run build
```

データは `src/lib/football-data.ts` の静的スナップショットです。所属・背番号・解説を更新したら、同ファイルの `DATA_UPDATED_AT` も変更してください。
