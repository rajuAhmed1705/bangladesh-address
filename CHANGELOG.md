# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- **Six more records in `bd-changes.json`** ([#58](https://github.com/rajuAhmed1705/bangladesh-address/issues/58)): the creation of the upazilas Karnaphuli (Chattogram), Lalmai (Comilla), Guimara (Khagrachari), Eidgaon (Cox's Bazar), Dasar (Madaripur) and Madhyanagar (Sunamganj), with the official list as the source.
- **The five missing thanas of Khulna** ([#28](https://github.com/rajuAhmed1705/bangladesh-address/issues/28)): Khalishpur, Khanjahan Ali, Labanchora, Horintana and Aranghata, with their Bengali names. Khulna now has all 8 thanas listed by [Khulna Metropolitan Police](https://kmp.police.gov.bd/), and the package has 34 thanas (29 before).

## [3.2.0] - 2026-12-13

### Added
- **`bd-changes.json`: a record of administrative changes, each with its official source** ([#58](https://github.com/rajuAhmed1705/bangladesh-address/issues/58)). A JSON data file in `build/json/`, without functions. It starts with two records: the creation of Mokamtola upazila (Bogra), with its gazette, and of Naldanga upazila (Natore), with the official list as its source. A record has `type` (`created`, `renamed`, `split` or `upgraded`), `level`, `name` and `source`, and where known `date`, `district`, `division`, `from` and `addedIn`. The `source` has its own `type` (`gazette` or `official-list`), a `title` and a `url`. A record with a gazette always has a `date`. `addedIn` is the version of this package whose data first has the change, not the version in which the record was written. The file has few records so far and is not a complete history; the changes that are not recorded yet are listed in the issue.

### Changed
- **Safer import commands in the docs of the database dumps.** The README, `db/README.md` and the migration guide now use `psql --single-transaction -v ON_ERROR_STOP=1` and `mongoimport --drop`, and say what happens without them. They also warn against running the SQLite dump inside a transaction, where it can fail or delete rows of your own tables. The dump files are the same as in 3.1.0.

### Fixed
- **The example queries in `db/README.md` failed on MySQL.** They used the table alias `div`, which is a reserved word there. The alias is now `dv`.

## [3.1.0] - 2026-12-08

### Added
- **`findUpazilas(name)` and `findThanas(name)`** return every upazila or thana with a name. Ten upazila names exist in more than one district (`Kaliganj` in four), and the thana `Kotwali` exists in Dhaka and in Chattogram. `getUpazila(name)`, `getDistrictOfUpazila(name)` and `getThana(name)` return only one of them.

### Fixed
- **The upazila `Naryanganj Sadar` is now `Narayanganj Sadar`**, as its district is spelt and as the source has it (UN OCHA COD-AB, code `BD30670058`). Lists and results give the corrected name, also in `bd-geo.json` and in the database dumps. `isUpazila`, `getUpazila`, `getDistrictOfUpazila` and `findUpazilas` still accept the former spelling as input. If your code compares a returned name with the text `"Naryanganj Sadar"`, or your database has rows with it, update them. For a database made from the SQL dumps: `UPDATE upazilas SET name = 'Narayanganj Sadar' WHERE name = 'Naryanganj Sadar';`
- **The docs said the division is enough to tell shared upazila names apart.** It is not for Kaliganj, Phulbari, Pirganj and Shibganj, which exist twice in one division: `getDistrictOfUpazila("Shibganj", "Rajshahi")` can only return one of the two districts. The README and the function comments now say this and point to `getUpazila(name, district)` and `findUpazilas(name)`. The behaviour of the functions is unchanged.
- **Results are copies.** `allThana()` returned the array of the package itself, and `getUpazila`, `getThana`, `upazilasOf`, `thanasOf`, `upazilasOfDivision` and `getDivision` returned its objects, so code that changed a result (for example sorted `allThana()` in place or added a field to an upazila) changed the data for every later call in the same process. These functions now return new objects on every call.
- **A second argument that is not a string no longer throws.** `isUpazila`, `isThana`, `getUpazila`, `getThana` and `getDistrictOfUpazila` threw `name.trim is not a function` for a number, an array or an object as district or division, which a web framework can produce from a query string. Such a value now matches nothing. `0`, `NaN`, `false` and `null` still count as no second argument, as before.
- **`thanaData` can be used as `Thana[]` in TypeScript.** Its `type` field was typed as `string` and is now `"thana"`. Reading it is unaffected; code that writes a plain `string` into the `type` of a record no longer compiles.
- **Four data files no longer depend on a test file.** `bd-city-corporation.json`, `bd-geo.json`, `bd-population.json` and `bd-postal.json` were in `build/json` only because a test imported them. The build now copies every JSON data file by itself, and a test checks it.

### Changed
- `suggest()` is faster for typos and long queries. It skips the costly comparison when the lengths alone rule a match out. A 64-letter query took about 29 ms and now takes about 0.1 ms; a five-letter typo went from about 3 ms to 1 ms. The results are the same.
- Because results are copies, two calls no longer return the same object: `getUpazila("Savar") === getUpazila("Savar")` is now `false`. Compare the fields.
- `searchLocations("Narayanganj")` now also returns the upazila Narayanganj Sadar, and `searchLocations("Naryanganj")` returns nothing. `suggest("Naryanganj Sadar")` still finds it, as a close match (score 0.88) and no longer as an exact one.

## [3.0.1] - 2026-12-08

### Fixed
- **TypeScript error TS2732.** The type files imported the JSON data files, so a TypeScript project without `resolveJsonModule` or `skipLibCheck` could not compile (`Cannot find module '../json/bd-upazila.json'`). The type files no longer import JSON. The types of `upazilaData` and `thanaData` are the same as before. This problem was also in 2.x.
- **`suggest()` now finds an alternative spelling that is incomplete or misspelled.** Before, an alternative spelling of a division or district only matched when it was typed completely and correctly: `suggest("Chittagong")` worked, but `suggest("Chitt")` and `suggest("Chitagong")` returned nothing. All of them now return Chattogram. The same holds for the other alternative spellings, for example `Cumil`, `Jashor` and `Bogur`.

### Changed
- Because of the `suggest()` fix, a division or district with an alternative spelling can appear in more results or with a higher score than before. Other results keep their score and their order among each other, but they can move down, and with a small `limit` one can drop out of the list. A match on an alternative spelling counts a little less than the same match on a real name, so `suggest("khagrachh")` still shows the upazila Khagrachhari before the district Khagrachari.

## [3.0.0] - 2026-12-08

Bengali names for every location, a new `suggest()` search, more data files, and a cleaned-up upazila list. See the [migration guide](docs/MIGRATION.md) if you upgrade from 2.x.

### Breaking Changes
- **Four records are no longer in the upazila list**, because they are not upazilas ([#48](https://github.com/rajuAhmed1705/bangladesh-address/issues/48)):
  - `Tongi` (Gazipur) is now two thanas, `Tongi East` and `Tongi West`.
  - `Siddirgonj` (Narayanganj) is now a thana.
  - `Shahbazpur Town` (Brahmanbaria) and `Narundi Police I.C` (Jamalpur) are removed.
- For these names `isUpazila()` now returns `false`, `getUpazila()` and `getDistrictOfUpazila()` return `undefined`, and `upazilaData` and every function that lists upazilas no longer include them (`upazilasOf()`, `upazilaNamesOf()`, `allUpazila()`, `upazilasOfDivision()`, `upazilaNamesOfDivision()`, `divisionalDataOf()`, `getDivision()`). `searchLocations()` now returns Tongi East, Tongi West and Siddirgonj with type `"thana"`. Use `thanasOf("Gazipur")` and `thanasOf("Narayanganj")` for the three thanas.
- **Thanas are no longer only metropolitan thanas.** There are 29 now (26 before). Gazipur has 2 and Narayanganj has 1.
- **Database dumps:** most upazila `id` values changed, because rows were added and removed. Division, district and existing thana ids are the same. If your own tables store these ids, read the [database section of the migration guide](docs/MIGRATION.md#3-database-dumps) before you import the new dump: importing it over the old one makes saved ids point to other upazilas.

### Added
- **Bengali names for every location** ([#17](https://github.com/rajuAhmed1705/bangladesh-address/issues/17)): `upazilaBn` on all 496 upazilas and `thanaBn` on all 29 thanas, plus `nameBn` for the 8 divisions and 64 districts in the new `bd-division.json` and `bd-district.json`. The spellings come from the Bangladesh National Portal and the government portals of the districts, upazilas and police units.
- `allDivisionBn()`, `allDistrictsBn()` and `districtsOfBn(division)`: the Bengali names, in the same order as `allDivision()`, `allDistricts()` and `districtsOf()`.
- **`suggest(query, options?)`**: one search for English and Bengali names, with spelling aliases, sound-alike matching and typo tolerance. Each result has a score, the full path and a ready label in both languages. Options: `within`, `types`, `limit` ([#55](https://github.com/rajuAhmed1705/bangladesh-address/issues/55)).
- **Five upazilas added:** Naldanga (Natore), Mokamtola (Bogra), Karnaphuli (Chattogram), Lalmai (Comilla) and Guimara (Khagrachari) ([#45](https://github.com/rajuAhmed1705/bangladesh-address/issues/45), [#46](https://github.com/rajuAhmed1705/bangladesh-address/issues/46)). With the four removed records, the total goes from 495 to 496.
- **New data files.** These are JSON files in `build/json/`, without functions yet. Sources and licences are in the README.
  - `bd-city-corporation.json`: the 12 city corporations with their BBS codes ([#36](https://github.com/rajuAhmed1705/bangladesh-address/issues/36)).
  - `bd-geo.json`: BBS geocode and centre coordinates for the 8 divisions, 64 districts and 495 of the 496 upazilas ([#35](https://github.com/rajuAhmed1705/bangladesh-address/issues/35)). Mokamtola has no code in the source yet.
  - `bd-population.json`: 2022 population (total, female, male) for divisions and districts ([#60](https://github.com/rajuAhmed1705/bangladesh-address/issues/60)).
  - `bd-postal.json`: 1,349 postal codes with post office, postal thana, district and division ([#34](https://github.com/rajuAhmed1705/bangladesh-address/issues/34)).
- Types: `Division`, `District`, `LocalizedName`, `SuggestResult`, `SuggestOptions`, `SuggestPath` and `SuggestUnitType`. `Upazila` has an optional `upazilaBn` and `Thana` an optional `thanaBn`.
- **Database dumps:** `name_bn` is now filled for every division, district, upazila and thana in the MySQL, PostgreSQL, SQLite and MongoDB dumps.
- A runnable React example with cascading dropdowns in `examples/react-dropdown/` ([#29](https://github.com/rajuAhmed1705/bangladesh-address/issues/29)).

### Changed
- Upazila and thana objects now carry the Bengali field. For example `getUpazila("Savar")` returns `{ upazila: "Savar", upazilaBn: "সাভার", district: "Dhaka", division: "Dhaka" }`. Code that compares whole objects needs the new field.
- The package is larger because of the new data files: about 530 kB unpacked (160 kB before) and about 60 kB to download.
- The compiled test files are no longer part of the package.
- README, `llms.txt` and the database README describe the Bengali fields, `suggest()` and the new data files.

### Thanks
This release is mostly the work of contributors: @intelQong, @infi9itea, @sh-bd, @code-with-nazmul, @attilayener, @Sakibpedia and @farhan-t-dev.

## [2.2.0] - 2026-11-24

### Added
- **Spelling aliases for districts and divisions.** Functions that take a district or division name now accept common alternative spellings, including the official names adopted in 2018: `Barishal`, `Bogura`, `Cumilla`, `Jashore`, plus `Chittagong`, `Coxs Bazar`, `Jhalakathi`, `Khagrachhari` and others. Previously these returned empty results.
- `districtAliases` and `divisionAliases` exports listing every accepted alias and the dataset spelling it maps to.
- `searchLocations()` finds locations by an aliased name, for example `searchLocations("Cumilla")`.
- `llms.txt`: a plain-text summary of the API for AI coding assistants.
- README: a Quick Start with a cascading dropdown example, a Spelling Variants section, and CDN URLs for the raw JSON data.

### Changed
- `districtsOf()` and `divisionalDataOf()` accept a plain string as well as `DivisionName`, so `districtsOf("Dhaka")` type-checks in TypeScript.
- District and division names, and `searchLocations()` queries, are also matched with repeated spaces collapsed and curly apostrophes treated as straight ones (`Cox’s Bazar` matches `Cox's Bazar`). Upazila and thana names are matched as before.
- Returned names are unchanged and always use the dataset spelling.
- `package.json`: added `homepage`, `bugs` and more keywords.

## [2.1.1] - 2026-11-24

### Fixed
- Package could not be imported or required in 2.1.0: compiled files were emitted to `build/src/` while `main` and `types` point to `build/` ([#13](https://github.com/rajuAhmed1705/bangladesh-address/issues/13)). `tsconfig.json` now pins `rootDir` to `src` and only compiles `src/`.
- The internal `generate-db-dumps` script is no longer included in the published package.

### Changed
- CI now verifies that `main` and `types` resolve to built files before publishing.

## [2.1.0] - 2025-12-21

### Added
- **Database Dumps** for cross-language support:
  - MySQL dump (`db/mysql/bangladesh-address.sql`)
  - PostgreSQL dump (`db/postgresql/bangladesh-address.sql`)
  - SQLite dump (`db/sqlite/bangladesh-address.sql`)
  - MongoDB collections (`db/mongodb/*.json`)
- Database schema with proper foreign keys and indexes
- `npm run generate:db` script to regenerate dumps
- Documentation with import instructions and example queries

### Benefits
- Use data in PHP, Python, Java, Go, Ruby, C#, etc.
- Direct database integration without npm
- Normalized relational schema

## [2.0.0] - 2025-12-19

### Breaking Changes
- **Removed `DivisonName` enum** - Use `DivisionName` instead (typo fix)
- **Removed `allDistict()` function** - Use `allDistricts()` instead (typo fix)
- **Thana interface now requires `type` field** - All thana objects now include `type: "thana"`

### Added
- `upazilaNamesOf(district)` - Get upazila names (strings) for a district
- `thanaNamesOf(district)` - Get thana names (strings) for a district
- `upazilaNamesOfDivision(division)` - Get upazila names (strings) for a division
- Migration guide: see [MIGRATION.md](docs/MIGRATION.md)

### Changed
- Thana interface now includes `type: "thana"` field for consistency
- All thana data in `bd-thana.json` now includes `type` field

## [1.5.0] - 2025-12-19

### Added
- `isValidDivision(name)` - Check if a name is a valid division
- `isValidDistrict(name)` - Check if a name is a valid district
- `getDivisionOfDistrict(district)` - Reverse lookup: get division from district name
- `getDistrictOfUpazila(upazila, division?)` - Reverse lookup: get district from upazila name
- `upazilasOfDivision(division)` - Get all upazilas for a division directly
- `searchLocations(query)` - Search across all locations (divisions, districts, upazilas, thanas)
- `SearchResult` interface for search results
- Raw data exports: `upazilaData` and `thanaData` for advanced use cases

### Changed
- All new functions use O(1) lookups via pre-computed Set and Map caches

## [1.4.0] - 2025-12-19

### Added
- `DistrictName` type for compile-time district validation (all 64 districts)
- `DivisionName` alias (correct spelling of `DivisonName`)
- District context parameter for disambiguation:
  - `isThana(name, district?)` - disambiguate duplicate thana names
  - `isUpazila(name, district?)` - disambiguate duplicate upazila names
  - `getThana(name, district?)` - get specific thana by district
  - `getUpazila(name, district?)` - get specific upazila by district
- JSDoc `@returns` tags to all functions

### Changed
- Implemented O(1) lookups using pre-computed Set and Map for `isThana`, `isUpazila`, `getThana`, `getUpazila`

### Deprecated
- `DivisonName` enum (use `DivisionName` instead)

## [1.3.0] - 2025-12-19

### Added
- `allThanaNames()` - returns array of thana names (strings) for consistency with `allUpazila()`
- `isUpazila(name)` - check if location is an upazila (symmetry with `isThana`)
- `getUpazila(name)` - get full upazila object by name
- `getThana(name)` - get full thana object by name
- Input validation for all functions (handles null, undefined, empty strings)
- Whitespace trimming for all input parameters

### Changed
- Functions now return empty arrays or `undefined` instead of crashing on invalid input

## [1.2.0] - 2025-12-19

### Added
- 26 metropolitan thanas in separate `bd-thana.json` file
- `allThana()` - get all thana objects
- `thanasOf(district)` - get thanas for a specific district
- `isThana(name)` - check if location is a thana
- Thana data for Dhaka (15), Chattogram (6), Rajshahi (2), Khulna (3)

### Changed
- Updated upazila data to 495 entries (added Eidgaon, Dasar, Madhyanagar from July 2021)
- Separated thanas from upazilas into distinct JSON files
- Updated package description and keywords

### Fixed
- Closes #4 - Added missing thana data

## [1.1.0] - 2025-12-19

### Added
- Jest testing framework with 90%+ code coverage
- ESLint with TypeScript support
- Unit tests for all exported functions
- Data integrity tests
- `allDistricts()` function (correct spelling alias for `allDistict()`)

### Changed
- Replaced lodash with native JavaScript (zero runtime dependencies)
- Updated TypeScript to 5.x
- Removed all `any` types
- Replaced `var` with `const`/`let`

### Deprecated
- `allDistict()` function (use `allDistricts()` instead)

## [1.0.5] - Initial tracked release

### Features
- 8 divisions of Bangladesh
- 64 districts
- 492 upazilas
- Functions: `allDivision()`, `divisionalDataOf()`, `districtsOf()`, `allDistict()`, `upazilasOf()`, `allUpazila()`
- `DivisonName` enum for division names
