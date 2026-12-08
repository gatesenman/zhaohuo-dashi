# ZhaoHuo Dashi

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · **日本語** · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

越境商品調達作業台

**3.8.0** · ワンクリックで複数プラットフォームの商品調達をするデスクトップツール：同じ商品や代替品を、複数の調達・小売サイトで検索します。

- 複数の E コマースと調達プラットフォームで商品を検索・比較します。
- Electron デスクトップアプリ。プラットフォーム項目と能力は `src/defaults.json` で維持されます。業種クラスタのデータは `src/belts.json` にあります。
- ログインセッションはプラットフォームごとに、ローカルのユーザーデータディレクトリに残されます。以前の `%APPDATA%/维维找货` ディレクトリがある場合は、アップグレード時にログインとお気に入りを失わないようそのまま使います。なければデータは `%APPDATA%/找货大师` に置かれます。
- 3.8.0 は抽出エンジンを改良します（ページ内 JSON と隠しウィンドウのネットワーク傍受、商品リンクのないカードの保持、遅延読み込みと SPA 待ち）。検索 URL は公開の根拠があるときだけ変更します。[CHANGELOG-3.8.md](CHANGELOG-3.8.md) を参照してください。

本リポジトリは**インストーラーを含まず**、エンドツーエンド試験が通ったとは**主張しません**。ログイン壁、キャプチャ、アプリ専用またはミニプログラム専用のサイトは迂回しません。中国本土外のネットワークでは、一部の国内サイトが空のシェルページだけを返すことがあります。

- Electron
- JavaScript

## スクリーンショット

![検索ホーム（お気に入りパネルを開いた状態）](docs/screenshots/01-search-favorites.png)

*検索ホーム（お気に入りパネルを開いた状態）*

![水筒の検索結果](docs/screenshots/02-results.png)

*水筒の検索結果*

![商品のサイドバイサイド比較](docs/screenshots/03-compare.png)

*商品のサイドバイサイド比較*

## 機能

- 複数の EC・調達プラットフォームを横断して商品を検索・比較します。
- Electron デスクトップアプリ。プラットフォーム項目と能力は `src/defaults.json` で維持されます。産業クラスターのデータは `src/belts.json` にあります。
- ログインセッションはプラットフォームごとに、ローカルのユーザーデータディレクトリに残されます。以前の `%APPDATA%/维维找货` ディレクトリがある場合は、アップグレード時にログインとお気に入りを失わないようそのまま使います。なければデータは `%APPDATA%/找货大师` に置かれます。
- 3.8.0 は抽出エンジンを改良します（ページ内 JSON と隠しウィンドウのネットワーク傍受、商品リンクのないカードの保持、遅延読み込みと SPA 待ち）。検索 URL は公開の根拠があるときだけ変更します。[CHANGELOG-3.8.md](CHANGELOG-3.8.md) を参照してください。

## 動作環境

- Electron
- JavaScript

## インストール

ソースはリポジトリのルート（`package.json` と `src/`）にあります。

```bash
npm install
npm start
```

任意：


## 技術スタック

- Electron
- JavaScript

## 貢献

Issue とプルリクエストを歓迎します。詳細は [CONTRIBUTING.md](CONTRIBUTING.md) を参照してください。 [SECURITY.md](SECURITY.md) がある場合は、その手順に従ってセキュリティ問題を非公開で報告し、参加時は [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) を守ってください。

## ライセンス

このリポジトリには LICENSE ファイルがなく、ライセンスは未指定です。

## 版本检查与更新

- **当前版本**：见本仓库 `package.json` / `VERSION` / 应用关于对话框中的版本号。
- **检查最新版**：打开 [GitHub Releases](https://github.com/gatesenman/zhaohuo-dashi/releases/latest)，或在桌面应用中使用 **帮助 → 检查更新…**（若提供）。
- **在线更新**：桌面安装版可从关于/帮助入口下载最新 Release 安装包并打开安装；库与 CLI 请使用对应包管理器或 `git pull` 后按文档重新安装。
- **命令行检查（可选）**：

```bash
curl -s https://api.github.com/repos/gatesenman/zhaohuo-dashi/releases/latest | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('tag_name'), d.get('html_url'))"
```

## 版权说明

Copyright © 2026 gaosichun540（ken · https://x.com/gaosichun540）

