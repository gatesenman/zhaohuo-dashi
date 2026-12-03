# ZhaoHuo Dashi

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · **Português** · [Русский](README.ru.md)

Bancada de aprovisionamento de produtos transfronteiriços

**3.8.0** · Uma ferramenta de ambiente de trabalho para o aprovisionamento transplataforma de produtos com um clique: pesquise os mesmos bens ou alternativas em vários sítios de compras e de retalho.

- Pesquise e compare bens em várias plataformas de comércio eletrónico e de aprovisionamento.
- Aplicação de ambiente de trabalho Electron; as entradas e capacidades das plataformas são mantidas em `src/defaults.json`. Os dados de agrupamentos setoriais vivem em `src/belts.json`.
- As sessões de início são mantidas por plataforma no diretório local de dados do utilizador. Se já existir um diretório `%APPDATA%/维维找货` anterior, continua a ser usado para não perder inícios de sessão nem favoritos na atualização; caso contrário os dados vão para `%APPDATA%/找货大师`.
- A 3.8.0 melhora o motor de extração (JSON na página e interceção de rede numa janela oculta, conservação de cartões sem ligações de produto, esperas de carregamento preguiçoso e SPA) e só altera os URL de pesquisa quando há evidência pública. Ver [CHANGELOG-3.8.md](CHANGELOG-3.8.md).

Este repositório **não inclui instaladores** e **não afirma** que os testes de ponta a ponta tenham passado. Muros de início de sessão, captchas e sítios só de aplicação ou de miniprograma não são contornados. Em redes fora da China continental, alguns sítios nacionais podem devolver apenas uma página invólucro vazia.

- Electron
- JavaScript

## Capturas de ecrã

![Início da pesquisa com o painel de favoritos aberto](docs/screenshots/01-search-favorites.png)

*Início da pesquisa com o painel de favoritos aberto*

![Resultados da pesquisa de um termo](docs/screenshots/02-results.png)

*Resultados da pesquisa de um termo*

![Comparação de produtos lado a lado](docs/screenshots/03-compare.png)

*Comparação de produtos lado a lado*

## Funcionalidades

- Pesquise e compare produtos em várias plataformas de comércio eletrónico e de aprovisionamento.
- Aplicação de ambiente de trabalho Electron; as entradas de plataforma e as capacidades são mantidas em `src/defaults.json`. Os dados de agrupamentos industriais vivem em `src/belts.json`.
- As sessões de início são mantidas por plataforma no diretório local de dados do utilizador. Se já existir um diretório `%APPDATA%/维维找货` anterior, continua a ser usado para não perder inícios de sessão nem favoritos na atualização; caso contrário os dados vão para `%APPDATA%/找货大师`.
- A 3.8.0 melhora o motor de extração (JSON na página e interceção de rede numa janela oculta, conservação de cartões sem ligações de produto, esperas de carregamento preguiçoso e SPA) e só altera os URL de pesquisa quando há evidência pública. Ver [CHANGELOG-3.8.md](CHANGELOG-3.8.md).

## Requisitos

- Electron
- JavaScript

## Instalação

O código está na raiz do repositório (`package.json` e `src/`).

```bash
npm install
npm start
```

Opcional:

```bash

## Stack tecnológica

- Electron
- JavaScript

## Contribuir

Issues e pull requests são bem-vindos. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Se existir [SECURITY.md](SECURITY.md), reporte problemas de segurança em privado conforme esse ficheiro, e siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) ao participar.

## Licença

Este repositório não inclui um ficheiro LICENSE, pelo que a licença não está especificada.
