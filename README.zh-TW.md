# 找貨大師

[English](README.md) · [简体中文](README.zh-CN.md) · **繁體中文** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

找貨大師 — 跨境選品與跨平臺找貨工具

**3.8.0** · 跨電商平臺一鍵找貨桌面工具：在多個採購與零售平臺上搜尋同款或替代貨源。

- 在多個電商 / 採購平臺之間切換搜尋與比對。
- Electron 桌面應用，平臺配置與能力在 `src/defaults.json` 中維護；產業帶資料在 `src/belts.json`。
- 各平臺登入會話分開持久化，資料保存在本機使用者目錄。若已有舊版 `%APPDATA%/維維找貨`，會繼續沿用（升級後登入與收藏不丟），否則使用 `%APPDATA%/找貨大師`。
- 3.8.0 增強了提取引擎（頁面 JSON / 隱藏窗口網路攔截、無連結卡片保留、懶載入與 SPA 等待），並僅在有公開證據時修正搜尋 URL。詳見 [CHANGELOG-3.8.md](CHANGELOG-3.8.md)。

本倉庫**不包含安裝包**，也**不聲稱**端到端測試已通過。登入牆、驗證碼或純 App / 小程序站點不會被繞過；海外網路下部分國內站點可能只能拿到空殼頁面。

- Electron
- JavaScript

源碼在倉庫根目錄（`package.json` 與 `src/`）。

```bash
npm install
npm start
```

可選：

```bash
node tools/extract-unit-test.js

npm run dist:win      # Windows 安裝包與便攜版
npm run dist:linux    # Linux AppImage
```

`appId` 保持 `com.weiwei.zhaohuo`，以便覆蓋安裝 / 解除安裝識別。產業帶相關筆記見倉庫根目錄 `產業帶研究.md`。

- [3.8.0 更新說明](CHANGELOG-3.8.md)
- [產業帶研究](产业带研究.md)

歡迎通過 Issue 和 Pull Request 參與，詳見 [CONTRIBUTING.md](CONTRIBUTING.md)。安全問題請按 [SECURITY.md](SECURITY.md) 私下報告。參與時請遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

本專案使用 MIT 授權條款。詳見 [LICENSE](LICENSE) 檔案。

## 介面截圖

![搜尋首頁與收藏面板](docs/screenshots/01-search-favorites.png)

*搜尋首頁與收藏面板*

![保溫杯搜尋結果](docs/screenshots/02-results.png)

*保溫杯搜尋結果*

![商品對比](docs/screenshots/03-compare.png)

*商品對比*

## 功能特色

- 在多個電商 / 採購平臺之間切換搜尋與比對。
- Electron 桌面應用，平臺配置與能力在 `src/defaults.json` 中維護；產業帶資料在 `src/belts.json`。
- 各平臺登入會話分開持久化，資料保存在本機使用者目錄。若已有舊版 `%APPDATA%/維維找貨`，會繼續沿用（升級後登入與收藏不丟），否則使用 `%APPDATA%/找貨大師`。
- 3.8.0 增強了提取引擎（頁面 JSON / 隱藏窗口網路攔截、無連結卡片保留、懶載入與 SPA 等待），並僅在有公開證據時修正搜尋 URL。詳見 [CHANGELOG-3.8.md](CHANGELOG-3.8.md)。

## 執行環境

- Electron
- JavaScript

## 安裝

源碼在倉庫根目錄（`package.json` 與 `src/`）。

```bash
npm install
npm start
```

可選：


## 技術棧

- Electron
- JavaScript

## 貢獻

歡迎透過 Issue 和 Pull Request 參與，詳見 [CONTRIBUTING.md](CONTRIBUTING.md)。安全問題請按 [SECURITY.md](SECURITY.md) 私下回報。參與時請遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全性

請透過 [GitHub Security Advisories](https://github.com/gatesenman/zhaohuo-dashi/security/advisories/new) 私下回報安全漏洞，不要在公開 Issue 中回報。詳見 [SECURITY.md](SECURITY.md)。

## 授權條款

本專案使用 MIT 授權條款。詳見 [LICENSE](LICENSE) 檔案。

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

