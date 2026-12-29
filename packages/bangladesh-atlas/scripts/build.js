// Downloads the boundaries from HDX, simplifies them and writes the files in data/.
// Run: npm run build
// With a file that is already downloaded: npm run build -- path/to/bgd_admin_boundaries.geojson.zip

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { unzipSync } from "fflate";
import mapshaper from "mapshaper";

const SOURCE_URL =
  "https://data.humdata.org/dataset/401d3fae-4262-48c9-891f-461fd776d49b/resource/c7c505f3-2090-4bb8-9820-ba512bf63981/download/bgd_admin_boundaries.geojson.zip";
// The URL always gives the newest version. This is the version of 18 December 2026.
const SOURCE_SHA256 = "3eb857e41ea4646020d018bb0d4d81d9200541acc672407230cdfa45f326c050";

const DETAIL_METRES = 1000;
// The source has specks of a few square metres. A real island is larger than one hectare.
const MIN_ISLAND_M2 = 10_000;
const SVG_WIDTH = 1000;

const readSource = async () => {
  const local = process.argv[2];
  if (local) return readFileSync(local);
  const response = await fetch(SOURCE_URL);
  if (!response.ok) throw new Error(`Download failed: ${response.status} ${response.statusText}`);
  return Buffer.from(await response.arrayBuffer());
};

const source = await readSource();
const sha256 = createHash("sha256").update(source).digest("hex");
if (sha256 !== SOURCE_SHA256) {
  throw new Error(
    `The source file is not the expected version, so nothing was written.\n` +
      `Expected ${SOURCE_SHA256}\nGot      ${sha256}\n` +
      `Check what changed on https://data.humdata.org/dataset/cod-ab-bgd (also the code fields), then update SOURCE_SHA256.`
  );
}
const districts = Buffer.from(
  unzipSync(source, { filter: (file) => file.name === "bgd_admin2.geojson" })["bgd_admin2.geojson"]
);

// The codes of the main package (bbsCode) are in the srcid fields. The pcode
// fields have other codes since December 2026.
//
// keep-shapes protects one polygon per shape, so -explode first makes every
// island a shape of its own. The divisions are made from the simplified
// districts, so the borders of the two maps are the same lines.
const output = await mapshaper.applyCommands(
  [
    "-i source.json name=districts",
    "-explode",
    `-filter 'this.area >= ${MIN_ISLAND_M2}'`,
    `-simplify interval=${DETAIL_METRES} keep-shapes`,
    "-each 'code = adm2_srcid, parent = adm1_srcid'",
    "-dissolve2 code copy-fields=parent",
    "-sort code",
    "-dissolve2 parent + name=divisions",
    "-each 'code = parent, delete parent' target=divisions",
    "-sort code target=divisions",
    "-o districts.topo.json target=districts format=topojson quantization=10000",
    "-o divisions.topo.json target=divisions format=topojson quantization=10000",
    "-o districts.geojson target=districts",
    "-o divisions.geojson target=divisions",
  ].join(" "),
  { "source.json": districts }
);

// The size of the drawing is the same for both levels, so they fit on each other
const districtShapes = JSON.parse(output["districts.geojson"]).features;
const points = districtShapes.flatMap((feature) => feature.geometry.coordinates.flat(feature.geometry.type === "MultiPolygon" ? 2 : 1));
const range = (axis) => points.reduce(([min, max], p) => [Math.min(min, p[axis]), Math.max(max, p[axis])], [Infinity, -Infinity]);
const [west, east] = range(0);
const [south, north] = range(1);
const scale = SVG_WIDTH / (east - west);
// One degree of latitude is longer than one of longitude. The middle of the map sets the ratio.
const stretch = 1 / Math.cos((((south + north) / 2) * Math.PI) / 180);

const toPath = ({ type, coordinates }) =>
  (type === "MultiPolygon" ? coordinates.flat() : coordinates)
    .map((ring) => {
      const steps = ring
        .slice(0, -1)
        .map(([lng, lat]) => `${+((lng - west) * scale).toFixed(1)},${+((north - lat) * scale * stretch).toFixed(1)}`)
        .filter((point, i, all) => point !== all[i - 1]);
      return `M${steps.join("L")}Z`;
    })
    .join("");

const toSvg = (geojson) => ({
  viewBox: `0 0 ${SVG_WIDTH} ${Math.ceil((north - south) * scale * stretch)}`,
  shapes: JSON.parse(geojson).features.map(({ properties, geometry }) => ({ code: properties.code, path: toPath(geometry) })),
});

const files = {
  "divisions.topo.json": output["divisions.topo.json"],
  "districts.topo.json": output["districts.topo.json"],
  "divisions.svg.json": JSON.stringify(toSvg(output["divisions.geojson"])),
  "districts.svg.json": JSON.stringify(toSvg(output["districts.geojson"])),
};
const target = new URL("../data/", import.meta.url);
mkdirSync(target, { recursive: true });
for (const [name, content] of Object.entries(files)) {
  writeFileSync(new URL(name, target), content);
  const kb = (bytes) => `${(bytes / 1000).toFixed(1)} KB`;
  console.log(`${name}: ${kb(content.length)}, gzipped ${kb(gzipSync(content).length)}`);
}
