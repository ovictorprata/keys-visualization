# Keys Visualization

[English](../../README.md) · [Português (Brasil)](README.pt-BR.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · **日本語** · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [Bahasa Indonesia](README.id.md)

押したキーやショートカットを画面に表示します。画面録画、授業、プレゼンテーションに。[keyviz](https://github.com/mulaRahul/keyviz) に着想を得て、見た目で設定できることを重視してゼロから作りました。X と Y の座標を入力する代わりに、**キーをドラッグ**して表示したい場所に置けます。

## ダウンロード

ファイルをクリックすると最新版をダウンロードできます。すべてのバージョンは [Releases](https://github.com/ovictorprata/keys-visualization/releases) にあります。

| ファイル | 用途 |
| --- | --- |
| [`KeysVisualization.msi`](https://github.com/ovictorprata/keys-visualization/releases/latest/download/KeysVisualization.msi) | 標準の Windows インストーラー |
| [`KeysVisualization-Setup.exe`](https://github.com/ovictorprata/keys-visualization/releases/latest/download/KeysVisualization-Setup.exe) | 管理者権限が不要なインストーラー |
| [`KeysVisualization-Portable.exe`](https://github.com/ovictorprata/keys-visualization/releases/latest/download/KeysVisualization-Portable.exe) | インストールせずにそのまま実行 |

Windows 10 または 11 が必要です（システムに含まれる WebView2 を使用）。アプリはまだデジタル署名されていないため、SmartScreen の警告が表示されることがあります。**詳細情報 → 実行** をクリックしてください。

## 使い方

- 設定ウィンドウには **位置**、**キー**、**外観**、**マウス**、**一般** のサイドメニューがあります。
- **位置** ではモニターの縮小表示が見られます。**キーをドラッグ**して配置し、**四隅を引っぱって**サイズを変えます。端と中央に吸着し、**Alt** を押したままにすると自由に配置できます。矢印キーで微調整できます。
- **実際の画面で調整** を使うと画面が暗くなり、キーが表示される場所でそのままドラッグやサイズ変更ができます。Enter または Esc で終了します。
- 同じ修飾キーでの組み合わせはまとめて表示されます。`Ctrl` を押したまま `K`、続けて `E` を押すと 1 つの組み合わせになります。同じキーを繰り返すと、キーの角に回数が表示されます。
- ウィンドウを閉じてもアプリは終了しません。システムトレイに残り、そこから **一時停止**、設定を開く、**終了** ができます。

## オプション

- **キー：** ショートカットのみ、または入力したすべて。単独で表示するキー（Esc、Tab、F1〜F12、Print Screen は既定でオン。Enter、Backspace、矢印キーなどはオンにできます）。キーボード配列（自動、ABNT2、英語 US）。同時に表示する組み合わせの数と表示時間
- **外観：** 立体またはフラットのキー、キーの色と不透明度、文字の色、大文字・小文字、Shift や Enter などのキーの記号・名前・両方、サイズ、角、アニメーションとその長さ
- **マウス：** クリック位置の円（色、サイズ、クリック位置からのずれ）、押したボタンの表示、`Ctrl + クリック` などのショートカット
- **一般：** 言語、Windows と同時に起動、初期設定に戻す

ブラジル配列の **Ç** のような配列依存のキーも正しい文字で表示され、AltGr で余分な Ctrl が出ることもありません。キーの取得はアクセント入力（デッドキー）を妨げません。

## 言語

アプリは 15 の言語に対応しています：English, Português (Brasil), Español, Français, Deutsch, Italiano, Nederlands, Polski, Русский, Українська, Türkçe, 日本語, 한국어, 简体中文、Bahasa Indonesia。既定ではシステムの言語に従い、**一般** で変更できます。

## 開発

必要なもの：[Node.js 22+](https://nodejs.org)、[Rust](https://rustup.rs)、Windows では「C++ によるデスクトップ開発」を含む [Visual Studio Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/)。

```bash
npm install
npm run app:dev     # 自動リロード付きでアプリを起動
npm run app:build   # src-tauri/target/release に .msi、-setup.exe、.exe を作成
```

`npm run dev` はブラウザーでインターフェイスだけを開き、キー入力はページ自体がシミュレートします。Rust をコンパイルせずに見た目を調整するときに便利です。

## リリースの公開

1. `package.json`、`src-tauri/Cargo.toml`、`src-tauri/tauri.conf.json` のバージョンを更新します。
2. タグを作成してプッシュします：

```bash
git tag v0.2.0
git push origin v0.2.0
```

GitHub Actions が `.msi`、`-setup.exe`、ポータブル版 `.exe` をビルドしてリリースに添付します。`main` へのプッシュやプルリクエストのたびにもインストーラーがビルドされ、*Actions → 実行 → Artifacts* から入手できます。

## ライセンス

MIT
