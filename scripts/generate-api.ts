/**
 * Script to generate the static JSON API from the JSON data
 * Run: npm run generate:api
 * Output: api/v1/ (generated, not committed)
 */

import * as fs from "fs";
import * as path from "path";

interface GeoPoint {
  bbsCode?: string;
  lat?: number;
  lng?: number;
}
interface GeoData {
  divisions: (GeoPoint & { name: string })[];
  districts: (GeoPoint & { name: string })[];
  upazilas: (GeoPoint & { upazila: string; district: string })[];
}
interface Unit {
  code?: string;
  name: string;
  nameBn: string;
  lat?: number;
  lng?: number;
}

const ROOT = path.join(__dirname, "..");
const OUTPUT = path.join(ROOT, "api/v1");
const HDX_LICENCE = "https://creativecommons.org/licenses/by/3.0/igo/legalcode";

const readJson = <T>(file: string): T => JSON.parse(fs.readFileSync(path.join(ROOT, file), "utf-8"));

const toUnit = (name: string, nameBn: string | undefined, geo: GeoPoint | undefined): Unit => {
  if (!nameBn || !geo) {
    throw new Error(`${name}: no ${nameBn ? "row in bd-geo.json" : "Bengali name"}`);
  }
  // A unit without an official code yet has no code and no coordinates.
  return geo.bbsCode
    ? { code: geo.bbsCode, name, nameBn, lat: geo.lat, lng: geo.lng }
    : { name, nameBn };
};

const toRef = ({ code, name, nameBn }: Unit): Unit => ({ code, name, nameBn });

const buildSchema = (): object => {
  const text = { type: "string", minLength: 1 };
  const code = (digits: number): object => ({ type: "string", pattern: `^BD\\d{${digits}}$` });
  const listOf = (name: string): object => ({ type: "array", items: { $ref: `#/definitions/${name}` } });
  const record = (properties: Record<string, object>, optional: string[] = []): object => ({
    type: "object",
    properties,
    required: Object.keys(properties).filter((key) => !optional.includes(key)),
    additionalProperties: false,
  });
  const ref = (digits: number): Record<string, object> => ({ code: code(digits), name: text, nameBn: text });
  const unit = (digits: number): Record<string, object> => ({
    ...ref(digits),
    lat: { type: "number", minimum: 20, maximum: 27 },
    lng: { type: "number", minimum: 88, maximum: 93 },
  });
  const count = { type: "integer", minimum: 1 };

  return {
    $schema: "http://json-schema.org/draft-07/schema#",
    title: "Bangladesh Address static JSON API, v1",
    definitions: {
      DivisionList: listOf("DivisionSummary"),
      Division: record({ ...unit(2), districts: listOf("DistrictSummary") }),
      District: record({
        ...unit(4),
        division: record(ref(2)),
        upazilas: listOf("UpazilaSummary"),
        thanas: listOf("Thana"),
      }),
      Upazila: record({ ...unit(8), district: record(ref(4)), division: record(ref(2)) }),
      Meta: record({
        version: text,
        counts: record({ divisions: count, districts: count, upazilas: count, thanas: count }),
        sources: { type: "array", items: record({ data: text, name: text, url: text, licence: text, licenceUrl: text }) },
      }),
      DivisionSummary: record(unit(2)),
      DistrictSummary: record(unit(4)),
      UpazilaSummary: {
        ...record(unit(8), ["code", "lat", "lng"]),
        description: "An upazila without an official code yet has no code, no coordinates and no file of its own.",
      },
      Thana: record({ name: text, nameBn: text }),
    },
  };
};

const buildOpenApi = (version: string): object => {
  const get = (summary: string, definition: string, codeExample?: string): object => ({
    get: {
      summary,
      ...(codeExample && {
        parameters: [
          { name: "code", in: "path", required: true, schema: { type: "string" }, example: codeExample },
        ],
      }),
      responses: {
        "200": {
          description: "OK",
          content: { "application/json": { schema: { $ref: `schema.json#/definitions/${definition}` } } },
        },
        ...(codeExample && { "404": { description: "No unit has this code" } }),
      },
    },
  });

  return {
    openapi: "3.1.0",
    info: {
      title: "Bangladesh Address static JSON API",
      version,
      description: "Static files. The code in a URL is the official BBS code of the unit.",
    },
    servers: [{ url: "." }],
    paths: {
      "/divisions.json": get("All divisions", "DivisionList"),
      "/divisions/{code}.json": get("One division with its districts", "Division", "BD30"),
      "/districts/{code}.json": get("One district with its upazilas and thanas", "District", "BD3026"),
      "/upazilas/{code}.json": get("One upazila with its district and division", "Upazila", "BD30260072"),
      "/meta.json": get("Data version, counts, sources and licences", "Meta"),
    },
  };
};

/** Every file of the API: its path below api/v1/ and its content. */
export const buildApi = (): Map<string, unknown> => {
  const { version } = readJson<{ version: string }>("package.json");
  const divisions = readJson<{ name: string; nameBn: string }[]>("src/json/bd-division.json");
  const districts = readJson<{ name: string; nameBn: string; division: string }[]>("src/json/bd-district.json");
  const upazilas = readJson<{ upazila: string; upazilaBn?: string; district: string }[]>("src/json/bd-upazila.json");
  const thanas = readJson<{ thana: string; thanaBn: string; district: string }[]>("src/json/bd-thana.json");
  const geo = readJson<GeoData>("src/json/bd-geo.json");

  const files = new Map<string, unknown>();
  const add = (file: string, content: unknown): void => {
    if (files.has(file)) {
      throw new Error(`Two units have the same file: ${file}`);
    }
    files.set(file, content);
  };

  const divisionUnits = divisions.map((division) => {
    const divisionUnit = toUnit(division.name, division.nameBn, geo.divisions.find((g) => g.name === division.name));

    const districtUnits = districts
      .filter((district) => district.division === division.name)
      .map((district) => {
        const districtUnit = toUnit(district.name, district.nameBn, geo.districts.find((g) => g.name === district.name));

        // Upazila names repeat between districts, so match on both.
        const upazilaUnits = upazilas
          .filter((u) => u.district === district.name)
          .map((u) =>
            toUnit(u.upazila, u.upazilaBn, geo.upazilas.find((g) => g.upazila === u.upazila && g.district === u.district))
          );

        upazilaUnits
          .filter((unit) => unit.code)
          .forEach((unit) =>
            add(`upazilas/${unit.code}.json`, { ...unit, district: toRef(districtUnit), division: toRef(divisionUnit) })
          );
        add(`districts/${districtUnit.code}.json`, {
          ...districtUnit,
          division: toRef(divisionUnit),
          upazilas: upazilaUnits,
          thanas: thanas
            .filter((t) => t.district === district.name)
            .map((t) => ({ name: t.thana, nameBn: t.thanaBn })),
        });
        return districtUnit;
      });

    add(`divisions/${divisionUnit.code}.json`, { ...divisionUnit, districts: districtUnits });
    return divisionUnit;
  });

  add("divisions.json", divisionUnits);
  add("meta.json", {
    version,
    counts: {
      divisions: divisions.length,
      districts: districts.length,
      upazilas: upazilas.length,
      thanas: thanas.length,
    },
    sources: [
      {
        data: "Names in English and Bengali",
        name: "@bangladeshi/bangladesh-address",
        url: "https://github.com/rajuAhmed1705/bangladesh-address",
        licence: "MIT",
        licenceUrl: "https://github.com/rajuAhmed1705/bangladesh-address/blob/master/LICENSE",
      },
      {
        data: "Codes and coordinates",
        name: "Bangladesh - Subnational Administrative Boundaries (COD-AB), Bangladesh Bureau of Statistics (BBS) via UN OCHA / HDX",
        url: "https://data.humdata.org/dataset/cod-ab-bgd",
        licence: "CC BY-IGO",
        licenceUrl: HDX_LICENCE,
      },
    ],
  });
  add("schema.json", buildSchema());
  add("openapi.json", buildOpenApi(version));
  return files;
};

if (require.main === module) {
  const files = buildApi();
  // Start clean, so a file of a removed unit does not stay behind.
  fs.rmSync(OUTPUT, { recursive: true, force: true });
  files.forEach((content, file) => {
    const target = path.join(OUTPUT, file);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, JSON.stringify(content) + "\n");
  });
  console.log(`Wrote ${files.size} files to api/v1/`);
}
