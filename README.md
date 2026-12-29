# Bangladesh Address (division, district, upazila, thana)

[![npm version](https://img.shields.io/npm/v/@bangladeshi/bangladesh-address)](https://www.npmjs.com/package/@bangladeshi/bangladesh-address)
[![npm downloads](https://img.shields.io/npm/dm/@bangladeshi/bangladesh-address)](https://www.npmjs.com/package/@bangladeshi/bangladesh-address)
[![CI/CD](https://github.com/rajuAhmed1705/bangladesh-address/actions/workflows/npm.yml/badge.svg)](https://github.com/rajuAhmed1705/bangladesh-address/actions/workflows/npm.yml)
[![license](https://img.shields.io/npm/l/@bangladeshi/bangladesh-address)](https://github.com/rajuAhmed1705/bangladesh-address/blob/master/LICENSE)

Divisions, districts, upazilas and thanas of Bangladesh as a typed npm package with zero dependencies. Use it to build address forms and cascading dropdowns, validate location names, or look up which district and division a place belongs to. The same data is also available as SQL and MongoDB dumps and as plain JSON for projects that do not use JavaScript.

**[Try the live demo](https://rajuahmed1705.github.io/bangladesh-address/)** to see the dropdowns work in your browser.

[![Cascading dropdowns for division, district, upazila and thana, with a switch between English and Bengali names](https://raw.githubusercontent.com/rajuAhmed1705/bangladesh-address/master/docs/demo.png)](https://rajuahmed1705.github.io/bangladesh-address/)

## Quick Start

```bash
npm install @bangladeshi/bangladesh-address
```

A cascading division → district → upazila selection, which is what most address forms need:

```javascript
import {
  allDivision,
  districtsOf,
  upazilaNamesOf,
  thanaNamesOf,
} from '@bangladeshi/bangladesh-address'

// 1. All divisions, for the first dropdown
allDivision()
// ['Barisal', 'Chattogram', 'Dhaka', 'Mymensingh', 'Khulna', 'Rajshahi', 'Rangpur', 'Sylhet']

// 2. Districts of the selected division
districtsOf('Dhaka')
// ['Dhaka', 'Faridpur', 'Gazipur', 'Gopalganj', 'Kishoreganj', ...] (13 districts)

// 3. Upazilas of the selected district
upazilaNamesOf('Gazipur')
// ['Gazipur Sadar-Joydebpur', 'Kaliakior', 'Kapasia', 'Sripur', 'Kaliganj']

// 4. Thanas, for the districts that have them (empty array otherwise)
thanaNamesOf('Dhaka')
// ['Kotwali', 'Mohammadpur', 'Lalbagh', 'Sutrapur', ...] (15 thanas)
```

Good to know:

- Works with `require`, `import` and TypeScript. Type definitions are included.
- Every function is synchronous and the data is bundled, so there are no network calls.
- Names are matched case-insensitively and whitespace is trimmed.
- Unknown names return an empty array, `false` or `undefined`. With string inputs, nothing throws.
- Current official spellings such as `Barishal`, `Cumilla`, `Jashore` and `Bogura` are accepted. See [Spelling Variants](#spelling-variants).
- Every division, district, upazila and thana also has its Bengali name. See [Bengali Names](#bengali-names).

A plain-text summary of the whole API for AI coding assistants is in [llms.txt](https://github.com/rajuAhmed1705/bangladesh-address/blob/master/llms.txt).

## Data Coverage

- **8 Divisions** - All administrative divisions
- **64 Districts** - All districts
- **496 Upazilas**
- **29 Thanas** - Metropolitan police stations in Dhaka, Chattogram, Rajshahi, Khulna, plus Tongi East and Tongi West (Gazipur) and Siddirgonj (Narayanganj)
- **12 City Corporations** - Urban administrative units from BBS/COD-AB
- **1,349 Postal Codes** - Post offices, postal thanas, districts and divisions
- **Bengali names** - For every division, district, upazila and thana
- **Geocodes and coordinates** - BBS geocode and centre point for divisions, districts and upazilas
- **Population** - 2022 figures for divisions and districts
- **Change history** - The first records of how the units changed, each with its official source

City corporations, postal codes, geocodes, population and the change history are data files without functions yet. See [Data files](#data-files).

## Installation

```bash
npm i @bangladeshi/bangladesh-address
```

Upgrading from 2.x? See the [migration guide](docs/MIGRATION.md#migration-guide-v2x-to-v300).

## Usage

### CommonJS
```javascript
const address = require('@bangladeshi/bangladesh-address')
```

### ES Modules / TypeScript
```typescript
import { allDivision, districtsOf, upazilasOf, DivisionName } from '@bangladeshi/bangladesh-address'
```

The package is CommonJS and has no `default` export of its own. Use named imports, or `import * as address from '@bangladeshi/bangladesh-address'`.

## API Reference

### Division

```javascript
allDivision()
// Returns: ['Barisal', 'Chattogram', 'Dhaka', ...]

divisionalDataOf("Dhaka")
// Returns: All districts and upazilas of Dhaka division
// Division names can be passed as a string or as DivisionName.Dhaka

getDivision("Dhaka")
// Returns: Array of all upazila objects in Dhaka division (the same as upazilasOfDivision("Dhaka"))
```

### Districts

```javascript
districtsOf("Dhaka")
// Returns: Districts of Dhaka division

allDistricts()
// Returns: Array of all 64 district names
```

### Upazilas

```javascript
upazilasOf("Tangail")
// Returns: Array of upazila objects for Tangail district

upazilaNamesOf("Tangail")
// Returns: Array of upazila names (strings) for Tangail district

allUpazila()
// Returns: Array of all 496 upazila names

isUpazila("Savar")
// Returns: true (Savar is an upazila)

getUpazila("Savar")
// Returns: { upazila: "Savar", upazilaBn: "সাভার", district: "Dhaka", division: "Dhaka" }

getUpazila("Kaliganj", "Satkhira")
// Returns: { upazila: "Kaliganj", upazilaBn: "কালিগঞ্জ", district: "Satkhira", division: "Khulna" }

findUpazilas("Kaliganj")
// Returns: the 4 upazila objects with this name, in Gazipur, Jhenaidah, Satkhira and Lalmonirhat
```

Ten upazila names exist in more than one district. For such a name, `getUpazila(name)` and `getDistrictOfUpazila(name)` return only one of the upazilas. Pass the district as the second argument, or use `findUpazilas(name)` to get all of them.

### Thanas (Police Stations)

```javascript
allThana()
// Returns: Array of all 29 thana objects

allThanaNames()
// Returns: Array of all 29 thana names (strings)

thanasOf("Dhaka")
// Returns: Array of thana objects for Dhaka (15 thanas)

thanaNamesOf("Dhaka")
// Returns: Array of thana names (strings) for Dhaka

isThana("Gulshan")
// Returns: true (Gulshan is a metropolitan thana)

isThana("Savar")
// Returns: false (Savar is an upazila, not a thana)

isThana("Kotwali", "Dhaka")
// Returns: true (disambiguate with district context)

getThana("Gulshan")
// Returns: { thana: "Gulshan", thanaBn: "গুলশান", district: "Dhaka", division: "Dhaka", type: "thana" }

getThana("Kotwali", "Chattogram")
// Returns: { thana: "Kotwali", thanaBn: "কোতোয়ালী", district: "Chattogram", division: "Chattogram", type: "thana" }

findThanas("Kotwali")
// Returns: the 2 thana objects with this name, in Dhaka and Chattogram
```

### Bengali Names

Every upazila object has `upazilaBn` and every thana object has `thanaBn`. Division and district names in Bengali come from their own functions, in the same order as the English ones:

```javascript
allDivisionBn()
// Returns: ['বরিশাল', 'চট্টগ্রাম', 'ঢাকা', 'ময়মনসিংহ', 'খুলনা', 'রাজশাহী', 'রংপুর', 'সিলেট']
// Same order as allDivision()

allDistrictsBn()
// Returns: ['বরগুনা', 'বরিশাল', 'ভোলা', 'ঝালকাঠি', ...] (64 names, same order as allDistricts())

districtsOfBn("Dhaka")
// Returns: ['ঢাকা', 'ফরিদপুর', 'গাজীপুর', 'গোপালগঞ্জ', ...] (same order as districtsOf("Dhaka"))

upazilasOf("Tangail").map((u) => u.upazilaBn)
// Returns: ['টাঙ্গাইল সদর', 'সখিপুর', 'বাসাইল', ...]

getThana("Tongi East").thanaBn
// Returns: "টঙ্গী পূর্ব"
```

The spellings are the official ones, from the Bangladesh National Portal and the government portals of the districts, upazilas and police units. To search with Bengali text, use [`suggest()`](#suggest-autocomplete).

### Validation Functions

```javascript
isValidDivision("Dhaka")
// Returns: true

isValidDivision("InvalidName")
// Returns: false

isValidDistrict("Tangail")
// Returns: true

isValidDistrict("Savar")
// Returns: false (Savar is an upazila, not a district)
```

### Spelling Variants

The dataset uses one spelling for each name, and returned values always use that spelling. Functions that take a district or division name also accept common alternatives, including the official names adopted in 2018:

| You can pass | Dataset spelling |
|--------------|------------------|
| Barishal | Barisal (district and division) |
| Chittagong | Chattogram (district and division) |
| Bogura | Bogra |
| Cumilla | Comilla |
| Jashore | Jessore |
| Chapai Nawabganj | Chapainawabganj |
| Coxs Bazar, Cox Bazar | Cox's Bazar |
| Jhalakathi, Jhalokathi | Jhalokati |
| Khagrachhari | Khagrachari |
| Laxmipur | Lakshmipur |
| Maulvibazar, Moulvi Bazar | Moulvibazar |
| Netrakona | Netrokona |
| Jaipurhat | Joypurhat |

```javascript
upazilaNamesOf("Cumilla")
// Returns: the upazilas of Comilla district

getDivisionOfDistrict("Jashore")
// Returns: "Khulna"

isValidDistrict("Bogura")
// Returns: true

searchLocations("Cumilla")
// Returns: [{ name: "Comilla", type: "district", division: "Chattogram" }, ...]
```

The full lists are exported as `districtAliases` and `divisionAliases`. Aliases apply to district and division names only; upazila and thana names must use the dataset spelling. In `searchLocations`, an alias is resolved once it is typed in full: `"Cumilla"` finds Comilla, but the partial `"Cumil"` does not.

### Reverse Lookups

```javascript
getDivisionOfDistrict("Tangail")
// Returns: "Dhaka"

getDivisionOfDistrict("Cox's Bazar")
// Returns: "Chattogram"

getDistrictOfUpazila("Savar")
// Returns: "Dhaka"

getDistrictOfUpazila("Kaliganj", "Dhaka")
// Returns: "Gazipur" (the division narrows the search)
```

The division is not always enough: Kaliganj, Phulbari, Pirganj and Shibganj each exist twice in one division. To be sure, use `getUpazila(name, district)` or `findUpazilas(name)`.

### Get Upazilas by Division

```javascript
upazilasOfDivision("Sylhet")
// Returns: Array of all upazila objects in Sylhet division

upazilaNamesOfDivision("Sylhet")
// Returns: Array of all upazila names (strings) in Sylhet division
```

### Search Locations

```javascript
searchLocations("pur")
// Returns: Array of matching locations across divisions, districts, upazilas, and thanas
// [
//   { name: "Rangpur", type: "division" },
//   { name: "Pirojpur", type: "district", division: "Barisal" },
//   { name: "Chandpur", type: "district", division: "Chattogram" },
//   ... more matches
// ]
```

### Suggest (Autocomplete)

Bilingual (English and Bengali) search with alias, phonetic, and typo-tolerant ranking:

```javascript
suggest("kaligonj", { within: { district: "Gazipur" }, limit: 5 })
// [
//   {
//     type: "upazila",
//     name: "Kaliganj",
//     nameBn: "কালীগঞ্জ",
//     path: { division: "Dhaka", district: "Gazipur", upazila: "Kaliganj" },
//     label: "Kaliganj, Gazipur, Dhaka",
//     labelBn: "কালীগঞ্জ, গাজীপুর, ঢাকা",
//     score: 0.89
//   }
// ]

suggest("মিরপুর")
// [
//   {
//     type: "upazila",
//     name: "Mirpur",
//     nameBn: "মিরপুর",
//     path: { division: "Khulna", district: "Kushtia", upazila: "Mirpur" },
//     label: "Mirpur, Kushtia, Khulna",
//     labelBn: "মিরপুর, কুষ্টিয়া, খুলনা",
//     score: 1
//   },
//   {
//     type: "thana",
//     name: "Mirpur",
//     nameBn: "মিরপুর",
//     path: { division: "Dhaka", district: "Dhaka", thana: "Mirpur" },
//     label: "Mirpur, Dhaka, Dhaka",
//     labelBn: "মিরপুর, ঢাকা, ঢাকা",
//     score: 1
//   },
//   ...
// ]
```

Options:
- `within`: filter results by `{ division?, district? }` (English, aliases, or Bengali)
- `types`: restrict to `("division" | "district" | "upazila" | "thana")[]`
- `limit`: maximum number of results (default `10`)

Results are sorted by score. When names tie, as the two Mirpurs above do, divisions come first, then districts, upazilas and thanas.

### Parse an Address

`parseAddress(address)` reads a whole address, in English, Bengali or both, into its fields. It works offline. It has its own import path, because it loads the postal codes (about 200 KB), which the other functions do not need:

```javascript
import { parseAddress } from '@bangladeshi/bangladesh-address/build/parse-address'

parseAddress('House 12, Road 5, Dhanmondi, Dhaka 1209')
// { house: "12", road: "5", thana: "Dhanmondi", district: "Dhaka", division: "Dhaka",
//   postcode: "1209", confidence: "high", unparsed: "" }

parseAddress('Kaliganj') // four districts have an upazila with this name
// { candidates: [{ upazila: "Kaliganj", district: "Gazipur", division: "Dhaka" }, ...],
//   confidence: "low", unparsed: "" }
```

- Possible fields: `house`, `road`, `block`, `flat`, `village`, `postOffice`, `area`, `upazila`, `thana`, `district`, `division` and `postcode`. A field that was not found is left out.
- `village`, `postOffice` and `area` are returned as written and are not checked. `area` is the place before the district when it is not in the data, for example `Banani`.
- `confidence` is `high` when an upazila, thana or postcode agrees with the district, `medium` when something was corrected, assumed or could not be checked, and `low` when there is no district, several places match, or the parts contradict each other. Let the user confirm a result that is not `high`.
- `unparsed` is the text that was not understood.

### Raw Data Access

```javascript
import { upazilaData, thanaData } from '@bangladeshi/bangladesh-address'

// upazilaData: Array of all 496 upazila objects
// thanaData: Array of all 29 thana objects
```

### Types

```typescript
import { DivisionName, DistrictName, Upazila, Thana, SearchResult, SuggestResult, SuggestOptions } from '@bangladeshi/bangladesh-address'

// Division enum
DivisionName.Dhaka
DivisionName.Chattogram
DivisionName.Mymensingh
DivisionName.Khulna
DivisionName.Rajshahi
DivisionName.Rangpur
DivisionName.Sylhet
DivisionName.Barisal

// DistrictName type (all 64 districts)
type DistrictName = "Dhaka" | "Chattogram" | "Khulna" | ... // 64 districts

// Upazila interface
interface Upazila {
  upazila: string;
  upazilaBn?: string;
  district: string;
  division: string;
}

// Thana interface
interface Thana {
  thana: string;
  thanaBn?: string;
  district: string;
  division: string;
  type: "thana";
}

// One suggest() result
interface SuggestResult {
  type: "division" | "district" | "upazila" | "thana";
  name: string;
  nameBn?: string;
  path: { division: string; district?: string; upazila?: string; thana?: string };
  label: string;
  labelBn?: string;
  score: number;
}
```

The Bengali fields are optional in the types, but in the bundled data every upazila and thana has one.

## Thana Distribution

| District | Thana Count |
|------|-------------|
| Dhaka | 15 |
| Chattogram | 6 |
| Khulna | 3 |
| Rajshahi | 2 |
| Gazipur | 2 |
| Narayanganj | 1 |

## Database Dumps (For Non-JavaScript Projects)

If you're using PHP, Python, Java, Go, Ruby, or any other language, you can use our pre-built database dumps instead of the npm package.

### Available Formats

| Database | File |
|----------|------|
| MySQL | [`db/mysql/bangladesh-address.sql`](db/mysql/bangladesh-address.sql) |
| PostgreSQL | [`db/postgresql/bangladesh-address.sql`](db/postgresql/bangladesh-address.sql) |
| SQLite | [`db/sqlite/bangladesh-address.sql`](db/sqlite/bangladesh-address.sql) |
| MongoDB | [`db/mongodb/`](db/mongodb/) |

### Quick Import

```bash
# MySQL
mysql -u username -p database_name < db/mysql/bangladesh-address.sql

# PostgreSQL
psql --single-transaction -v ON_ERROR_STOP=1 -U username -d database_name -f db/postgresql/bangladesh-address.sql

# SQLite
sqlite3 bangladesh.db < db/sqlite/bangladesh-address.sql

# MongoDB (repeat for districts, upazilas and thanas)
mongoimport --db bangladesh --collection divisions --drop --file db/mongodb/divisions.json --jsonArray
```

With the two `psql` options the import stops at the first error and changes nothing in that case. `--drop` removes the collection before the import, together with any index or document you added to it yourself; without it, an import over an older version keeps the old documents.

See [db/README.md](db/README.md) for full documentation, schema details, and example queries.

### Raw JSON over HTTP

The data can also be fetched directly, without installing anything:

| Data | URL |
|------|-----|
| Upazilas (with district and division) | `https://cdn.jsdelivr.net/npm/@bangladeshi/bangladesh-address/build/json/bd-upazila.json` |
| Thanas | `https://cdn.jsdelivr.net/npm/@bangladeshi/bangladesh-address/build/json/bd-thana.json` |
| Divisions | `https://cdn.jsdelivr.net/npm/@bangladeshi/bangladesh-address/build/json/bd-division.json` |
| Districts | `https://cdn.jsdelivr.net/npm/@bangladeshi/bangladesh-address/build/json/bd-district.json` |
| City corporations | `https://cdn.jsdelivr.net/npm/@bangladeshi/bangladesh-address/build/json/bd-city-corporation.json` |
| Geocodes and coordinates | `https://cdn.jsdelivr.net/npm/@bangladeshi/bangladesh-address/build/json/bd-geo.json` |
| Population (2022) | `https://cdn.jsdelivr.net/npm/@bangladeshi/bangladesh-address/build/json/bd-population.json` |
| Postal codes | `https://cdn.jsdelivr.net/npm/@bangladeshi/bangladesh-address/build/json/bd-postal.json` |
| Change history (since 3.2.0) | `https://cdn.jsdelivr.net/npm/@bangladeshi/bangladesh-address/build/json/bd-changes.json` |

Add a version after the package name (for example `bangladesh-address@3.2.0`) to pin the data to a release.

### Data files

The same files are inside the npm package, so you can also load them directly:

```javascript
const postal = require('@bangladeshi/bangladesh-address/build/json/bd-postal.json')
```

With `import` instead of `require`:

- TypeScript needs `"resolveJsonModule": true` in `tsconfig.json`. With `"module": "commonjs"` it also needs `"esModuleInterop": true`, or write `import * as postal from ...`.
- A Node ES module needs the JSON attribute: `import postal from '@bangladeshi/bangladesh-address/build/json/bd-postal.json' with { type: 'json' }`. The same holds for TypeScript with `"module": "nodenext"` in an ES module file. `with` needs Node 18.20, 20.10 or later.
- Bundlers such as Vite need nothing extra.

One record from each file:

```javascript
// bd-division.json (8 records)
{ name: "Barisal", nameBn: "বরিশাল" }

// bd-district.json (64 records)
{ name: "Bagerhat", division: "Khulna", nameBn: "বাগেরহাট" }

// bd-upazila.json (496 records)
{ upazila: "Amtali", upazilaBn: "আমতলী", district: "Barguna", division: "Barisal" }

// bd-thana.json (29 records)
{ thana: "Kotwali", thanaBn: "কোতোয়ালী", district: "Dhaka", division: "Dhaka", type: "thana" }

// bd-city-corporation.json (12 records)
{ name: "Barishal City Corporation", district: "Barisal", division: "Barisal", bbsCode: "BD10065000" }

// bd-geo.json: { divisions: [...], districts: [...], upazilas: [...] }
{ name: "Barisal", bbsCode: "BD10", lat: 22.39284, lng: 90.40639 }
{ name: "Bagerhat", division: "Khulna", bbsCode: "BD4001", lat: 22.32885, lng: 89.74397 }
{ upazila: "Amtali", district: "Barguna", division: "Barisal", bbsCode: "BD10040009", lat: 22.1465, lng: 90.27004 }

// bd-population.json (8 divisions and 64 districts; `code` is the bbsCode in bd-geo.json)
{ code: "BD10", level: "division", year: 2022, total: 8110723, female: 4243339, male: 3867384 }

// bd-postal.json (1,349 records)
{ postcode: "1000", postOffice: "Dhaka GPO", thana: "Palton", district: "Dhaka", division: "Dhaka" }

// bd-changes.json (one record per change, see "Change history" below; since 3.2.0)
{ date: "2026-05-18", type: "created", level: "upazila", name: "Mokamtola", district: "Bogra", from: ["Shibganj"], source: { type: "gazette", title: "Bangladesh Gazette, Extraordinary, 12 August 2026", url: "https://www.dpp.gov.bd/upload_file/gazettes/62632_37900.pdf" }, addedIn: "3.0.0" }
```

Notes:

- `bd-geo.json` has a code and coordinates for 495 of the 496 upazilas. Mokamtola (Bogra) is not in the source yet, so its row has only the names.
- City corporation names use the current official spelling of the source (`Barishal`, `Cumilla`), while their `district` and `division` use the dataset spelling.
- In `bd-postal.json`, `thana` is the postal thana from the source. It is not always one of the 29 thanas of this package.
- In `bd-changes.json`, `date`, `district`, `division`, `from` and `addedIn` are optional. A record with a gazette as its source always has a `date`. `addedIn` is the version of this package whose data first has the change, not the version in which the record was written. The file has few records so far and is not a complete history.

## Example: cascading dropdown

See [examples/react-dropdown/](examples/react-dropdown/) for a small React example with cascading Division → District → Upazila or Thana `<select>` dropdowns and a switch between English and Bengali names. The same example runs as the [live demo](https://rajuahmed1705.github.io/bangladesh-address/).

## Change history

[`src/json/bd-changes.json`](src/json/bd-changes.json) records how the administrative units changed, with the official source of each change ([#58](https://github.com/rajuAhmed1705/bangladesh-address/issues/58)). The file is new and has eight records so far:

| Change | Date of the change | Source |
|--------|------|--------|
| Mokamtola upazila created in Bogra district, from Shibganj | 18 May 2026 | [Bangladesh Gazette, Extraordinary, 12 August 2026](https://www.dpp.gov.bd/upload_file/gazettes/62632_37900.pdf) |
| Naldanga upazila created in Natore district | not recorded | The official list: [Bangladesh - Subnational Administrative Boundaries (COD-AB)](https://data.humdata.org/dataset/cod-ab-bgd) |
| Karnaphuli upazila created in Chattogram district | not recorded | The official list: [Bangladesh - Subnational Administrative Boundaries (COD-AB)](https://data.humdata.org/dataset/cod-ab-bgd) |
| Lalmai upazila created in Comilla district | not recorded | The official list: [Bangladesh - Subnational Administrative Boundaries (COD-AB)](https://data.humdata.org/dataset/cod-ab-bgd) |
| Guimara upazila created in Khagrachari district | not recorded | The official list: [Bangladesh - Subnational Administrative Boundaries (COD-AB)](https://data.humdata.org/dataset/cod-ab-bgd) |
| Eidgaon upazila created in Cox's Bazar district | not recorded | The official list: [Bangladesh - Subnational Administrative Boundaries (COD-AB)](https://data.humdata.org/dataset/cod-ab-bgd) |
| Dasar upazila created in Madaripur district | not recorded | The official list: [Bangladesh - Subnational Administrative Boundaries (COD-AB)](https://data.humdata.org/dataset/cod-ab-bgd) |
| Madhyanagar upazila created in Sunamganj district | not recorded | The official list: [Bangladesh - Subnational Administrative Boundaries (COD-AB)](https://data.humdata.org/dataset/cod-ab-bgd) |

- A unit that is not yet in the official list is recorded, and added to the data, only when its gazette is found.
- For a unit that is already in the official list, that list is the source. Such a record has a date only if an official document gives one.
- A news report or Wikipedia is never a source.
- The date is the date of the change. A gazette can be printed later, as for Mokamtola.

The file is in the npm package as `build/json/bd-changes.json` since version 3.2.0.

## Data sources

City corporation names and BBS codes, plus the division, district and upazila geocodes and centre coordinates in `bd-geo.json`, come from [Bangladesh - Subnational Administrative Boundaries (COD-AB)](https://data.humdata.org/dataset/cod-ab-bgd) on the Humanitarian Data Exchange. The data is published by UN OCHA from Bangladesh Bureau of Statistics (BBS) sources and licensed under [CC BY-IGO](https://creativecommons.org/licenses/by/3.0/igo/legalcode). Coordinates are rounded to five decimal places.

Population figures in `bd-population.json` come from [Bangladesh - Subnational Population Statistics (COD-PS)](https://data.humdata.org/dataset/cod-ps-bgd) on the Humanitarian Data Exchange, published by UNFPA and the US Census Bureau and licensed under [CC BY-IGO](https://creativecommons.org/licenses/by/3.0/igo/legalcode). Reference year: 2022. These are UN population statistics, not BBS census tables.

Postal codes, post-office names and postal thanas come from the [GeoNames postal code file for Bangladesh (`BD.zip`)](https://download.geonames.org/export/zip/BD.zip), published under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The estimated coordinates in that file are not included. District and division spellings are mapped to the names used by this package. One row is corrected: the source lists postcode 5470 (Pirganj) under Thakurgaon, but it belongs to Rangpur district.

The code of this package is under the MIT licence. The data in `bd-geo.json`, `bd-city-corporation.json`, `bd-population.json` and `bd-postal.json` comes from the sources above and keeps their CC BY licences. If you pass these files on, keep the credit to the source.

## Contribution

If you want to contribute please follow the guideline. [Contribution](https://github.com/rajuAhmed1705/bangladesh-address/blob/master/CONTRIBUTING.md)

## Support

This package is free and maintained in spare time. If it saves you work, you can support it:

❤️ [Support on Ko-fi](https://ko-fi.com/raju1705) or [donate with PayPal](https://www.paypal.me/raju1705)
