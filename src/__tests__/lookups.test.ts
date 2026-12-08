import {
  allThana,
  allThanaNames,
  allUpazila,
  findThanas,
  findUpazilas,
  getDistrictOfUpazila,
  getDivision,
  getThana,
  getUpazila,
  isThana,
  isUpazila,
  thanaData,
  thanasOf,
  upazilaData,
  upazilaNamesOf,
  upazilasOf,
  upazilasOfDivision,
} from "../index";
import { Thana, Upazila } from "../types";

const districtsOf = (list: { district: string }[]): string[] =>
  list.map((item) => item.district).sort();

describe("Names shared by several places", () => {
  // name -> districts, taken from the data
  const sharedUpazilaNames = new Map<string, string[]>();
  upazilaData.forEach((item) => {
    sharedUpazilaNames.set(item.upazila, [
      ...(sharedUpazilaNames.get(item.upazila) ?? []),
      item.district,
    ]);
  });
  sharedUpazilaNames.forEach((districts, name) => {
    if (districts.length < 2) sharedUpazilaNames.delete(name);
  });

  it("the data has upazila names that exist in more than one district", () => {
    expect(sharedUpazilaNames.size).toBeGreaterThan(0);
    expect(sharedUpazilaNames.has("Kaliganj")).toBe(true);
  });

  describe("findUpazilas", () => {
    it("returns every upazila with the name", () => {
      expect(districtsOf(findUpazilas("Kaliganj"))).toEqual([
        "Gazipur",
        "Jhenaidah",
        "Lalmonirhat",
        "Satkhira",
      ]);
    });

    it("returns both upazilas when they are in the same division", () => {
      const found = findUpazilas("Shibganj");
      expect(districtsOf(found)).toEqual(["Bogra", "Chapainawabganj"]);
      expect(found.map((item) => item.division)).toEqual(["Rajshahi", "Rajshahi"]);
    });

    it("finds all districts of every shared name", () => {
      sharedUpazilaNames.forEach((districts, name) => {
        expect(districtsOf(findUpazilas(name))).toEqual([...districts].sort());
      });
    });

    it("returns one upazila for a name that is not shared", () => {
      expect(findUpazilas("Savar")).toEqual([getUpazila("Savar")]);
    });

    it("ignores case and outer spaces", () => {
      expect(findUpazilas("  kaliGANJ ")).toHaveLength(4);
    });

    it("returns an empty array for an unknown name, an empty string or a non-string", () => {
      expect(findUpazilas("Nowhere")).toEqual([]);
      expect(findUpazilas("")).toEqual([]);
      expect(findUpazilas(undefined as unknown as string)).toEqual([]);
      expect(findUpazilas(5 as unknown as string)).toEqual([]);
    });

    it("does not return thanas", () => {
      expect(findUpazilas("Gulshan")).toEqual([]);
    });
  });

  describe("findThanas", () => {
    it("returns every thana with the name", () => {
      expect(districtsOf(findThanas("Kotwali"))).toEqual(["Chattogram", "Dhaka"]);
    });

    it("returns one thana for a name that is not shared", () => {
      expect(findThanas("gulshan")).toEqual([getThana("Gulshan")]);
    });

    it("returns an empty array for an unknown name, an upazila name or a non-string", () => {
      expect(findThanas("Nowhere")).toEqual([]);
      expect(findThanas("Savar")).toEqual([]);
      expect(findThanas(null as unknown as string)).toEqual([]);
    });
  });

  describe("the functions that return one result", () => {
    it("getUpazila without a district returns one of the upazilas with the name", () => {
      sharedUpazilaNames.forEach((districts, name) => {
        expect(districts).toContain(getUpazila(name)?.district);
      });
    });

    it("getUpazila with the district returns exactly that upazila", () => {
      sharedUpazilaNames.forEach((districts, name) => {
        districts.forEach((district) => {
          expect(getUpazila(name, district)?.district).toBe(district);
        });
      });
    });

    it("getDistrictOfUpazila returns one of the districts", () => {
      sharedUpazilaNames.forEach((districts, name) => {
        expect(districts).toContain(getDistrictOfUpazila(name));
      });
    });

    it("getThana without a district returns one of the thanas with the name", () => {
      expect(["Chattogram", "Dhaka"]).toContain(getThana("Kotwali")?.district);
      expect(getThana("Kotwali", "Dhaka")?.district).toBe("Dhaka");
      expect(getThana("Kotwali", "Chattogram")?.district).toBe("Chattogram");
    });

    // Which record a shared name gives must not change without a major
    // version: code in use depends on it.
    it("without a district, a shared name gives the last record in the data", () => {
      sharedUpazilaNames.forEach((districts, name) => {
        const lastDistrict = districts[districts.length - 1];
        expect(getUpazila(name)?.district).toBe(lastDistrict);
        expect(getDistrictOfUpazila(name)).toBe(lastDistrict);
      });
      expect(getUpazila("Kaliganj")?.district).toBe("Lalmonirhat");
      expect(getDistrictOfUpazila("Kaliganj")).toBe("Lalmonirhat");
      expect(getThana("Kotwali")?.district).toBe("Chattogram");
    });

    it("getDistrictOfUpazila with a division gives the first record in that division", () => {
      expect(findUpazilas("Shibganj").map((item) => item.district)).toEqual([
        "Bogra",
        "Chapainawabganj",
      ]);
      expect(getDistrictOfUpazila("Shibganj", "Rajshahi")).toBe("Bogra");
    });
  });
});

describe("Former spelling Naryanganj Sadar", () => {
  it("the lists have the corrected name only", () => {
    expect(allUpazila()).toContain("Narayanganj Sadar");
    expect(allUpazila()).not.toContain("Naryanganj Sadar");
    expect(upazilaNamesOf("Narayanganj")).toContain("Narayanganj Sadar");
  });

  it("the lookups still accept the former spelling", () => {
    expect(isUpazila("Naryanganj Sadar")).toBe(true);
    expect(isUpazila("naryanganj sadar", "Narayanganj")).toBe(true);
    expect(getUpazila("Naryanganj Sadar")?.upazila).toBe("Narayanganj Sadar");
    expect(getUpazila("Naryanganj Sadar", "Narayanganj")?.upazila).toBe("Narayanganj Sadar");
    expect(getDistrictOfUpazila("Naryanganj Sadar")).toBe("Narayanganj");
    expect(getDistrictOfUpazila("Naryanganj Sadar", "Dhaka")).toBe("Narayanganj");
    expect(findUpazilas("Naryanganj Sadar").map((item) => item.upazila)).toEqual([
      "Narayanganj Sadar",
    ]);
  });

  it("the former spelling is not accepted in another district", () => {
    expect(isUpazila("Naryanganj Sadar", "Dhaka")).toBe(false);
  });
});

describe("Results do not share objects with the data of the package", () => {
  it("changing an upazila result does not change later results", () => {
    const first = getUpazila("Savar");
    expect(first).toBeDefined();
    (first as { district: string }).district = "changed";
    expect(getUpazila("Savar")?.district).toBe("Dhaka");

    upazilasOf("Dhaka").forEach((item) => {
      item.upazila = "changed";
    });
    expect(upazilasOf("Dhaka").map((item) => item.upazila)).not.toContain("changed");

    upazilasOfDivision("Sylhet")[0].division = "changed";
    expect(upazilasOfDivision("Sylhet")[0].division).toBe("Sylhet");

    getDivision("Khulna")[0].division = "changed";
    expect(getDivision("Khulna")[0].division).toBe("Khulna");

    findUpazilas("Kaliganj")[0].district = "changed";
    expect(districtsOf(findUpazilas("Kaliganj"))).not.toContain("changed");
  });

  it("changing a thana result does not change later results", () => {
    const first = getThana("Gulshan");
    expect(first).toBeDefined();
    (first as { district: string }).district = "changed";
    expect(getThana("Gulshan")?.district).toBe("Dhaka");

    thanasOf("Dhaka")[0].thana = "changed";
    expect(thanasOf("Dhaka").map((item) => item.thana)).not.toContain("changed");

    findThanas("Kotwali")[0].district = "changed";
    expect(districtsOf(findThanas("Kotwali"))).toEqual(["Chattogram", "Dhaka"]);
  });

  it("allThana returns a new array with new objects on every call", () => {
    const count = thanaData.length;
    const list = allThana();
    list[0].thana = "changed";
    list.length = 0;
    expect(allThana()).toHaveLength(count);
    expect(allThana()[0].thana).not.toBe("changed");
    expect(thanaData).toHaveLength(count);
  });
});

describe("Types of the raw data arrays", () => {
  it("thanaData is a Thana[] and upazilaData an Upazila[]", () => {
    // These two lines fail to compile when the types do not fit
    const thanas: Thana[] = thanaData;
    const upazilas: Upazila[] = upazilaData;
    expect(thanas).toBe(thanaData);
    expect(upazilas).toBe(upazilaData);
    expect(new Set(thanaData.map((item) => item.type))).toEqual(new Set(["thana"]));
  });
});

describe("A second argument that is not a string", () => {
  const notStrings: unknown[] = [5, true, ["Dhaka"], { district: "Dhaka" }];

  it.each(notStrings)("does not throw and matches nothing: %p", (value) => {
    const other = value as string;
    expect(isUpazila("Savar", other)).toBe(false);
    expect(isThana("Gulshan", other)).toBe(false);
    expect(getUpazila("Savar", other)).toBeUndefined();
    expect(getThana("Gulshan", other)).toBeUndefined();
    expect(getDistrictOfUpazila("Savar", other)).toBeUndefined();
  });

  it("an empty or missing second argument still means no filter", () => {
    expect(isUpazila("Savar", "")).toBe(true);
    expect(isUpazila("Savar", undefined)).toBe(true);
    expect(getDistrictOfUpazila("Savar", "")).toBe("Dhaka");
  });

  const emptyValues: unknown[] = [0, NaN, false, null];

  it.each(emptyValues)("%p means no filter, as before", (value) => {
    const other = value as string;
    expect(isUpazila("Savar", other)).toBe(true);
    expect(isThana("Gulshan", other)).toBe(true);
    expect(getUpazila("Savar", other)?.district).toBe("Dhaka");
    expect(getThana("Gulshan", other)?.district).toBe("Dhaka");
    expect(getDistrictOfUpazila("Savar", other)).toBe("Dhaka");
  });

  it("a first argument that is not a string gives undefined, also with a division", () => {
    expect(getDistrictOfUpazila(5 as unknown as string, "Dhaka")).toBeUndefined();
    expect(getDistrictOfUpazila(["Savar"] as unknown as string, "Dhaka")).toBeUndefined();
  });
});

describe("Lists of names", () => {
  it("allUpazila and allThanaNames return a new array on every call", () => {
    const upazilas = allUpazila();
    const thanas = allThanaNames();
    upazilas.length = 0;
    thanas.length = 0;
    expect(allUpazila().length).toBe(upazilaData.length);
    expect(allThanaNames().length).toBe(thanaData.length);
  });
});
