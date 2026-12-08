# ZhaoHuo Dashi

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · **Deutsch** · [Português](README.pt.md) · [Русский](README.ru.md)

Werkbank für grenzüberschreitende Produktbeschaffung

**3.8.0** · Ein Desktop-Werkzeug für die plattformübergreifende Produktbeschaffung mit einem Klick: suchen Sie dieselben oder alternative Waren auf mehreren Beschaffungs- und Einzelhandels-Sites.

- Suchen und vergleichen Sie Waren auf mehreren E-Commerce- und Beschaffungsplattformen.
- Electron-Desktop-App; Plattformeinträge und Fähigkeiten werden in `src/defaults.json` gepflegt. Branchen-Clusterdaten liegen in `src/belts.json`.
- Anmeldesitzungen bleiben je Plattform im lokalen Benutzerdatenverzeichnis erhalten. Existiert bereits ein früheres Verzeichnis `%APPDATA%/维维找货`, wird es weiterverwendet, damit Anmeldungen und Favoriten beim Upgrade nicht verloren gehen; andernfalls liegen Daten unter `%APPDATA%/找货大师`.
- 3.8.0 verbessert die Extraktions-Engine (JSON in der Seite und Netzabfangen in einem versteckten Fenster, Beibehalten von Karten ohne Produktlinks, Wartezeiten für verzögertes Laden und SPA) und ändert Such-URLs nur, wenn es öffentliche Belege gibt. Siehe [CHANGELOG-3.8.md](CHANGELOG-3.8.md).

Dieses Repository **enthält keine Installer** und **behauptet nicht**, dass Ende-zu-Ende-Tests bestanden hätten. Anmeldewände, Captchas und nur in einer App oder einem Miniprogramm verfügbare Sites werden nicht umgangen. In Netzen außerhalb des chinesischen Festlands können einige inländische Sites nur eine leere Hüllenseite zurückgeben.

- Electron
- JavaScript

## Screenshots

![Suchstartseite mit geöffnetem Favoritenbereich](docs/screenshots/01-search-favorites.png)

*Suchstartseite mit geöffnetem Favoritenbereich*

![Suchergebnisse für eine Thermosflasche](docs/screenshots/02-results.png)

*Suchergebnisse für eine Thermosflasche*

![Produktvergleich nebeneinander](docs/screenshots/03-compare.png)

*Produktvergleich nebeneinander*

## Funktionen

- Suchen und vergleichen Sie Waren über mehrere E-Commerce- und Beschaffungsplattformen hinweg.
- Electron-Desktop-App; Plattformeinträge und Fähigkeiten werden in `src/defaults.json` gepflegt. Daten zu Industrieclustern liegen in `src/belts.json`.
- Anmeldesitzungen bleiben je Plattform im lokalen Benutzerdatenverzeichnis erhalten. Existiert bereits ein früheres Verzeichnis `%APPDATA%/维维找货`, wird es weiterverwendet, damit Anmeldungen und Favoriten beim Upgrade nicht verloren gehen; andernfalls liegen Daten unter `%APPDATA%/找货大师`.
- 3.8.0 verbessert die Extraktions-Engine (JSON in der Seite und Netzabfangen in einem versteckten Fenster, Beibehalten von Karten ohne Produktlinks, Wartezeiten für verzögertes Laden und SPA) und ändert Such-URLs nur, wenn es öffentliche Belege gibt. Siehe [CHANGELOG-3.8.md](CHANGELOG-3.8.md).

## Voraussetzungen

- Electron
- JavaScript

## Installation

Der Quellcode liegt im Wurzelverzeichnis des Repositories (`package.json` und `src/`).

```bash
npm install
npm start
```

Optional:


## Technik

- Electron
- JavaScript

## Mitwirken

Issues und Pull Requests sind willkommen. Siehe [CONTRIBUTING.md](CONTRIBUTING.md). Falls [SECURITY.md](SECURITY.md) vorhanden ist, melden Sie Sicherheitsprobleme vertraulich gemäß dieser Datei, und halten Sie sich beim Mitwirken an [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Lizenz

Dieses Repository enthält keine LICENSE-Datei; die Lizenz ist daher nicht angegeben.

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

