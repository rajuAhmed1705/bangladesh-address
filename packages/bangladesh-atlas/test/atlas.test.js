import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const read = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const geo = read("../../../src/json/bd-geo.json");

for (const [level, count] of [["divisions", 8], ["districts", 64]]) {
  const topology = read(`../data/${level}.topo.json`);
  const svg = read(`../data/${level}.svg.json`);
  const shapes = topology.objects[level].geometries;
  const codes = geo[level].map((unit) => unit.bbsCode).sort();

  test(`${level}: one shape for every code in the main package`, () => {
    assert.equal(shapes.length, count);
    assert.deepEqual(shapes.map((shape) => shape.properties.code), codes);
    assert.deepEqual(svg.shapes.map((shape) => shape.code), codes);
  });

  test(`${level}: a shape has only its code and the code of its parent`, () => {
    for (const { properties } of shapes) {
      const { code } = properties;
      assert.deepEqual(properties, level === "districts" ? { code, parent: code.slice(0, 4) } : { code });
    }
  });

  test(`${level}: every shape has lines, and they exist`, () => {
    for (const shape of shapes) {
      const arcs = shape.arcs.flat(Infinity);
      assert.ok(arcs.length > 0);
      for (const arc of arcs) assert.ok(topology.arcs[arc < 0 ? ~arc : arc]);
    }
  });

  test(`${level}: the SVG paths are valid and inside the viewBox`, () => {
    const [, , width, height] = svg.viewBox.split(" ").map(Number);
    for (const { path } of svg.shapes) {
      assert.match(path, /^(M[\d.]+,[\d.]+(L[\d.]+,[\d.]+)*Z)+$/);
      for (const [, x, y] of path.matchAll(/([\d.]+),([\d.]+)/g)) {
        assert.ok(+x <= width && +y <= height);
      }
    }
  });

  test(`${level}: the files stay small`, () => {
    for (const file of [`${level}.topo.json`, `${level}.svg.json`]) {
      assert.ok(readFileSync(new URL(`../data/${file}`, import.meta.url)).length < 80_000, file);
    }
  });
}

test("the islands are still there", () => {
  const { objects } = read("../data/districts.topo.json");
  const polygonsOf = (code) => {
    const shape = objects.districts.geometries.find((s) => s.properties.code === code);
    return shape.type === "MultiPolygon" ? shape.arcs.length : 1;
  };
  // Bhola, Cox's Bazar (with Saint Martin's) and Noakhali have many islands
  for (const code of ["BD1009", "BD2022", "BD2075"]) assert.ok(polygonsOf(code) > 5, code);
});
