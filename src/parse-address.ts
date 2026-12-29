import districtData from "./json/bd-district.json";
import divisionData from "./json/bd-division.json";
import postalData from "./json/bd-postal.json";
import thanaData from "./json/bd-thana.json";
import upazilaData from "./json/bd-upazila.json";
import { districtAliases, divisionAliases } from "./aliases";
import { suggest } from "./suggest/index";

/** One of several places that match an address equally well. */
export interface AddressCandidate {
  upazila?: string;
  thana?: string;
  district: string;
  division: string;
}

/** The fields parseAddress() understood. A field that was not found is left out. */
export interface ParsedAddress {
  house?: string;
  road?: string;
  block?: string;
  flat?: string;
  /** As written, not checked */
  village?: string;
  /** As written, not checked */
  postOffice?: string;
  /** As written: the place before the district, when it is not in the data */
  area?: string;
  upazila?: string;
  thana?: string;
  district?: string;
  division?: string;
  postcode?: string;
  /**
   * - `high`: the district is known, and an upazila, thana or postcode agrees with it
   * - `medium`: something was corrected, assumed or could not be checked
   * - `low`: no district, several equal matches, or parts that contradict each other
   */
  confidence: "high" | "medium" | "low";
  /** The places to choose from, when several match equally well */
  candidates?: AddressCandidate[];
  /** The text that was not understood */
  unparsed: string;
}

type ValueField = "house" | "road" | "block" | "flat";
type PlaceField = "upazila" | "thana" | "district" | "division";
type TextField = PlaceField | "village" | "postOffice";
type Label = ValueField | TextField | "postcode";

interface Token {
  text: string;
  start: number;
  end: number;
  segment: number;
  /** A colon follows, so the token is a label of what comes next */
  colon: boolean;
  used: boolean;
}

interface Place {
  kind: "upazila" | "thana";
  name: string;
  district: string;
  division: string;
}

const LABELS: Record<Label, string[]> = {
  house: ["house", "hs", "h", "holding", "বাসা", "বাড়ি", "বাড়ী", "হাউজ", "হাউস", "হোল্ডিং"],
  road: ["road", "rd", "r", "রোড", "সড়ক", "রাস্তা"],
  block: ["block", "blk", "ব্লক"],
  flat: ["flat", "apt", "apartment", "ফ্ল্যাট", "ফ্লাট"],
  village: ["village", "vill", "vil", "গ্রাম"],
  postOffice: ["post", "post office", "po", "ডাকঘর", "ডাক", "পোস্ট", "পোস্ট অফিস", "পোঃ"],
  postcode: ["postcode", "post code", "postal code", "zip", "zip code", "পোস্টকোড", "পোস্ট কোড"],
  upazila: ["upazila", "upazilla", "upozila", "উপজেলা"],
  thana: ["thana", "ps", "police station", "থানা"],
  district: ["district", "dist", "zila", "zilla", "জেলা", "জিলা"],
  division: ["division", "বিভাগ"],
};
const VALUE_FIELDS: string[] = ["house", "road", "block", "flat"];
const NUMBER_WORDS = ["no", "number", "নং", "নম্বর"];
const COUNTRY = ["bangladesh", "বাংলাদেশ"];
const ROAD_WORDS = ["road", "rd", "avenue", "ave", "street", "lane", "রোড", "সড়ক", "রাস্তা", "এভিনিউ", "লেন"];

// The longest name in the data has four words ("Cox's Bazar Sadar" has three).
const MAX_NAME_WORDS = 4;
// A real address is far shorter. Much longer text could block the caller or overflow the stack.
const MAX_ADDRESS_LENGTH = 1000;
// Misspellings score 0.84 and more in suggest(). Different names score less.
const MIN_SUGGEST_SCORE = 0.82;

const toEnglishDigits = (value: string): string =>
  value.replace(/[০-৯]/g, (digit) => String(digit.charCodeAt(0) - 0x09e6));

// Lower-case key of a name. Spellings that differ only in punctuation, or in a
// long or short Bengali vowel, get the same key.
const keyOf = (value: string): string =>
  toEnglishDigits(value)
    .normalize("NFC")
    .toLowerCase()
    .replace(/['‘’`.\u200b-\u200d]/g, "")
    .replace(/ঃ$/, "")
    .replace(/ী/g, "ি")
    .replace(/ূ/g, "ু")
    .replace(/[\s\-–—]+/g, " ")
    .trim();

const labelByKey = new Map<string, Label>();
(Object.keys(LABELS) as Label[]).forEach((label) =>
  LABELS[label].forEach((word) => labelByKey.set(keyOf(word), label))
);
const numberWords = new Set(NUMBER_WORDS.map(keyOf));
const countryKeys = new Set(COUNTRY.map(keyOf));
const roadWords = new Set(ROAD_WORDS.map(keyOf));

const nameIndex = (
  units: { name: string; nameBn: string }[],
  aliases: Readonly<Record<string, string>>
): Map<string, string> => {
  const index = new Map<string, string>();
  Object.entries(aliases).forEach(([alias, name]) => index.set(keyOf(alias), name));
  units.forEach(({ name, nameBn }) => index.set(keyOf(name), name).set(keyOf(nameBn), name));
  return index;
};
const districtByKey = nameIndex(districtData, districtAliases);
const divisionByKey = nameIndex(divisionData, divisionAliases);
const divisionOf = new Map(districtData.map((district) => [district.name, district.division]));
const districtOfPostcode = new Map(postalData.map((row) => [row.postcode, row.district]));

const placesByKey = new Map<string, Place[]>();
const addPlace = (place: Place, nameBn: string): void =>
  new Set([keyOf(place.name), keyOf(nameBn)]).forEach((key) =>
    placesByKey.set(key, [...(placesByKey.get(key) ?? []), place])
  );
upazilaData.forEach(({ upazila, upazilaBn, district, division }) =>
  addPlace({ kind: "upazila", name: upazila, district, division }, upazilaBn)
);
thanaData.forEach(({ thana, thanaBn, district, division }) =>
  addPlace({ kind: "thana", name: thana, district, division }, thanaBn)
);

const labelOf = (text: string): Label | undefined =>
  // "P/O" is one label; in "House/Holding" the first word is enough
  labelByKey.get(keyOf(text.replace(/\//g, ""))) ?? labelByKey.get(keyOf(text.split("/")[0]));

const tokenize = (text: string): Token[] => {
  const tokens: Token[] = [];
  let segment = 0;
  let previousEnd = 0;

  const push = (word: string, start: number): void => {
    // "Dhaka-1209" and "Road-5" are two tokens, "12-A" and "B-4" are one
    const hyphen = word.search(/[-–—]/);
    const left = word.slice(0, hyphen);
    if (hyphen > 0 && !/[0-9০-৯]/.test(left) && (hyphen > 1 || /^[hr]$/i.test(left))) {
      push(left, start);
      push(word.slice(hyphen + 1), start + hyphen + 1);
      return;
    }
    const clean = word.replace(/^[-–—./]+/, "").replace(/[-–—./]+$/, "");
    if (clean) {
      const from = start + word.indexOf(clean);
      tokens.push({ text: clean, start: from, end: from + clean.length, segment, colon: false, used: false });
    }
  };

  const words = /[^\s:：#=,;।|()[\]]+/g;
  for (let match = words.exec(text); match; match = words.exec(text)) {
    const gap = text.slice(previousEnd, match.index);
    if (/[,;।|()[\]\n]/.test(gap)) segment++;
    const last = tokens[tokens.length - 1];
    if (last && /[:：]/.test(gap)) last.colon = true;
    push(match[0], match.index);
    if (match[0].endsWith("ঃ") && tokens.length > 0) {
      // Often typed in place of a colon: "গ্রামঃ"
      tokens[tokens.length - 1].colon = true;
    }
    previousEnd = match.index + match[0].length;
  }
  return tokens;
};

// Neighbouring tokens that are not used yet, in the same comma-separated part
const freeRuns = (tokens: Token[], skip = new Set<Token>()): Token[][] => {
  const isFree = (token: Token): boolean => !token.used && !skip.has(token);
  const runs: Token[][] = [];
  tokens.forEach((token, i) => {
    if (!isFree(token)) return;
    const previous = tokens[i - 1];
    if (previous && isFree(previous) && previous.segment === token.segment) {
      runs[runs.length - 1].push(token);
    } else {
      runs.push([token]);
    }
  });
  return runs;
};

// A label at a position, of two words ("post office") or one
const labelAt = (run: Token[], i: number): { label: Label; length: number } | undefined => {
  const two = run[i + 1] && !run[i].colon && labelByKey.get(keyOf(`${run[i].text} ${run[i + 1].text}`));
  if (two) return { label: two, length: 2 };
  const one = labelOf(run[i].text);
  return one && { label: one, length: 1 };
};

const isValue = (label: Label, text: string): boolean => {
  if (label === "postcode") return /^[0-9]{4}$/.test(text);
  // "Satmasjid Road 1209" ends with a postcode, not with a road number
  if (label === "road" && /^[0-9]{4}$/.test(text)) return false;
  if (/[0-9]/.test(text)) return text.length <= 12;
  return (label === "block" || label === "flat") && (/^[a-z]$/i.test(text) || /^[\u0980-\u09ff]{1,3}$/.test(text));
};

const findPlaces = (key: string, district?: string, division?: string): Place[] => {
  const isInside = (place: Place): boolean =>
    (!district || place.district === district) && (!division || place.division === division);
  if (district && (key === "sadar" || key === "সদর")) {
    // "Sadar, Bogra" is Bogra Sadar
    const sadar = upazilaData.filter((u) => u.district === district && /\bsadar\b/i.test(u.upazila));
    return sadar.length === 1 ? [{ kind: "upazila", name: sadar[0].upazila, district, division: sadar[0].division }] : [];
  }
  return (placesByKey.get(key) ?? []).filter(isInside);
};

// The one name that a misspelled name can stand for
const correctSpelling = (
  text: string,
  types: ("district" | "upazila" | "thana")[],
  district?: string
): string | undefined => {
  const [first, second] = suggest(text, { types, limit: 2, ...(district && { within: { district } }) });
  const isClear = first && first.score >= MIN_SUGGEST_SCORE && (!second || first.score - second.score >= 0.03);
  const name = /[\u0980-\u09ff]/.test(text) ? first?.nameBn : first?.name;
  return isClear && text.length >= 4 && name && Math.abs(name.length - text.length) <= 2 ? first.name : undefined;
};

/**
 * Read a free-text address in English, Bengali or both into its fields.
 * Works offline and never throws. Bad input gives an empty result, and text of
 * more than 1,000 characters is returned as unparsed.
 * @param address - The address as a user typed or pasted it
 * @returns The fields that were understood, how sure the result is, and the text that was left over
 */
export const parseAddress = (address: string): ParsedAddress => {
  const result: ParsedAddress = { confidence: "low", unparsed: "" };
  if (typeof address !== "string") {
    return result;
  }
  if (address.length > MAX_ADDRESS_LENGTH) {
    return { ...result, unparsed: address };
  }

  const tokens = tokenize(address);
  const written = (run: Token[]): string => address.slice(run[0].start, run[run.length - 1].end);
  const use = (run: Token[]): void => run.forEach((token) => (token.used = true));
  let isCertain = true;
  let hasConflict = false;

  // 1. House, road, block, flat and a labelled postcode: a label and one value
  freeRuns(tokens).forEach((run) => {
    for (let i = 0; i < run.length; i++) {
      const found = !run[i].used && labelAt(run, i);
      if (!found || !(found.label === "postcode" || VALUE_FIELDS.includes(found.label))) continue;
      const field = found.label as ValueField | "postcode";
      if (result[field]) continue;

      let next = i + found.length;
      while (run[next] && numberWords.has(keyOf(run[next].text))) next++;
      // "House 12", or the other way round with a number word: "১২ নং বাসা"
      const isBefore = i > 1 && numberWords.has(keyOf(run[i - 1].text)) && !run[i - 2].used;
      const value = isBefore ? run[i - 2] : run[next];
      const text = value && toEnglishDigits(value.text);
      if (!text || !isValue(field, text)) continue;
      result[field] = text;
      use(isBefore ? run.slice(i - 2, i + found.length) : run.slice(i, next + 1));
    }
  });

  // 2. A postcode without a label: the last four-digit number, a known one first
  if (!result.postcode) {
    const numbers = tokens
      .filter((token) => !token.used && /^[1-9][0-9]{3}$/.test(toEnglishDigits(token.text)))
      .reverse();
    const token = numbers.find((t) => districtOfPostcode.has(toEnglishDigits(t.text))) ?? numbers[0];
    if (token) {
      result.postcode = toEnglishDigits(token.text);
      token.used = true;
    }
  }

  // 3. The other labels: "Village: Rampur", or "Savar Upazila"
  const labelled: Partial<Record<PlaceField, { value: Token[]; all: Token[] }>> = {};
  const failed = new Set<Token>();
  freeRuns(tokens).forEach((run) => {
    const labels: { field: TextField; from: number; to: number }[] = [];
    for (let i = 0; i < run.length; i++) {
      const found = labelAt(run, i);
      if (!found) continue;
      if (found.label !== "postcode" && !VALUE_FIELDS.includes(found.label)) {
        labels.push({ field: found.label as TextField, from: i, to: i + found.length });
      }
      i += found.length - 1;
    }
    const isBeforeValue = labels.some(({ from, to }) => from === 0 || run[to - 1].colon);
    labels.forEach(({ field, from, to }, n) => {
      const value = isBeforeValue
        ? run.slice(to, labels[n + 1]?.from)
        : run.slice(labels[n - 1]?.to ?? 0, from);
      if (value.length === 0) return;
      // "Post Office Road" is the name of a road
      if (!run[to - 1].colon && roadWords.has(keyOf(value[value.length - 1].text))) return;
      const all = isBeforeValue ? [...run.slice(from, to), ...value] : [...value, ...run.slice(from, to)];
      if (field === "village" || field === "postOffice") {
        if (!result[field]) {
          result[field] = written(value);
          use(all);
        }
      } else if (!labelled[field]) {
        labelled[field] = { value, all };
        all.forEach((token) => failed.add(token));
      }
    });
  });
  const accept = (field: PlaceField): void => {
    use(labelled[field]?.all ?? []);
    labelled[field]?.all.forEach((token) => failed.delete(token));
  };

  // 4. Division and district with a label
  let division: string | undefined;
  let district: string | undefined;
  if (labelled.division) {
    division = divisionByKey.get(keyOf(written(labelled.division.value)));
    if (division) accept("division");
  }
  if (labelled.district) {
    const text = written(labelled.district.value);
    district = districtByKey.get(keyOf(text));
    if (!district) {
      district = correctSpelling(text, ["district"]);
      isCertain = isCertain && !district;
    }
    if (district) accept("district");
  }
  const isDistrictLabelled = district !== undefined;
  const postcodeDistrict = districtOfPostcode.get(result.postcode ?? "");

  // 5. Names without a label, from right to left: the district first, then the place inside it
  let places: Place[] = [];
  const setPlaces = (found: Place[]): void => {
    places = found;
    if (found.length > 0 && !district && found.every((place) => place.district === found[0].district)) {
      district = found[0].district;
    }
  };
  // Without a district the postcode can tell equal names apart
  const search = (key: string): Place[] => {
    const found = findPlaces(key, district, division);
    const near = found.filter((place) => place.district === postcodeDistrict);
    return !district && near.length > 0 ? near : found;
  };

  const readLabelledPlace = (): void =>
    (["upazila", "thana"] as const).forEach((field) => {
      const part = labelled[field];
      if (!part || places.length > 0) return;
      const text = written(part.value);
      let found = search(keyOf(text));
      if (found.length === 0) {
        const name = correctSpelling(text, ["upazila", "thana"], district);
        found = name ? search(keyOf(name)) : [];
        isCertain = isCertain && found.length === 0;
      }
      // Upazilas are often called thana, so only the label "upazila" is taken literally
      const upazilas = found.filter((place) => place.kind === "upazila");
      setPlaces(field === "upazila" && upazilas.length > 0 ? upazilas : found);
      if (found.length > 0) accept(field);
    });
  if (district) readLabelledPlace();

  // The district name can also be the name of a division: "Barguna, Barisal"
  let divisionOnly: string | undefined;
  const readName = (run: Token[]): boolean => {
    const key = keyOf(written(run));
    if (countryKeys.has(key)) return true;
    if (!district) {
      district = districtByKey.get(key);
      if (district) {
        divisionOnly = divisionByKey.get(key);
        return true;
      }
    } else if (places.length === 0 && search(key).length > 0) {
      // First, because Khagrachhari upazila has a spelling of its district as its name
      setPlaces(search(key));
      return true;
    } else if (districtByKey.get(key) === district || divisionByKey.get(key) === divisionOf.get(district)) {
      return true;
    }
    if (places.length > 0) return false;

    const found = search(key);
    if (found.length > 0) {
      setPlaces(found);
      return true;
    }
    if (!divisionOnly || isDistrictLabelled || (postcodeDistrict && postcodeDistrict === district)) return false;
    const other = districtByKey.get(key);
    if (other && divisionOf.get(other) === divisionOnly) {
      district = other;
      divisionOnly = undefined;
      return true;
    }
    const inDivision = findPlaces(key, undefined, divisionOnly);
    if (inDivision.length === 0) return false;
    division = divisionOnly;
    district = undefined;
    divisionOnly = undefined;
    isCertain = false;
    setPlaces(inDivision);
    return true;
  };

  const namedRuns = freeRuns(tokens, failed).reverse();
  namedRuns.forEach((run) => {
    let end = run.length;
    while (end > 0) {
      let length = Math.min(end, MAX_NAME_WORDS);
      while (length > 0 && !readName(run.slice(end - length, end))) length--;
      if (length === 0) break;
      use(run.slice(end - length, end));
      end -= length;
      // "Uttar Kaliganj" is perhaps not Kaliganj
      if (end > 0 && places.length > 0) isCertain = false;
    }
  });
  const lastRun = namedRuns.find((run) => !run[0].used);
  if (!district && places.length === 0 && !postcodeDistrict && lastRun && !labelled.district) {
    district = correctSpelling(written(lastRun), ["district"]);
    if (district) {
      use(lastRun);
      isCertain = false;
    }
  }
  if (!district && places.length === 0) district = postcodeDistrict;
  readLabelledPlace();

  // 6. Put the result together and check that the parts agree
  if (places.length === 1) {
    result[places[0].kind] = places[0].name;
  } else if (places.length > 1) {
    result.candidates = places.map((place) => ({
      [place.kind]: place.name,
      district: place.district,
      division: place.division,
    }));
  }
  if (district) {
    const own = divisionOf.get(district);
    hasConflict = (division !== undefined && division !== own) || (postcodeDistrict ?? district) !== district;
    division = own;
    result.district = district;
  }
  if (division) result.division = division;

  if (district && places.length === 0 && failed.size === 0) {
    const run = freeRuns(tokens).pop();
    const isPlaceName =
      run &&
      run.length <= MAX_NAME_WORDS &&
      /[a-z\u0985-\u09b9]/i.test(written(run)) &&
      !/[0-9০-৯]{4}/.test(written(run)) &&
      !run.some((token) => labelOf(token.text)) &&
      !roadWords.has(keyOf(run[run.length - 1].text));
    if (run && isPlaceName) {
      result.area = written(run);
      use(run);
      isCertain = false;
    }
  }

  result.unparsed = freeRuns(tokens).map(written).join(", ");
  if (district && !hasConflict && failed.size === 0 && !result.candidates) {
    const isConfirmed = places.length === 1 || postcodeDistrict === district;
    const isPostcodeKnown = !result.postcode || postcodeDistrict !== undefined;
    result.confidence = isConfirmed && isPostcodeKnown && isCertain ? "high" : "medium";
  }
  return result;
};
