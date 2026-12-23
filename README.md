# ryohei-tanabe.github.io

田邊 遼平（Ryohei Tanabe）のプロフィールサイトです。  
公開 URL: https://ryohei-tanabe.github.io/

## 技術スタック

- Vite + React + TypeScript
- Tailwind CSS v4
- GitHub Actions による GitHub Pages 自動デプロイ
- Google Analytics 4（アクセス解析）

## 構成

- **ヒーロー**：基本情報・概要・GitHub / お問い合わせ（Google フォーム）リンク
- **01 制作物**：[`process-chamber-simulator`](https://github.com/ryohei-tanabe/process-chamber-simulator) の概要、システム構成図、動作デモ（GIF / MP4 リンク）
- **02 経歴要約**：直近の活動、職歴 3 社（退職理由含む）、学歴・研究背景
- **03 技術スタック・資格**：スキル 4 カテゴリ、資格・語学
- **04 強み・志向**：4 つの強み
- **05 志望領域・職種**：志望業界・志望職種
- **06 希望勤務地・働き方**：通勤圏内・単身赴任の検討条件

PC / スマートフォン双方でのレスポンシブ表示、および紙面・PDF 出力向けの印刷スタイル（`@media print`）に対応しています。

## ローカル開発

```bash
npm install
npm run dev
```

## 本番ビルド・ローカル確認

```bash
npm run build
npm run preview
```

## コンテンツ・画像の更新方法

テキスト・リンク・画像パスは `src/data/profile.ts` に集約しています。

1. **年齢・内容更新時の最終更新日**
   - `src/data/profile.ts` の `profile.basicInfo`（年齢など）や経歴を更新した際は、`profile.lastUpdated` の日付もあわせて更新してください。
2. **お問い合わせフォーム URL**
   - `src/data/profile.ts` の `profile.links.contact` で管理しています。
3. **画像アセット（`public/images/`）**
   - `public/images/avatar.jpg`：プロフィール画像（ヘッダー・ヒーロー・ファビコン・OGP で使用）
   - `public/images/architecture.png`：制作物のシステム構成図
   - `public/images/demo.gif`：制作物の動作デモ GIF
   - 差し替える場合は同名ファイルを上書きするか、`src/data/profile.ts` の該当パスを変更してください。

## GitHub Pages デプロイ設定

1. リポジトリ名を `ryohei-tanabe.github.io` として `main` ブランチへ push します。
2. GitHub リポジトリの **Settings > Pages > Build and deployment > Source** で **GitHub Actions** を選択します。
3. 以降、`main` への push ごとに `.github/workflows/deploy.yml` が自動でビルド・公開します（push 前のローカルビルドは不要です）。
