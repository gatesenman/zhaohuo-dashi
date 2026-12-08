# 找货大师

[English](README.md) · **简体中文** · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

找货大师 — 跨境选品与跨平台找货工具

**3.8.0** · 跨电商平台一键找货桌面工具：在多个采购与零售平台上搜索同款或替代货源。

- 在多个电商 / 采购平台之间切换搜索与比对。
- Electron 桌面应用，平台配置与能力在 `src/defaults.json` 中维护；产业带数据在 `src/belts.json`。
- 各平台登录会话分开持久化，数据保存在本机用户目录。若已有旧版 `%APPDATA%/维维找货`，会继续沿用（升级后登录与收藏不丢），否则使用 `%APPDATA%/找货大师`。
- 3.8.0 增强了提取引擎（页面 JSON / 隐藏窗口网络拦截、无链接卡片保留、懒加载与 SPA 等待），并仅在有公开证据时修正搜索 URL。详见 [CHANGELOG-3.8.md](CHANGELOG-3.8.md)。

本仓库**不包含安装包**，也**不声称**端到端测试已通过。登录墙、验证码或纯 App / 小程序站点不会被绕过；海外网络下部分国内站点可能只能拿到空壳页面。

- Electron
- JavaScript

源码在仓库根目录（`package.json` 与 `src/`）。

```bash
npm install
npm start
```

可选：

```bash
node tools/extract-unit-test.js

npm run dist:win      # Windows 安装包与便携版
npm run dist:linux    # Linux AppImage
```

`appId` 保持 `com.weiwei.zhaohuo`，以便覆盖安装 / 卸载识别。产业带相关笔记见仓库根目录 `产业带研究.md`。

- [3.8.0 更新说明](CHANGELOG-3.8.md)
- [产业带研究](产业带研究.md)

欢迎通过 Issue 和 Pull Request 参与，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。安全问题请按 [SECURITY.md](SECURITY.md) 私下报告。参与时请遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

本项目使用 MIT 许可证。详见 [LICENSE](LICENSE) 文件。

## 界面截图

![搜索首页与收藏面板](docs/screenshots/01-search-favorites.png)

*搜索首页与收藏面板*

![保温杯搜索结果](docs/screenshots/02-results.png)

*保温杯搜索结果*

![商品对比](docs/screenshots/03-compare.png)

*商品对比*

## 功能特性

- 在多个电商 / 采购平台之间切换搜索与比对。
- Electron 桌面应用，平台配置与能力在 `src/defaults.json` 中维护；产业带数据在 `src/belts.json`。
- 各平台登录会话分开持久化，数据保存在本机用户目录。若已有旧版 `%APPDATA%/维维找货`，会继续沿用（升级后登录与收藏不丢），否则使用 `%APPDATA%/找货大师`。
- 3.8.0 增强了提取引擎（页面 JSON / 隐藏窗口网络拦截、无链接卡片保留、懒加载与 SPA 等待），并仅在有公开证据时修正搜索 URL。详见 [CHANGELOG-3.8.md](CHANGELOG-3.8.md)。

## 运行环境

- Electron
- JavaScript

## 安装

源码在仓库根目录（`package.json` 与 `src/`）。

```bash
npm install
npm start
```

可选：


## 技术栈

- Electron
- JavaScript

## 贡献

欢迎通过 Issue 和 Pull Request 参与，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。安全问题请按 [SECURITY.md](SECURITY.md) 私下报告。参与时请遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全

请通过 [GitHub Security Advisories](https://github.com/gatesenman/zhaohuo-dashi/security/advisories/new) 私下报告安全漏洞，不要在公开 Issue 中报告。详见 [SECURITY.md](SECURITY.md)。

## 许可证

本项目使用 MIT 许可证。详见 [LICENSE](LICENSE) 文件。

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

