# Bangladesh Atlas

Simplified maps of the 8 divisions and 64 districts of Bangladesh, small enough for the web. Draw a map and colour it with your own numbers, without a map server.

**The boundaries are simplified. They are not an authoritative statement of any boundary.**

| File | What it is | Size | Gzipped |
|---|---|---|---|
| `data/divisions.topo.json` | TopoJSON, object `divisions` | 31 KB | 11 KB |
| `data/districts.topo.json` | TopoJSON, object `districts` | 51 KB | 17 KB |
| `data/divisions.svg.json` | SVG paths | 40 KB | 15 KB |
| `data/districts.svg.json` | SVG paths | 71 KB | 25 KB |

There are no names in these files. Each shape has the official code of its unit (`BD3026`), and a district in the TopoJSON file also has the code of its division (`parent`). The codes are the `bbsCode` values in `bd-geo.json` of [`@bangladeshi/bangladesh-address`](https://github.com/rajuAhmed1705/bangladesh-address), which has the names in English and Bengali.

## Draw a map without a library

The SVG files are plain data: `{ viewBox, shapes: [{ code, path }] }`. Both levels use the same drawing size, so the divisions fit on top of the districts.

```js
const { viewBox, shapes } = districts // data/districts.svg.json
const svg = `<svg viewBox="${viewBox}">${shapes
  .map(({ code, path }) => `<path d="${path}" fill="${colorOf(code)}"/>`)
  .join('')}</svg>`
```

[example/index.html](example/index.html) colours the 64 districts by population. To see it, serve the root of the repository (for example with `npx serve`) and open `/packages/bangladesh-atlas/example/`.

## Build the files

The files in `data/` are generated. Do not edit them by hand.

```bash
npm ci
npm run build
npm test
```

The build needs Node 20.11 or newer. It downloads the source (25 MB) and simplifies it to about 1 km with [mapshaper](https://github.com/mbloch/mapshaper). Islands are kept: only polygons smaller than one hectare are removed, and an island very close to the shore can become part of it. The build stops when the source file has changed, so that a new version is checked before it is used.

## Source and licence

Bangladesh Bureau of Statistics (BBS) via UN OCHA / HDX: [Bangladesh - Subnational Administrative Boundaries (COD-AB)](https://data.humdata.org/dataset/cod-ab-bgd), version of 18 December 2026, licensed under [CC BY-IGO](https://creativecommons.org/licenses/by/3.0/igo/legalcode). See [LICENSE-DATA](LICENSE-DATA). Keep the credit when you pass the files on.
