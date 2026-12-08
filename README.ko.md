# ZhaoHuo Dashi

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · **한국어** · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

국경 간 상품 소싱 작업대

**3.8.0** · 한 번의 클릭으로 여러 플랫폼에서 상품을 조달하는 데스크톱 도구: 여러 조달·소매 사이트에서 같은 상품이나 대체품을 검색합니다.

- 여러 전자상거래와 조달 플랫폼에서 상품을 검색하고 비교합니다.
- Electron 데스크톱 앱. 플랫폼 항목과 능력은 `src/defaults.json`에서 유지됩니다. 업종 클러스터 데이터는 `src/belts.json`에 있습니다.
- 로그인 세션은 플랫폼별로 로컬 사용자 데이터 디렉터리에 유지됩니다. 이전 `%APPDATA%/维维找货` 디렉터리가 이미 있으면 업그레이드 시 로그인과 즐겨찾기가 사라지지 않도록 계속 사용합니다. 그렇지 않으면 데이터는 `%APPDATA%/找货大师`로 갑니다.
- 3.8.0은 추출 엔진을 개선합니다(페이지 안 JSON과 숨은 창의 네트워크 가로채기, 상품 링크가 없는 카드 유지, 지연 로드와 SPA 대기). 검색 URL은 공개 근거가 있을 때만 바꿉니다. [CHANGELOG-3.8.md](CHANGELOG-3.8.md)를 보세요.

이 저장소는 **설치 프로그램을 포함하지 않으며**, 종단 간 테스트가 통과했다고 **주장하지 않습니다**. 로그인 벽, 캡차, 앱 전용 또는 미니프로그램 전용 사이트는 우회하지 않습니다. 중국 본토 밖의 네트워크에서는 일부 국내 사이트가 빈 셸 페이지만 반환할 수 있습니다.

- Electron
- JavaScript

## 스크린샷

![검색 홈과 열린 즐겨찾기 패널](docs/screenshots/01-search-favorites.png)

*검색 홈과 열린 즐겨찾기 패널*

![보온병 검색 결과](docs/screenshots/02-results.png)

*보온병 검색 결과*

![상품 나란히 비교](docs/screenshots/03-compare.png)

*상품 나란히 비교*

## 기능

- 여러 전자상거래·조달 플랫폼에서 상품을 검색하고 비교합니다.
- Electron 데스크톱 앱. 플랫폼 항목과 능력은 `src/defaults.json`에서 유지됩니다. 산업 클러스터 데이터는 `src/belts.json`에 있습니다.
- 로그인 세션은 플랫폼별로 로컬 사용자 데이터 디렉터리에 유지됩니다. 이전 `%APPDATA%/维维找货` 디렉터리가 이미 있으면 업그레이드 시 로그인과 즐겨찾기가 사라지지 않도록 계속 사용합니다. 그렇지 않으면 데이터는 `%APPDATA%/找货大师`로 갑니다.
- 3.8.0은 추출 엔진을 개선합니다(페이지 안 JSON과 숨은 창의 네트워크 가로채기, 상품 링크가 없는 카드 유지, 지연 로드와 SPA 대기). 검색 URL은 공개 근거가 있을 때만 바꿉니다. [CHANGELOG-3.8.md](CHANGELOG-3.8.md)를 보세요.

## 요구 사항

- Electron
- JavaScript

## 설치

소스는 저장소 루트(`package.json`과 `src/`)에 있습니다.

```bash
npm install
npm start
```

선택:


## 기술 스택

- Electron
- JavaScript

## 기여

이슈와 풀 리퀘스트를 환영합니다. 자세한 내용은 [CONTRIBUTING.md](CONTRIBUTING.md)를 참고하세요. [SECURITY.md](SECURITY.md)가 있으면 그 안내에 따라 보안 문제를 비공개로 보고하고, 참여 시 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)를 지켜 주세요.

## 라이선스

이 저장소에는 LICENSE 파일이 없어 라이선스가 지정되지 않았습니다.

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

