# ZhaoHuo Dashi

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · **Français** · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Banc de travail d'approvisionnement de produits transfrontaliers

**3.8.0** · Un outil de bureau pour l'approvisionnement transplateforme de produits en un clic : recherchez les mêmes marchandises ou des alternatives sur plusieurs sites d'achat et de vente au détail.

- Recherchez et comparez des marchandises sur plusieurs plateformes de commerce électronique et d'approvisionnement.
- Application de bureau Electron ; les entrées et capacités des plateformes sont maintenues dans `src/defaults.json`. Les données de grappes sectorielles vivent dans `src/belts.json`.
- Les sessions de connexion sont conservées par plateforme dans le répertoire local de données utilisateur. Si un répertoire `%APPDATA%/维维找货` précédent existe déjà, il continue d'être utilisé pour ne pas perdre les connexions ni les favoris lors d'une mise à jour ; sinon les données vont dans `%APPDATA%/找货大师`.
- 3.8.0 améliore le moteur d'extraction (JSON dans la page et interception réseau dans une fenêtre cachée, conservation des cartes sans lien de produit, attentes de chargement différé et de SPA) et ne change les URL de recherche que lorsqu'il existe une preuve publique. Voir [CHANGELOG-3.8.md](CHANGELOG-3.8.md).

Ce dépôt **ne contient pas d'installeurs** et **n'affirme pas** que des tests de bout en bout aient réussi. Les murs de connexion, captchas et sites réservés à une application ou à un mini-programme ne sont pas contournés. Sur des réseaux hors de la Chine continentale, certains sites nationaux peuvent ne renvoyer qu'une page enveloppe vide.

- Electron
- JavaScript

## Captures d'écran

![Accueil de recherche avec le panneau des favoris ouvert](docs/screenshots/01-search-favorites.png)

*Accueil de recherche avec le panneau des favoris ouvert*

![Résultats de recherche pour une bouteille isotherme](docs/screenshots/02-results.png)

*Résultats de recherche pour une bouteille isotherme*

![Comparaison de produits côte à côte](docs/screenshots/03-compare.png)

*Comparaison de produits côte à côte*

## Fonctionnalités

- Recherchez et comparez des marchandises sur plusieurs plateformes de commerce et d'approvisionnement.
- Application bureau Electron ; les entrées de plateforme et les capacités sont maintenues dans `src/defaults.json`. Les données de grappes industrielles vivent dans `src/belts.json`.
- Les sessions de connexion sont conservées par plateforme dans le répertoire local de données utilisateur. Si un répertoire `%APPDATA%/维维找货` précédent existe déjà, il continue d'être utilisé pour ne pas perdre les connexions ni les favoris lors d'une mise à jour ; sinon les données vont dans `%APPDATA%/找货大师`.
- 3.8.0 améliore le moteur d'extraction (JSON dans la page et interception réseau dans une fenêtre cachée, conservation des cartes sans lien de produit, attentes de chargement différé et de SPA) et ne change les URL de recherche que lorsqu'il existe une preuve publique. Voir [CHANGELOG-3.8.md](CHANGELOG-3.8.md).

## Prérequis

- Electron
- JavaScript

## Installation

Les sources sont à la racine du dépôt (`package.json` et `src/`).

```bash
npm install
npm start
```

Facultatif :


## Pile technique

- Electron
- JavaScript

## Contribution

Les issues et les pull requests sont les bienvenues. Voir [CONTRIBUTING.md](CONTRIBUTING.md). Si [SECURITY.md](SECURITY.md) existe, signalez les problèmes de sécurité en privé selon ce document, et respectez [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) lorsque vous participez.

## Licence

Ce dépôt n'inclut pas de fichier LICENSE ; la licence n'est donc pas spécifiée.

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

