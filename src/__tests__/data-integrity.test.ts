import {
  allDivision,
  allDistricts,
  allUpazila,
  districtsOf,
  upazilasOf,
  allThana,
  allThanaNames,
  thanasOf,
  thanaNamesOf,
  isThana,
  isUpazila,
  getThana,
  getUpazila,
  getDivisionOfDistrict,
} from "../index";
import { DivisionName } from "../division/types/division-name";
import { DistrictName } from "../types";
import divisionData from "../json/bd-division.json";
import districtData from "../json/bd-district.json";
import upazilaData from "../json/bd-upazila.json";
import thanaData from "../json/bd-thana.json";
import cityCorporationData from "../json/bd-city-corporation.json";
import geoData from "../json/bd-geo.json";
import populationData from "../json/bd-population.json";
import postalData from "../json/bd-postal.json";

describe("Data Integrity", () => {
  describe("Division counts", () => {
    it("should have exactly 8 divisions", () => {
      expect(allDivision()).toHaveLength(8);
    });

    it("should match DivisionName enum values", () => {
      const divisions = allDivision();
      const enumValues = Object.values(DivisionName);
      expect(divisions.sort()).toEqual(enumValues.sort());
    });
  });

  describe("District counts", () => {
    it("should have exactly 64 districts", () => {
      expect(allDistricts()).toHaveLength(64);
    });

    it("should have correct district count per division", () => {
      const divisionDistrictCounts: Record<DivisionName, number> = {
        [DivisionName.Barisal]: 6,
        [DivisionName.Chattogram]: 11,
        [DivisionName.Dhaka]: 13,
        [DivisionName.Khulna]: 10,
        [DivisionName.Mymensingh]: 4,
        [DivisionName.Rajshahi]: 8,
        [DivisionName.Rangpur]: 8,
        [DivisionName.Sylhet]: 4,
      };

      Object.entries(divisionDistrictCounts).forEach(([division, expectedCount]) => {
        const districts = districtsOf(division as DivisionName);
        expect(districts.length).toBe(expectedCount);
      });
    });

    it("total districts from all divisions should equal 64", () => {
      const divisions = Object.values(DivisionName);
      const allDistrictNames = new Set<string>();

      divisions.forEach((division) => {
        const districts = districtsOf(division);
        districts.forEach((d) => allDistrictNames.add(d));
      });

      expect(allDistrictNames.size).toBe(64);
    });
  });

  describe("Upazila counts", () => {
    it("should have exactly 496 upazilas", () => {
      expect(allUpazila()).toHaveLength(496);
    });

    it("every district should have at least one upazila", () => {
      const districts = allDistricts();
      districts.forEach((district) => {
        const upazilas = upazilasOf(district);
        expect(upazilas.length).toBeGreaterThan(0);
      });
    });
  });

  describe("Thana counts", () => {
    it("should have 34 thanas", () => {
      const thanas = allThana();
      expect(thanas.length).toBe(34);
    });

    it("Gazipur should have 2 thanas and Narayanganj 1", () => {
      expect(thanaNamesOf("Gazipur")).toEqual(["Tongi East", "Tongi West"]);
      expect(thanaNamesOf("Narayanganj")).toEqual(["Siddirgonj"]);
    });

    it("Tongi East, Tongi West and Siddirgonj should be thanas, not upazilas", () => {
      expect(isThana("Tongi East")).toBe(true);
      expect(isThana("Tongi West")).toBe(true);
      expect(isThana("Tongi")).toBe(false);
      expect(isThana("Siddirgonj")).toBe(true);
      expect(isUpazila("Tongi")).toBe(false);
      expect(isUpazila("Siddirgonj")).toBe(false);
    });

    it("Dhaka should have 15 thanas", () => {
      const dhakaThanas = thanasOf("Dhaka");
      expect(dhakaThanas.length).toBe(15);
    });

    it("Chattogram should have 6 thanas", () => {
      const chattogramThanas = thanasOf("Chattogram");
      expect(chattogramThanas.length).toBe(6);
    });

    it("Rajshahi should have 2 thanas", () => {
      const rajshahiThanas = thanasOf("Rajshahi");
      expect(rajshahiThanas.length).toBe(2);
    });

    it("Khulna should have the 8 thanas of Khulna Metropolitan Police", () => {
      expect(thanasOf("Khulna").map((t) => [t.thana, t.thanaBn])).toEqual([
        ["Khulna Sadar", "খুলনা সদর"],
        ["Sonadanga", "সোনাডাঙ্গা"],
        ["Daulatpur", "দৌলতপুর"],
        ["Khalishpur", "খালিশপুর"],
        ["Khanjahan Ali", "খানজাহান আলী"],
        ["Labanchora", "লবণচরা"],
        ["Horintana", "হরিণটানা"],
        ["Aranghata", "আড়ংঘাটা"],
      ]);
    });

    it("isThana should return true for metropolitan thanas", () => {
      expect(isThana("Gulshan")).toBe(true);
      expect(isThana("Dhanmondi")).toBe(true);
      expect(isThana("Kotwali")).toBe(true);
    });

    it("isThana should return false for regular upazilas", () => {
      expect(isThana("Savar")).toBe(false);
      expect(isThana("Keraniganj")).toBe(false);
    });
  });

  describe("City corporation data", () => {
    it("should have exactly 12 city corporations", () => {
      expect(cityCorporationData).toHaveLength(12);
    });

    it("should have unique BBS codes", () => {
      const codes = cityCorporationData.map((city) => city.bbsCode);
      expect(new Set(codes).size).toBe(codes.length);
    });

    it("should have valid district and division references", () => {
      const validDistricts = allDistricts();
      const validDivisions = allDivision();

      cityCorporationData.forEach((city) => {
        expect(validDistricts).toContain(city.district);
        expect(validDivisions).toContain(city.division);
      });
    });
  });

  describe("Postal code data", () => {
    it("every postcode should be a 4-digit string", () => {
      expect(postalData).toHaveLength(1349);
      postalData.forEach((postal) => {
        expect(typeof postal.postcode).toBe("string");
        expect(postal.postcode).toMatch(/^\d{4}$/);
      });
    });

    it("should have unique postcodes", () => {
      const postcodes = postalData.map((postal) => postal.postcode);
      expect(new Set(postcodes).size).toBe(postcodes.length);
    });

    it("should assign postcode 5470 to Rangpur district", () => {
      expect(postalData.find((postal) => postal.postcode === "5470")).toMatchObject({
        postOffice: "Pirganj",
        district: "Rangpur",
        division: "Rangpur",
      });
    });

    it("should have valid district and division references", () => {
      const validDistricts = allDistricts();
      const validDivisions = allDivision();

      postalData.forEach((postal) => {
        expect(validDistricts).toContain(postal.district);
        expect(validDivisions).toContain(postal.division);
        expect(postal.division).toBe(getDivisionOfDistrict(postal.district));
      });
    });
  });

  describe("Data consistency", () => {
    it("all upazilas should have valid division references", () => {
      const validDivisions = allDivision();
      const districts = allDistricts();

      districts.forEach((district) => {
        const upazilas = upazilasOf(district);
        upazilas.forEach((upazila) => {
          expect(validDivisions).toContain(upazila.division);
        });
      });
    });

    it("all upazilas should have valid district references", () => {
      const validDistricts = allDistricts();
      const districts = allDistricts();

      districts.forEach((district) => {
        const upazilas = upazilasOf(district);
        upazilas.forEach((upazila) => {
          expect(validDistricts).toContain(upazila.district);
        });
      });
    });

    it("thanas should have valid thana objects", () => {
      const thanas = allThana();
      thanas.forEach((thana) => {
        expect(thana).toHaveProperty("thana");
        expect(thana).toHaveProperty("district");
        expect(thana).toHaveProperty("division");
        expect(thana).toHaveProperty("type");
        expect(thana.type).toBe("thana");
      });
    });

    it("all upazilas should have an upazilaBn made of Bengali letters and single spaces", () => {
      const bengaliName = /^[ঀ-৿]+( [ঀ-৿]+)*$/;
      const rows = upazilaData as { upazila: string; district: string; upazilaBn?: string }[];
      const invalid = rows
        .filter(
          (u) =>
            typeof u.upazilaBn !== "string" ||
            !bengaliName.test(u.upazilaBn) ||
            u.upazilaBn !== u.upazilaBn.normalize("NFC")
        )
        .map((u) => `${u.upazila} (${u.district})`);
      expect(invalid).toEqual([]);
    });

    it("all thanas should have a non-empty thanaBn", () => {
      expect(thanaData).toHaveLength(34);
      thanaData.forEach((thana) => {
        expect(typeof thana.thanaBn).toBe("string");
        expect(thana.thanaBn.trim().length).toBeGreaterThan(0);
      });
    });

    it("all thanas should have valid district references", () => {
      const validDistricts = allDistricts();
      const thanas = allThana();
      thanas.forEach((thana) => {
        expect(validDistricts).toContain(thana.district);
      });
    });

    it("all thanas should have valid division references", () => {
      const validDivisions = allDivision();
      const thanas = allThana();
      thanas.forEach((thana) => {
        expect(validDivisions).toContain(thana.division);
      });
    });
  });

  describe("Utility functions", () => {
    it("allThanaNames should return same count as allThana", () => {
      expect(allThanaNames().length).toBe(allThana().length);
    });

    it("isUpazila should return true for valid upazilas", () => {
      expect(isUpazila("Savar")).toBe(true);
      expect(isUpazila("Keraniganj")).toBe(true);
    });

    it("isUpazila should return false for thanas", () => {
      expect(isUpazila("Gulshan")).toBe(false);
      expect(isUpazila("Dhanmondi")).toBe(false);
    });

    it("getThana should return correct thana object", () => {
      const thana = getThana("Gulshan");
      expect(thana?.district).toBe("Dhaka");
      expect(thana?.division).toBe("Dhaka");
    });

    it("getUpazila should return correct upazila object", () => {
      const upazila = getUpazila("Savar");
      expect(upazila?.district).toBe("Dhaka");
      expect(upazila?.division).toBe("Dhaka");
    });

    it("thanas and upazilas with same name should be in different districts", () => {
      const thanas = allThana();
      thanas.forEach((thana) => {
        const matchingUpazila = getUpazila(thana.thana);
        if (matchingUpazila) {
          // Same name exists as upazila - must be in different district
          expect(matchingUpazila.district).not.toBe(thana.district);
        }
      });
    });

    it("Mohammadpur thana (Dhaka) and Mohammadpur upazila (Magura) are different", () => {
      const thana = getThana("Mohammadpur");
      const upazila = getUpazila("Mohammadpur");
      expect(thana?.district).toBe("Dhaka");
      expect(upazila?.district).toBe("Magura");
    });
  });

  describe("Type Safety", () => {
    it("DivisionName enum should have correct values", () => {
      expect(DivisionName.Dhaka).toBe("Dhaka");
      expect(DivisionName.Chattogram).toBe("Chattogram");
    });

    it("DistrictName type should accept valid districts", () => {
      const dhaka: DistrictName = "Dhaka";
      const chattogram: DistrictName = "Chattogram";
      expect(dhaka).toBe("Dhaka");
      expect(chattogram).toBe("Chattogram");
    });

    it("district context should disambiguate duplicate thana names", () => {
      // Kotwali exists in both Dhaka and Chattogram
      const dhakaKotwali = getThana("Kotwali", "Dhaka");
      const chattogramKotwali = getThana("Kotwali", "Chattogram");
      expect(dhakaKotwali?.division).toBe("Dhaka");
      expect(chattogramKotwali?.division).toBe("Chattogram");
    });
  });

  describe("Bengali data files", () => {
    it("bd-division.json should match allDivision() with non-empty nameBn", () => {
      const expectedDivisions = allDivision();
      expect(divisionData).toHaveLength(8);
      expect(divisionData.map((d) => d.name).sort()).toEqual(
        [...expectedDivisions].sort()
      );

      divisionData.forEach((division) => {
        expect(typeof division.nameBn).toBe("string");
        expect(division.nameBn.trim().length).toBeGreaterThan(0);
      });
    });

    it("bd-district.json should match allDistricts() with valid divisions and non-empty nameBn", () => {
      const expectedDistricts = allDistricts();
      expect(districtData).toHaveLength(64);
      expect(districtData.map((d) => d.name).sort()).toEqual(
        [...expectedDistricts].sort()
      );

      districtData.forEach((district) => {
        expect(district.division).toBe(getDivisionOfDistrict(district.name));
        expect(typeof district.nameBn).toBe("string");
        expect(district.nameBn.trim().length).toBeGreaterThan(0);
      });
    });
  });

  describe("BBS geo data", () => {
    type GeoFields = { bbsCode: string; lat: number; lng: number };
    type MaybeGeo = { bbsCode?: string; lat?: number; lng?: number };

    const hasGeo = <T extends MaybeGeo>(row: T): row is T & GeoFields =>
      typeof row.bbsCode === "string" &&
      typeof row.lat === "number" &&
      typeof row.lng === "number";

    const withGeo = <T extends MaybeGeo>(rows: readonly T[]): Array<T & GeoFields> =>
      rows.filter(hasGeo);

    const decimalPlaces = (value: number): number =>
      (String(value).split(".")[1] ?? "").length;

    it("should cover every package division, district and upazila in order", () => {
      expect(geoData.divisions.map((d) => d.name)).toEqual(
        divisionData.map((d) => d.name)
      );
      expect(
        geoData.districts.map((d) => ({ name: d.name, division: d.division }))
      ).toEqual(districtData.map((d) => ({ name: d.name, division: d.division })));
      expect(
        geoData.upazilas.map((u) => ({
          upazila: u.upazila,
          district: u.district,
          division: u.division,
        }))
      ).toEqual(
        upazilaData.map((u) => ({
          upazila: u.upazila,
          district: u.district,
          division: u.division,
        }))
      );
    });

    it("should have exactly the expected counts and unique BBS codes", () => {
      const divisions = withGeo(geoData.divisions);
      const districts = withGeo(geoData.districts);
      const upazilas = withGeo(geoData.upazilas);

      expect(divisions).toHaveLength(8);
      expect(districts).toHaveLength(64);
      expect(upazilas).toHaveLength(495);

      [divisions, districts, upazilas].forEach((rows) => {
        const codes = rows.map((row) => row.bbsCode);
        expect(new Set(codes).size).toBe(codes.length);
      });
    });

    it("should leave only the source-less Mokamtola row without geo fields", () => {
      const sourceLess = geoData.upazilas
        .filter((row) => !hasGeo(row))
        .map((row) => ({ district: row.district, upazila: row.upazila }))
        .sort((a, b) =>
          `${a.district}|${a.upazila}`.localeCompare(`${b.district}|${b.upazila}`)
        );

      expect(sourceLess).toEqual(
        [
          { district: "Bogra", upazila: "Mokamtola" },
        ].sort((a, b) =>
          `${a.district}|${a.upazila}`.localeCompare(`${b.district}|${b.upazila}`)
        )
      );
    });

    it("should keep all coordinates inside Bangladesh at five decimal places", () => {
      [
        ...withGeo(geoData.divisions),
        ...withGeo(geoData.districts),
        ...withGeo(geoData.upazilas),
      ].forEach((row) => {
        expect(row.lat).toBeGreaterThanOrEqual(20);
        expect(row.lat).toBeLessThanOrEqual(27);
        expect(row.lng).toBeGreaterThanOrEqual(88);
        expect(row.lng).toBeLessThanOrEqual(93);
        expect(decimalPlaces(row.lat)).toBeLessThanOrEqual(5);
        expect(decimalPlaces(row.lng)).toBeLessThanOrEqual(5);
      });
    });

    it("should nest codes under their parent division and district", () => {
      const divisions = withGeo(geoData.divisions);
      const districts = withGeo(geoData.districts);
      const upazilas = withGeo(geoData.upazilas);

      divisions.forEach((d) => expect(d.bbsCode).toMatch(/^BD\d{2}$/));
      districts.forEach((d) => expect(d.bbsCode).toMatch(/^BD\d{4}$/));
      upazilas.forEach((u) => expect(u.bbsCode).toMatch(/^BD\d{8}$/));

      const divisionCodes = new Map(divisions.map((d) => [d.name, d.bbsCode]));
      const districtCodes = new Map(districts.map((d) => [d.name, d.bbsCode]));

      districts.forEach((d) => {
        expect(d.bbsCode.startsWith(divisionCodes.get(d.division) ?? "")).toBe(true);
      });
      upazilas.forEach((u) => {
        expect(u.bbsCode.startsWith(districtCodes.get(u.district) ?? "")).toBe(true);
      });
    });

    it("should not include city corporations as upazilas", () => {
      geoData.upazilas.forEach((u) => {
        expect(u.upazila).not.toContain("City Corporation");
      });

      const cityCodes = new Set(cityCorporationData.map((c) => c.bbsCode));
      withGeo(geoData.upazilas).forEach((u) => {
        expect(cityCodes.has(u.bbsCode)).toBe(false);
      });
    });
  });

  describe("2022 population data", () => {
    const divisions = populationData.filter((row) => row.level === "division");
    const districts = populationData.filter((row) => row.level === "district");

    it("should cover every division and district code in bd-geo.json in order", () => {
      expect(populationData).toHaveLength(72);
      expect(divisions).toHaveLength(8);
      expect(districts).toHaveLength(64);

      expect(divisions.map((row) => row.code)).toEqual(
        geoData.divisions.map((row) => row.bbsCode)
      );
      expect(districts.map((row) => row.code)).toEqual(
        geoData.districts.map((row) => row.bbsCode)
      );
      expect(populationData.slice(0, 8)).toEqual(divisions);
      expect(populationData.slice(8)).toEqual(districts);
    });

    it("should use the 2022 COD-PS schema with integer values", () => {
      const codes = populationData.map((row) => row.code);
      expect(new Set(codes).size).toBe(codes.length);

      populationData.forEach((row) => {
        expect(Object.keys(row)).toEqual([
          "code",
          "level",
          "year",
          "total",
          "female",
          "male",
        ]);
        expect(row.year).toBe(2022);
        expect(["division", "district"]).toContain(row.level);
        [row.total, row.female, row.male].forEach((value) => {
          expect(Number.isInteger(value)).toBe(true);
          expect(value).toBeGreaterThanOrEqual(0);
        });
        expect(row.total).toBe(row.female + row.male);
      });
    });

    it("should sum district totals to their division total", () => {
      const totals = new Map(divisions.map((row) => [row.code, row.total]));
      const sums = new Map<string, number>();

      districts.forEach((row) => {
        const parent = row.code.slice(0, 4);
        expect(totals.has(parent)).toBe(true);
        sums.set(parent, (sums.get(parent) ?? 0) + row.total);
      });

      expect([...sums.keys()].sort()).toEqual([...totals.keys()].sort());
      totals.forEach((total, code) => {
        expect(sums.get(code)).toBe(total);
      });
    });
  });

  describe("Names within one district", () => {
    // getUpazila(name, district) and getThana(name, district) return one
    // record. That is only right while a district has no name twice.
    const twice = (keys: string[]): string[] =>
      keys.filter((key, index) => keys.indexOf(key) !== index);

    it("should have no upazila name twice in one district", () => {
      const keys = upazilaData.map(
        (item) => `${item.upazila.toLowerCase()} | ${item.district.toLowerCase()}`
      );
      expect(twice(keys)).toEqual([]);
    });

    it("should have no thana name twice in one district", () => {
      const keys = thanaData.map(
        (item) => `${item.thana.toLowerCase()} | ${item.district.toLowerCase()}`
      );
      expect(twice(keys)).toEqual([]);
    });
  });

  describe("Sadar upazilas", () => {
    it("should spell the district in the name as the district itself is spelt", () => {
      const sadar = upazilaData.filter((item) => item.upazila.endsWith(" Sadar"));
      expect(sadar.length).toBeGreaterThan(50);
      sadar.forEach((item) => {
        expect(item.upazila).toBe(`${item.district} Sadar`);
      });
    });
  });
});
