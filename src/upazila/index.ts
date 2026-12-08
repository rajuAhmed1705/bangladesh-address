import upazilaJson from "../json/bd-upazila.json";
import thanaJson from "../json/bd-thana.json";
import { Upazila, Thana } from "../types";
import { DivisionName } from "../division/types/division-name";
import {
  expandSearchQuery,
  normalizeDistrictName,
  normalizeDivisionName,
} from "../aliases";

// The data arrays get explicit types here. Without them the declaration file
// has to import the JSON files to describe the exported arrays, and TypeScript
// projects without resolveJsonModule then fail with error TS2732.
// The types are the shapes of the JSON records. thanaData can be used as
// Thana[] and upazilaData as Upazila[].
const upazilaData: {
  upazila: string;
  upazilaBn: string;
  district: string;
  division: string;
}[] = upazilaJson;
const thanaData: {
  thana: string;
  thanaBn: string;
  district: string;
  division: string;
  type: "thana";
}[] = thanaJson as {
  thana: string;
  thanaBn: string;
  district: string;
  division: string;
  type: "thana";
}[];

// A former spelling of an upazila name -> the name in the data. The lookups
// by name accept both, so data stored with the former spelling still matches.
const formerUpazilaNames = new Map([["naryanganj sadar", "narayanganj sadar"]]);

// Lower-case key of an upazila name for the lookups
const upazilaKey = (name: string): string => {
  const key = name.trim().toLowerCase();
  return formerUpazilaNames.get(key) ?? key;
};

// Results are copies. A caller that changes a result does not change the data
// of the package for every other caller in the same process.
const copy = <T extends object>(item: T): T => ({ ...item });

// Pre-computed lookup maps: lower-case name -> every record with that name,
// in the order of the data. Some names exist in more than one district.
const byName = <T>(items: T[], nameOf: (item: T) => string): Map<string, T[]> => {
  const map = new Map<string, T[]>();
  items.forEach((item) => {
    const key = nameOf(item).toLowerCase();
    const list = map.get(key);
    if (list) {
      list.push(item);
    } else {
      map.set(key, [item]);
    }
  });
  return map;
};
const thanasByName = byName(thanaData as Thana[], (item) => item.thana);
const upazilasByName = byName(upazilaData as Upazila[], (item) => item.upazila);

// Pre-computed set for O(1) division validation
const divisionNameSet = new Set(
  Object.values(DivisionName).map((d) => d.toLowerCase())
);

/**
 * Get all upazilas in a given district
 * @param district - The district name. Case-insensitive; alternative spellings such as "Cumilla" are accepted (see districtAliases)
 * @returns Array of upazila objects containing upazila, district, and division
 */
export const upazilasOf = (district: string): Upazila[] => {
  if (!district || typeof district !== "string") {
    return [];
  }
  const normalizedDistrict = normalizeDistrictName(district);
  return (upazilaData as Upazila[])
    .filter((item) => item.district.toLowerCase() === normalizedDistrict)
    .map(copy);
};

/**
 * Get all upazila names in a given district
 * @param district - The district name
 * @returns Array of upazila names (strings)
 */
export const upazilaNamesOf = (district: string): string[] => {
  return upazilasOf(district).map((u) => u.upazila);
};

/**
 * Get all upazila names in Bangladesh
 * @returns Array of all upazila names (496 upazilas)
 */
export const allUpazila = (): string[] => {
  return (upazilaData as Upazila[]).map((item) => item.upazila);
};

/**
 * Get all thanas (police stations) in Bangladesh
 * @returns Array of thana objects (29 thanas)
 */
export const allThana = (): Thana[] => {
  return (thanaData as Thana[]).map(copy);
};

/**
 * Get all thana names in Bangladesh
 * @returns Array of all thana names (29 thanas)
 */
export const allThanaNames = (): string[] => {
  return (thanaData as Thana[]).map((item) => item.thana);
};

/**
 * Get thanas in a given district
 * @param district - The district name. Case-insensitive; alternative spellings such as "Cumilla" are accepted (see districtAliases)
 * @returns Array of thana objects for the district
 */
export const thanasOf = (district: string): Thana[] => {
  if (!district || typeof district !== "string") {
    return [];
  }
  const normalizedDistrict = normalizeDistrictName(district);
  return (thanaData as Thana[])
    .filter((item) => item.district.toLowerCase() === normalizedDistrict)
    .map(copy);
};

/**
 * Get thana names in a given district
 * @param district - The district name
 * @returns Array of thana names (strings)
 */
export const thanaNamesOf = (district: string): string[] => {
  return thanasOf(district).map((t) => t.thana);
};

// The thanas with a name, and only those in a district when one is given.
// No district (undefined or "") means no filter. A district that is not a
// string matches nothing.
const thanasNamed = (name: string, district?: string): Thana[] => {
  if (!name || typeof name !== "string") {
    return [];
  }
  const found = thanasByName.get(name.trim().toLowerCase()) ?? [];
  if (!district) {
    return found;
  }
  if (typeof district !== "string") {
    return [];
  }
  const normalizedDistrict = normalizeDistrictName(district);
  return found.filter(
    (item) => item.district.toLowerCase() === normalizedDistrict
  );
};

// The same for upazilas
const upazilasNamed = (name: string, district?: string): Upazila[] => {
  if (!name || typeof name !== "string") {
    return [];
  }
  const found = upazilasByName.get(upazilaKey(name)) ?? [];
  if (!district) {
    return found;
  }
  if (typeof district !== "string") {
    return [];
  }
  const normalizedDistrict = normalizeDistrictName(district);
  return found.filter(
    (item) => item.district.toLowerCase() === normalizedDistrict
  );
};

// Without a district, the functions that return one result return the last
// record with the name in the order of the data. This has been so since 1.4.0.
// With a district there is at most one record: no district has a name twice,
// and a test in data-integrity.test.ts checks that.
const last = <T>(items: T[]): T | undefined => items[items.length - 1];

/**
 * Check if a location is a thana (police station)
 * @param name - The location name to check
 * @param district - Optional district name to disambiguate (e.g., "Kotwali" exists in both Dhaka and Chattogram)
 * @returns true if the location is a thana, false otherwise
 */
export const isThana = (name: string, district?: string): boolean => {
  return thanasNamed(name, district).length > 0;
};

/**
 * Check if a location is an upazila (sub-district)
 * @param name - The location name to check
 * @param district - Optional district name to disambiguate
 * @returns true if the location is an upazila, false otherwise
 */
export const isUpazila = (name: string, district?: string): boolean => {
  return upazilasNamed(name, district).length > 0;
};

/**
 * Get a thana by name
 * @param name - The thana name to find
 * @param district - Optional district name to disambiguate (e.g., "Kotwali" exists in both Dhaka and Chattogram). Without it, a shared name gives one of the thanas; use findThanas() to get all of them
 * @returns The thana object if found, undefined otherwise
 */
export const getThana = (name: string, district?: string): Thana | undefined => {
  const found = last(thanasNamed(name, district));
  return found && copy(found);
};

/**
 * Get an upazila by name
 * @param name - The upazila name to find
 * @param district - Optional district name to disambiguate. Ten upazila names exist in more than one district; without the district, such a name gives one of the upazilas. Use findUpazilas() to get all of them
 * @returns The upazila object if found, undefined otherwise
 */
export const getUpazila = (name: string, district?: string): Upazila | undefined => {
  const found = last(upazilasNamed(name, district));
  return found && copy(found);
};

/**
 * Get the district for a given upazila (reverse lookup)
 * @param upazila - The upazila name
 * @param division - Optional division name to narrow the search. Ten upazila names exist in more than one district, and the division is not always enough: Kaliganj, Phulbari, Pirganj and Shibganj exist twice in one division. Use findUpazilas() to get every upazila with the name
 * @returns The district name if found, undefined otherwise. For a shared name it is the district of one of the upazilas
 */
export const getDistrictOfUpazila = (upazila: string, division?: string): string | undefined => {
  const found = upazilasNamed(upazila);
  if (!division) {
    return last(found)?.district;
  }
  if (typeof division !== "string") {
    return undefined;
  }
  const normalizedDivision = normalizeDivisionName(division);
  return found.find(
    (item) => item.division.toLowerCase() === normalizedDivision
  )?.district;
};

/**
 * Get every upazila with a given name. Ten upazila names exist in more than
 * one district (for example "Kaliganj" in four districts), and for four of
 * them two of the districts are in the same division.
 * @param name - The upazila name. Case-insensitive
 * @returns Array of upazila objects in the order of the data, empty when there is no upazila with the name
 */
export const findUpazilas = (name: string): Upazila[] => {
  return upazilasNamed(name).map(copy);
};

/**
 * Get every thana with a given name ("Kotwali" exists in Dhaka and in Chattogram)
 * @param name - The thana name. Case-insensitive
 * @returns Array of thana objects in the order of the data, empty when there is no thana with the name
 */
export const findThanas = (name: string): Thana[] => {
  return thanasNamed(name).map(copy);
};

/**
 * Get all upazilas in a given division
 * @param division - The division name
 * @returns Array of upazila objects for the division
 */
export const upazilasOfDivision = (division: string): Upazila[] => {
  if (!division || typeof division !== "string") {
    return [];
  }
  const normalizedDivision = normalizeDivisionName(division);
  if (!divisionNameSet.has(normalizedDivision)) {
    return [];
  }
  return (upazilaData as Upazila[])
    .filter((item) => item.division.toLowerCase() === normalizedDivision)
    .map(copy);
};

/**
 * Get all upazila names in a given division
 * @param division - The division name
 * @returns Array of upazila names (strings)
 */
export const upazilaNamesOfDivision = (division: string): string[] => {
  return upazilasOfDivision(division).map((u) => u.upazila);
};

/**
 * Search result item representing a location match
 */
export interface SearchResult {
  name: string;
  type: "division" | "district" | "upazila" | "thana";
  district?: string;
  division?: string;
}

/**
 * Search across all locations (divisions, districts, upazilas, thanas)
 * @param query - The search query (case-insensitive, partial match)
 * @returns Array of matching locations sorted by type (division > district > upazila > thana)
 */
export const searchLocations = (query: string): SearchResult[] => {
  if (!query || typeof query !== "string") {
    return [];
  }
  // The query as typed, plus the same query with spelling aliases resolved
  const queries = expandSearchQuery(query);
  if (queries.length === 0) {
    return [];
  }
  const matches = (value: string): boolean => {
    const normalizedValue = value.toLowerCase();
    return queries.some((q) => normalizedValue.includes(q));
  };

  const results: SearchResult[] = [];

  // Search divisions
  Object.values(DivisionName).forEach((divisionName) => {
    if (matches(divisionName)) {
      results.push({
        name: divisionName,
        type: "division",
      });
    }
  });

  // Search districts (use Set to avoid duplicates)
  const matchedDistricts = new Set<string>();
  (upazilaData as Upazila[]).forEach((item) => {
    if (
      matches(item.district) &&
      !matchedDistricts.has(item.district)
    ) {
      matchedDistricts.add(item.district);
      results.push({
        name: item.district,
        type: "district",
        division: item.division,
      });
    }
  });

  // Search upazilas
  (upazilaData as Upazila[]).forEach((item) => {
    if (matches(item.upazila)) {
      results.push({
        name: item.upazila,
        type: "upazila",
        district: item.district,
        division: item.division,
      });
    }
  });

  // Search thanas
  (thanaData as Thana[]).forEach((item) => {
    if (matches(item.thana)) {
      results.push({
        name: item.thana,
        type: "thana",
        district: item.district,
        division: item.division,
      });
    }
  });

  return results;
};

// The raw data for advanced use cases. These two arrays are the data the
// functions above read, not copies: do not change them.
export { upazilaData, thanaData };
