# ZhaoHuo Dashi

**English** · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Cross-border product sourcing workbench

**3.8.0** · A desktop tool for one-click cross-platform product sourcing: search the same or alternative goods across multiple procurement and retail sites.

- Search and compare goods across multiple e-commerce and procurement platforms.
- Electron desktop app; platform entries and capabilities are maintained in `src/defaults.json`. Industry-cluster data lives in `src/belts.json`.
- Login sessions are persisted per platform in the local user data directory. If a previous `%APPDATA%/维维找货` directory already exists, it continues to be used so logins and favorites are not lost on upgrade; otherwise data goes to `%APPDATA%/找货大师`.
- 3.8.0 improves the extraction engine (in-page JSON and hidden-window network interception, keeping cards without product links, lazy-load and SPA waits) and only changes search URLs when there is public evidence. See [CHANGELOG-3.8.md](CHANGELOG-3.8.md).

This repository **does not include installers** and **does not claim** that end-to-end tests have passed. Login walls, captchas, and app- or mini-program-only sites are not bypassed. On networks outside mainland China, some domestic sites may only return an empty shell page.

- Electron
- JavaScript

## Screenshots

![Search home with the favorites panel open](docs/screenshots/01-search-favorites.png)

*Search home with the favorites panel open*

![Search results for a thermos](docs/screenshots/02-results.png)

*Search results for a thermos*

![Side-by-side product comparison](docs/screenshots/03-compare.png)

*Side-by-side product comparison*

## Features

- Search and compare goods across multiple e-commerce and procurement platforms.
- Electron desktop app; platform entries and capabilities are maintained in `src/defaults.json`. Industry-cluster data lives in `src/belts.json`.
- Login sessions are persisted per platform in the local user data directory. If a previous `%APPDATA%/维维找货` directory already exists, it continues to be used so logins and favorites are not lost on upgrade; otherwise data goes to `%APPDATA%/找货大师`.
- 3.8.0 improves the extraction engine (in-page JSON and hidden-window network interception, keeping cards without product links, lazy-load and SPA waits) and only changes search URLs when there is public evidence. See [CHANGELOG-3.8.md](CHANGELOG-3.8.md).

## Requirements

- Electron
- JavaScript

## Installation

Source is at the repository root (`package.json` and `src/`).

```bash
npm install
npm start
```

Optional:


## Tech stack

- Electron
- JavaScript

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). Please report security issues privately as described in [SECURITY.md](SECURITY.md), and follow [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) when participating.

## Security

Please report vulnerabilities privately via [GitHub Security Advisories](https://github.com/gatesenman/zhaohuo-dashi/security/advisories/new). Do not open public issues for security reports. See [SECURITY.md](SECURITY.md).

## License

This project is licensed under the MIT license. See the [LICENSE](LICENSE) file for details.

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

