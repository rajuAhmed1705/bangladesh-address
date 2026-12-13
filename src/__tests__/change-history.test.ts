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

const RECORD_KEYS = ["date", "type", "level", "name", "district", "division", "from", "source", "addedIn"];
const SOURCE_KEYS = ["type", "title", "url"];

// True for a day that exists, written as YYYY-MM-DD. Date.parse alone is not
// enough: it accepts "2026-02-30" and moves it to the second of March.
const isRealDate = (value: string | undefined): boolean => {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
};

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
    // No official document gives the date or the parent unit, so the record
    // has neither. toEqual fails if one of them is added.
    const naldanga = changes.find((change) => change.name === "Naldanga");
    expect(naldanga).toEqual({
      type: "created",
      level: "upazila",
      name: "Naldanga",
      district: "Natore",
      source: {
        type: "official-list",
        title: "Bangladesh - Subnational Administrative Boundaries (COD-AB)",
        url: "https://data.humdata.org/dataset/cod-ab-bgd",
      },
      addedIn: "3.0.0",
    });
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

  it("no record has a field with an unknown name", () => {
    // A misspelled optional field (for example "distict") would otherwise
    // skip its check without any error.
    changes.forEach((change) => {
      Object.keys(change).forEach((key) => expect(RECORD_KEYS).toContain(key));
      Object.keys(change.source).forEach((key) => expect(SOURCE_KEYS).toContain(key));
    });
  });

  it("every record with a gazette has a date", () => {
    const withGazette = changes.filter((change) => change.source.type === "gazette");
    expect(withGazette.length).toBeGreaterThan(0);

    withGazette.forEach((change) => {
      expect(isRealDate(change.date)).toBe(true);
    });
  });

  it("a date, where a record has one, is a day that exists, as YYYY-MM-DD", () => {
    changes
      .filter((change) => change.date !== undefined)
      .forEach((change) => {
        expect(isRealDate(change.date)).toBe(true);
      });

    // The check itself
    expect(isRealDate("2026-05-18")).toBe(true);
    expect(isRealDate("2026-02-30")).toBe(false);
    expect(isRealDate("2026-13-01")).toBe(false);
    expect(isRealDate("18 May 2026")).toBe(false);
    expect(isRealDate(undefined)).toBe(false);
  });

  it("every record uses valid district and division names", () => {
    const validDistricts = allDistricts();
    const validDivisions = allDivision();

    changes.forEach((change) => {
      if (change.district !== undefined) {
        expect(validDistricts).toContain(change.district);
      }
      if (change.division !== undefined) {
        expect(validDivisions).toContain(change.division);
      }
    });
  });

  it("addedIn, where a record has one, is a released version of the package", () => {
    // A released version has its own heading in CHANGELOG.md. For a change
    // that is not released yet, leave addedIn out; it is filled in with the
    // release, in the same commit that adds the heading.
    const changelog = fs.readFileSync(path.resolve(__dirname, "../../CHANGELOG.md"), "utf8");
    const headings = changelog.match(/^## \[\d+\.\d+\.\d+\]/gm) || [];
    const released = headings.map((heading) => heading.slice("## [".length, -1));
    expect(released.length).toBeGreaterThan(0);

    changes
      .filter((change) => change.addedIn !== undefined)
      .forEach((change) => {
        expect(released).toContain(change.addedIn);
      });
  });
});
