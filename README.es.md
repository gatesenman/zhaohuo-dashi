# ZhaoHuo Dashi

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Español** · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Banco de trabajo de aprovisionamiento de productos transfronterizos

**3.8.0** · Una herramienta de escritorio para el aprovisionamiento de productos entre plataformas con un clic: busque los mismos bienes u otros alternativos en varios sitios de compras y venta al por menor.

- Busque y compare bienes en varias plataformas de comercio electrónico y de aprovisionamiento.
- Aplicación de escritorio Electron; las entradas y capacidades de las plataformas se mantienen en `src/defaults.json`. Los datos de agrupaciones sectoriales viven en `src/belts.json`.
- Las sesiones de inicio se conservan por plataforma en el directorio local de datos de usuario. Si ya existe un directorio `%APPDATA%/维维找货` anterior, se sigue usando para no perder inicios de sesión ni favoritos al actualizar; de lo contrario los datos van a `%APPDATA%/找货大师`.
- 3.8.0 mejora el motor de extracción (JSON en la página e interceptación de red en una ventana oculta, conservación de tarjetas sin enlaces de producto, esperas de carga diferida y SPA) y solo cambia las URL de búsqueda cuando hay evidencia pública. Véase [CHANGELOG-3.8.md](CHANGELOG-3.8.md).

Este repositorio **no incluye instaladores** y **no afirma** que las pruebas de extremo a extremo hayan pasado. No se evaden muros de inicio de sesión, captchas ni sitios solo de aplicación o miniprograma. En redes fuera de la China continental, algunos sitios nacionales pueden devolver solo una página envoltorio vacía.

- Electron
- JavaScript

## Capturas de pantalla

![Inicio de búsqueda con el panel de favoritos abierto](docs/screenshots/01-search-favorites.png)

*Inicio de búsqueda con el panel de favoritos abierto*

![Resultados de búsqueda de un termo](docs/screenshots/02-results.png)

*Resultados de búsqueda de un termo*

![Comparación de productos lado a lado](docs/screenshots/03-compare.png)

*Comparación de productos lado a lado*

## Funciones

- Busque y compare productos en varias plataformas de comercio electrónico y de compras.
- Aplicación de escritorio Electron; las entradas de plataforma y las capacidades se mantienen en `src/defaults.json`. Los datos de clústeres industriales viven en `src/belts.json`.
- Las sesiones de inicio se conservan por plataforma en el directorio local de datos de usuario. Si ya existe un directorio `%APPDATA%/维维找货` anterior, se sigue usando para no perder inicios de sesión ni favoritos al actualizar; de lo contrario los datos van a `%APPDATA%/找货大师`.
- 3.8.0 mejora el motor de extracción (JSON en la página e interceptación de red en una ventana oculta, conservación de tarjetas sin enlaces de producto, esperas de carga diferida y SPA) y solo cambia las URL de búsqueda cuando hay evidencia pública. Véase [CHANGELOG-3.8.md](CHANGELOG-3.8.md).

## Requisitos

- Electron
- JavaScript

## Instalación

El código está en la raíz del repositorio (`package.json` y `src/`).

```bash
npm install
npm start
```

Opcional:

```bash

## Stack tecnológico

- Electron
- JavaScript

## Contribuir

Se aceptan incidencias y solicitudes de incorporación. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Si existe [SECURITY.md](SECURITY.md), informe los problemas de seguridad en privado según ese documento, y siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) al participar.

## Licencia

Este repositorio no incluye un archivo LICENSE, por lo que la licencia no está especificada.
