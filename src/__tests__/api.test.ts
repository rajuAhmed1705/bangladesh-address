import Ajv from "ajv";
import { allDistricts, allDivision, thanaData, upazilaData } from "../index";

// Not a normal import: tsc also compiles this file, and scripts/ is outside its rootDir.
const { buildApi } = jest.requireActual<{ buildApi: () => Map<string, unknown> }>("../../scripts/generate-api");

interface Unit {
  code?: string;
  name: string;
  nameBn: string;
}
interface DistrictFile extends Unit {
  division: Unit;
  upazilas: Unit[];
  thanas: Unit[];
}

// The files as a client gets them: written as JSON and parsed again.
const files = new Map([...buildApi()].map(([file, content]) => [file, JSON.parse(JSON.stringify(content))]));
const inFolder = (folder: string): string[] => [...files.keys()].filter((file) => file.startsWith(`${folder}/`));

const definitionOf = (file: string): string => {
  if (file === "divisions.json") return "DivisionList";
  if (file === "meta.json") return "Meta";
  if (file.startsWith("divisions/")) return "Division";
  if (file.startsWith("districts/")) return "District";
  if (file.startsWith("upazilas/")) return "Upazila";
  throw new Error(`No schema for ${file}`);
};

describe("Static JSON API", () => {
  it("every file matches the schema", () => {
    const ajv = new Ajv({ allErrors: true }).addSchema(files.get("schema.json"), "schema.json");

    files.forEach((content, file) => {
      if (file === "schema.json" || file === "openapi.json") return;
      ajv.validate(`schema.json#/definitions/${definitionOf(file)}`, content);
      expect({ file, errors: ajv.errors }).toEqual({ file, errors: null });
    });

    // The check itself
    expect(ajv.validate("schema.json#/definitions/Thana", { name: "Ramna" })).toBe(false);
  });

  it("has one file per unit with a code, and the counts match the data", () => {
    const withoutCode = inFolder("districts").flatMap((file) =>
      (files.get(file) as DistrictFile).upazilas.filter((upazila) => !upazila.code).map((upazila) => upazila.name)
    );
    expect(withoutCode).toEqual(["Mokamtola"]);

    expect(inFolder("divisions")).toHaveLength(allDivision().length);
    expect(inFolder("districts")).toHaveLength(allDistricts().length);
    expect(inFolder("upazilas")).toHaveLength(upazilaData.length - withoutCode.length);
    expect(files.get("meta.json").counts).toEqual({
      divisions: allDivision().length,
      districts: allDistricts().length,
      upazilas: upazilaData.length,
      thanas: thanaData.length,
    });
  });

  it("puts every upazila and thana in the file of its district", () => {
    const listed = { upazilas: [] as string[], thanas: [] as string[] };
    inFolder("districts").forEach((file) => {
      const district = files.get(file) as DistrictFile;
      district.upazilas.forEach((u) => listed.upazilas.push(`${u.name}, ${district.name}, ${district.division.name}`));
      district.thanas.forEach((t) => listed.thanas.push(`${t.name}, ${district.name}, ${district.division.name}`));
    });

    expect(listed.upazilas.sort()).toEqual(
      upazilaData.map((u) => `${u.upazila}, ${u.district}, ${u.division}`).sort()
    );
    expect(listed.thanas.sort()).toEqual(
      thanaData.map((t) => `${t.thana}, ${t.district}, ${t.division}`).sort()
    );
  });

  it("the code of a unit is its file name and starts with the code of its parent", () => {
    ["divisions", "districts", "upazilas"].forEach((folder) =>
      inFolder(folder).forEach((file) => {
        const { code, district, division } = files.get(file);
        expect(file).toBe(`${folder}/${code}.json`);
        if (division) expect(code.startsWith(division.code)).toBe(true);
        if (district) expect(code.startsWith(district.code)).toBe(true);
      })
    );
  });

  it("serves the example from the issue: Savar, Dhaka", () => {
    expect(files.get("upazilas/BD30260072.json")).toMatchObject({
      name: "Savar",
      district: { code: "BD3026", name: "Dhaka" },
      division: { code: "BD30", name: "Dhaka" },
    });
  });

  it("the OpenAPI file describes the files that exist", () => {
    const { paths } = files.get("openapi.json");
    const { definitions } = files.get("schema.json");

    Object.keys(paths).forEach((route) => {
      const { parameters, responses } = paths[route].get;
      const file = route.slice(1).replace("{code}", parameters?.[0].example);
      expect(files.has(file)).toBe(true);
      const { $ref } = responses["200"].content["application/json"].schema;
      expect($ref).toBe(`schema.json#/definitions/${definitionOf(file)}`);
      expect(definitions).toHaveProperty(definitionOf(file));
    });
  });
});
