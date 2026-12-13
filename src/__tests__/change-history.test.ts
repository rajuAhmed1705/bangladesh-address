import fs from "fs";
import path from "path";
import { allDivision, allDistricts } from "../index";
import changeData from "../json/bd-changes.json";

interface ChangeRecord {
  date?: string;
  type: string;
  level: string;
  name: string;
  district?: string;
  division?: string;
  from?: string[];
  source: {
    type: string;
    title: string;
    url: string;
  };
  addedIn?: string;
}

const changes = changeData as ChangeRecord[];

describe("Administrative change history", () => {
  it("records the Mokamtola upazila creation with its gazette", () => {
    const mokamtola = changes.find((change) => change.name === "Mokamtola");
    expect(mokamtola).toEqual({
      date: "2026-05-18",
      type: "created",
      level: "upazila",
      name: "Mokamtola",
      district: "Bogra",
      from: ["Shibganj"],
      source: {
        type: "gazette",
        title: "Bangladesh Gazette, Extraordinary, 12 August 2026",
        url: "https://www.dpp.gov.bd/upload_file/gazettes/62632_37900.pdf",
      },
      addedIn: "3.0.0",
    });
  });

  it("records the Naldanga upazila with the official list as its source", () => {
    const naldanga = changes.find((change) => change.name === "Naldanga");
    expect(naldanga).toBeDefined();
    expect(naldanga?.type).toBe("created");
    expect(naldanga?.level).toBe("upazila");
    expect(naldanga?.district).toBe("Natore");
    expect(naldanga?.source.type).toBe("official-list");
    expect(naldanga?.source.url).toBe("https://data.humdata.org/dataset/cod-ab-bgd");
    // No official document gives the date, so the record has none.
    expect(naldanga).not.toHaveProperty("date");
  });

  it("every record has a type, a level, a name and a source with a URL", () => {
    expect(changes.length).toBeGreaterThan(0);

    changes.forEach((change) => {
      expect(["created", "renamed", "split", "upgraded"]).toContain(change.type);
      expect(change.level.trim().length).toBeGreaterThan(0);
      expect(change.name.trim().length).toBeGreaterThan(0);
      expect(["gazette", "official-list"]).toContain(change.source.type);
      expect(change.source.title.trim().length).toBeGreaterThan(0);
      expect(change.source.url).toMatch(/^https?:\/\/\S+$/);
    });
  });

  it("every record with a gazette has a valid date", () => {
    const withGazette = changes.filter((change) => change.source.type === "gazette");
    expect(withGazette.length).toBeGreaterThan(0);

    withGazette.forEach((change) => {
      expect(change.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(Number.isNaN(Date.parse(change.date as string))).toBe(false);
    });
  });

  it("a date, where a record has one, is a valid date", () => {
    changes
      .filter((change) => change.date !== undefined)
      .forEach((change) => {
        expect(change.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        expect(Number.isNaN(Date.parse(change.date as string))).toBe(false);
      });
  });

  it("every record uses valid district and division names", () => {
    const validDistricts = allDistricts();
    const validDivisions = allDivision();

    changes.forEach((change) => {
      if (change.district) {
        expect(validDistricts).toContain(change.district);
      }
      if (change.division) {
        expect(validDivisions).toContain(change.division);
      }
    });
  });

  it("addedIn, where a record has one, is a released version of the package", () => {
    const changelog = fs.readFileSync(path.resolve(__dirname, "../../CHANGELOG.md"), "utf8");
    const released = Array.from(changelog.matchAll(/^## \[(\d+\.\d+\.\d+)\]/gm), (match) => match[1]);
    expect(released.length).toBeGreaterThan(0);

    changes
      .filter((change) => change.addedIn !== undefined)
      .forEach((change) => {
        expect(released).toContain(change.addedIn);
      });
  });
});
