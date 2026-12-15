# 山梨の四季を歩く - Altairの山梨神社巡り・観光サイト

山梨県内の神社1,300社完全踏破を目指し、実際に足を運んで撮影した写真と一次情報（御祭神・ご利益・御朱印・駐車場・混雑状況・周辺観光・グルメ）を届ける静的Webサイトです。

- **サイトURL（正規ドメイン）**: https://altair-yamanashi-kankou.com/

---

## コンテンツ構成（全22公開ページ）

- **トップ・ナビゲーションページ**
  - `index.html`：トップページ（エリア/ご利益クイック検索・最新レポート・神社ガイドピックアップ）
  - `html/shrines.html`：山梨の神社ガイド（エリア/ご利益ボタン絞り込み・比較一覧）
  - `html/list.html`：参拝レポ・記事一覧（種別・カテゴリ・エリア・訪問日順ソート）
  - `html/goshuin.html`：山梨の御朱印・御朱印帳まとめガイド（実写ギャラリー・無人社手順・御首題マナー）
- **参拝・季節レポート（6記事）**
  - `html/jissouji_2026_spring.html`（實相寺・山高神代桜 満開レポ）
  - `html/misogi_otaki_wakamiyahachiman.html`（身曾岐神社・大滝神社・若宮八幡宮 3社巡り）
  - `html/kanazakura_shosenkyo.html`（金櫻神社・昇仙峡・八雲神社・MENYA OKIBI）
  - `html/jissouji_takedahachimanguu_yamagata.html`（實相寺・武田八幡宮・山縣神社 初詣レポ）
  - `html/takeda_inazumi_gantan.html`（武田神社・稲積神社 元旦初詣レポ）
  - `html/inagako_homi_kuonji.html`（南伊奈ヶ湖・高尾穂見神社・身延山久遠寺 紅葉巡り）
- **個別神社徹底ガイド（9記事）**
  - `html/shrine_takeda.html`（武田神社）
  - `html/shrine_inazumi.html`（稲積神社／正ノ木稲荷）
  - `html/shrine_kanazakura.html`（金櫻神社）
  - `html/shrine_takedahachimanguu.html`（武田八幡宮）
  - `html/shrine_yamagata.html`（山縣神社）
  - `html/shrine_takaohomi.html`（高尾穂見神社）
  - `html/shrine_misogi.html`（身曾岐神社）
  - `html/shrine_otaki.html`（大滝神社）
  - `html/shrine_wakamiyahachiman.html`（若宮八幡宮）
- **運営・AdSense必須ページ（3ページ）**
  - `html/about.html`（このサイトについて・運営者情報・編集ポリシー）
  - `html/privacy-policy.html`（プライバシーポリシー・AdSenseオプトアウト案内・免責事項）
  - `html/contact.html`（Googleフォーム埋め込みお問い合わせページ）

---

## 技術構成・SEO / AdSense対応

<<<<<<< HEAD
- **構成**: 純粋な HTML / CSS / Vanilla JS（ビルド不要・入力フォームなし・お問い合わせはGoogleフォーム）
- **サーバー**: さくらインターネット（独自ドメイン）
- **共通デザインシステム**: `css/destyle.css` + `css/style.css`（生成り和紙・墨色・深緑・臙脂の和モダン非カード型設計・PC2カラム/スマホ1カラム完全レスポンシブ）
- **UI機能**: `js/site.js`（スマホドロワーメニュー・目次開閉・写真ライトボックス拡大・トップへ戻る）、`js/list.js`、`js/shrines.js`
- **SEO / AdSense整備**:
  - `ads.txt` / `robots.txt` / `sitemap.xml`（`https://altair-yamanashi-kankou.com/` へ完全統一）
  - 全記事 `canonical` / OGP / Twitter Card / JSON-LD（`WebSite`, `Article`, `BreadcrumbList`）
  - Web表示用軽量画像（`pic/web/`）＋ ブランド資産（`pic/brand/`）
  - 新規記事テンプレートは公開外 `_templates/article_template.html`（`noindex, nofollow`・AdSenseタグ除去済み）へ分離
=======
- **サーバー:** さくらインターネット
- **ドメイン:** 独自ドメイン取得済み
- HTML
- CSS
- JavaScript
- 静的サイト
  
---

## ディレクトリ構成
/
├ index.html          # トップページ

　├ css/                # スタイルシート
 
　├ js/                 # 記事リストのソート
 
　├ img/                # 画像
 
　└ html/               # 各記事ページ

---

## SEO・運用

- Google Search Console 使用
- Google Analytics 使用

公開後4ヶ月時点

- 検索表示数：約800 / 月
- 平均CTR：5~10%
- 平均掲載順位：約6.6位

---

## 今後の予定

- 山梨県内の神社記事を継続追加
- 季節ごとの参拝記録の掲載
- 御朱印情報の充実
- 記事数50本以上を目標

---

## コンセプト

山梨の神社を巡りながら
**「四季を歩く」**というテーマで地域の魅力を発信するサイトです。
>>>>>>> 05563594ea25a31c4a258c60e44faa7c462c2d1e
