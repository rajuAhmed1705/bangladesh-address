# Roadmap

This document outlines the development roadmap for `@bangladeshi/bangladesh-address`.

---

## Current Version: v3.2.0

### What's Working
- 8 divisions of Bangladesh
- 64 districts
- 496 upazilas
- 34 thanas (Dhaka, Chattogram, Rajshahi, Khulna, Gazipur, Narayanganj)
- Bengali names for every division, district, upazila and thana
- Data files: 12 city corporations, 1,349 postal codes, BBS geocodes with centre coordinates, 2022 population, the first records of the change history
- Functions: `allDivision()`, `divisionalDataOf()`, `getDivision()`, `districtsOf()`, `allDistricts()`, `upazilasOf()`, `upazilaNamesOf()`, `allUpazila()`, `isUpazila()`, `getUpazila()`, `allThana()`, `allThanaNames()`, `thanasOf()`, `thanaNamesOf()`, `isThana()`, `getThana()`, `isValidDivision()`, `isValidDistrict()`, `getDivisionOfDistrict()`, `getDistrictOfUpazila()`, `findUpazilas()`, `findThanas()`, `upazilasOfDivision()`, `upazilaNamesOfDivision()`, `searchLocations()`, `suggest()`, `allDivisionBn()`, `allDistrictsBn()`, `districtsOfBn()`

---

## v1.1.0 - Foundation (Completed)

Focus: Testing, code quality, and type safety improvements.

### Testing Infrastructure
- [x] Add Jest testing framework
- [x] Unit tests for all exported functions
- [x] Data integrity tests (validate all divisions, districts, upazilas)
- [x] 90%+ code coverage achieved

### Code Quality
- [x] Add ESLint with TypeScript support
- [x] Fix all linting issues
- [x] Remove all `any` types
- [x] Replace `var` with `const`/`let`

### Dependencies
- [x] Remove lodash (use native JavaScript)
- [x] Update TypeScript to 5.x
- [x] Update dev dependencies to latest versions
- [x] Result: Zero runtime dependencies

### CI/CD
- [x] Update Node.js to v18 or v20 LTS
- [x] Add test step before npm publish
- [x] Add coverage reporting

---

## v1.2.0 - Thana Support (Completed)

Focus: Add thana data and functions.

### New Features
- [x] Add `bd-thana.json` with 26 metropolitan thanas
- [x] Update `bd-upazila.json` to 495 upazilas (added Eidgaon, Dasar, Madhyanagar)
- [x] Add `allThana()` - Get all thana objects
- [x] Add `thanasOf(district)` - Get thanas for a district
- [x] Add `isThana(name)` - Check if location is a thana

### Data Separation
- [x] Separate thanas from upazilas into distinct JSON files
- [x] Clean upazila data (no thanas mixed in)

---

## v1.3.0 - API Consistency (Completed)

Focus: Improve API consistency and add utility functions.

### New Functions
- [x] `allThanaNames()` - Return `string[]` for consistency with `allUpazila()`
- [x] `isUpazila(name)` - Check if location is an upazila (symmetry with `isThana`)
- [x] `getThana(name)` - Get full thana object by name
- [x] `getUpazila(name)` - Get full upazila object by name

### Input Validation
- [x] Add input validation to all functions (handle null, undefined, empty strings)
- [x] Return empty arrays instead of crashing on invalid input

### Test Improvements
- [x] Add thana district validation test (verify all thanas reference valid districts)
- [x] Add edge case tests for duplicate names (e.g., "Mohammadpur" in Dhaka vs Magura)

---

## v1.4.0 - Type Safety (Completed)

Focus: Enhanced TypeScript support.

### Type Improvements
- [x] Add `DistrictName` type for compile-time district validation (all 64 districts)
- [x] Add district context to `isThana(name, district?)` for disambiguation
- [x] Add district context to `isUpazila(name, district?)` for disambiguation
- [x] Add district context to `getThana(name, district?)` for disambiguation
- [x] Add district context to `getUpazila(name, district?)` for disambiguation
- [x] Add `DivisionName` alias (correct spelling of `DivisonName`)
- [x] Add JSDoc `@returns` tags to all functions

### Performance
- [x] Implement caching with pre-computed lookup maps (Set and Map)
- [x] O(1) lookups for `isThana`, `isUpazila` without district context

---

## v1.5.0 - Enhancements (Completed)

Focus: New utility functions and reverse lookups.

### New Functions
- [x] `isValidDivision(name)` - Check if division name is valid
- [x] `isValidDistrict(name)` - Check if district name is valid
- [x] `getDivisionOfDistrict(district)` - Reverse lookup: get division from district
- [x] `getDistrictOfUpazila(upazila)` - Reverse lookup: get district from upazila
- [x] `searchLocations(query)` - Search across all locations
- [x] `upazilasOfDivision(division)` - Get all upazilas for a division directly

### Data Exports
- [x] Export raw JSON data for advanced use cases (`upazilaData`, `thanaData`)

---

## v2.0.0 - Breaking Changes (Completed)

Focus: Clean up deprecated APIs.

### Removals
- [x] Remove `DivisonName` enum (use `DivisionName`)
- [x] Remove `allDistict()` function (use `allDistricts()`)

### API Consistency
- [x] Standardize return types across all functions
- [x] All `*Of` functions return objects, add `*Names` variants for strings
- [x] Add `type` field to Thana interface for consistency with Upazila

### New Functions
- [x] `upazilaNamesOf(district)` - Get upazila names for a district
- [x] `thanaNamesOf(district)` - Get thana names for a district
- [x] `upazilaNamesOfDivision(division)` - Get upazila names for a division

### Migration Guide
See [MIGRATION.md](MIGRATION.md) for upgrading from v1.x to v2.0.0.

---

## v2.1.0 - Database Dumps (Completed)

Focus: Provide database-ready SQL and NoSQL dumps for cross-language support.

### SQL Dumps
- [x] MySQL dump (`db/mysql/bangladesh-address.sql`)
- [x] PostgreSQL dump (`db/postgresql/bangladesh-address.sql`)
- [x] SQLite dump (`db/sqlite/bangladesh-address.sql`)

### NoSQL Dumps
- [x] MongoDB dump (`db/mongodb/`) - JSON collections

### Database Schema
- [x] `divisions` table (id, name, name_bn)
- [x] `districts` table (id, name, name_bn, division_id)
- [x] `upazilas` table (id, name, name_bn, district_id)
- [x] `thanas` table (id, name, name_bn, district_id)
- [x] Proper foreign key relationships
- [x] Indexes for common queries

### Documentation
- [x] Import instructions for each database
- [x] Example queries for common use cases
- [x] Language examples (PHP, Python, Java, Go)

### Benefits
- Use data in PHP, Python, Java, Go, Ruby, etc.
- Direct database integration without npm
- Optimized for relational queries
- Seed data for new projects

---

## v2.2.0 - Spelling Aliases & Discoverability (Completed)

Focus: Make the package work on the first try, for people and for AI coding assistants.

### Spelling Aliases
- [x] Accept alternative district and division spellings (`Barishal`, `Bogura`, `Cumilla`, `Jashore`, `Chittagong` and others)
- [x] Export `districtAliases` and `divisionAliases`
- [x] Resolve aliases in `searchLocations()`
- [x] Accept plain strings in `districtsOf()` and `divisionalDataOf()`

### Documentation
- [x] Quick Start with a cascading dropdown example
- [x] `llms.txt` API summary for AI coding assistants
- [x] CDN URLs for the raw JSON data

---

## v3.0.0 - Bengali Names, More Data & suggest() (Completed)

Focus: Bengali names for all locations (tracking issue: [#17](https://github.com/rajuAhmed1705/bangladesh-address/issues/17)), new data files, a ranked search, and a corrected upazila list. It is a major version because four records left the upazila list, see the [migration guide](MIGRATION.md).

### Data
- [x] `nameBn` for the 8 divisions and 64 districts ([#18](https://github.com/rajuAhmed1705/bangladesh-address/issues/18))
- [x] `thanaBn` for the 26 metropolitan thanas ([#19](https://github.com/rajuAhmed1705/bangladesh-address/issues/19))
- [x] `upazilaBn` for Barisal division ([#20](https://github.com/rajuAhmed1705/bangladesh-address/issues/20))
- [x] `upazilaBn` for Rajshahi division ([#25](https://github.com/rajuAhmed1705/bangladesh-address/issues/25))
- [x] `upazilaBn` for Sylhet division ([#27](https://github.com/rajuAhmed1705/bangladesh-address/issues/27))
- [x] `upazilaBn` for Chattogram division ([#21](https://github.com/rajuAhmed1705/bangladesh-address/issues/21))
- [x] `upazilaBn` for Dhaka division ([#22](https://github.com/rajuAhmed1705/bangladesh-address/issues/22))
- [x] `upazilaBn` for Khulna division ([#23](https://github.com/rajuAhmed1705/bangladesh-address/issues/23))
- [x] `upazilaBn` for Mymensingh division ([#24](https://github.com/rajuAhmed1705/bangladesh-address/issues/24))
- [x] `upazilaBn` for Rangpur division ([#26](https://github.com/rajuAhmed1705/bangladesh-address/issues/26))

### Types and functions
- [x] Add the Bengali fields to the TypeScript interfaces
- [x] Add `LocalizedName` type for bilingual support
- [x] `allDivisionBn()` - Get all division names in Bengali
- [x] `allDistrictsBn()` - Get all district names in Bengali
- [x] `districtsOfBn(division)` - Get the district names of a division in Bengali
- [x] Fill `name_bn` in the database dumps
- [x] Document the Bengali fields and functions in the README

### Search
- [x] `suggest(query, options?)` - One ranked search for Bengali and English names, with aliases and typo tolerance ([#55](https://github.com/rajuAhmed1705/bangladesh-address/issues/55))

### New data files (no functions yet)
- [x] `bd-geo.json` - BBS geocode and centre point for divisions, districts and upazilas ([#35](https://github.com/rajuAhmed1705/bangladesh-address/issues/35))
- [x] `bd-population.json` - 2022 population for divisions and districts ([#60](https://github.com/rajuAhmed1705/bangladesh-address/issues/60))
- [x] `bd-postal.json` - 1,349 postal codes ([#34](https://github.com/rajuAhmed1705/bangladesh-address/issues/34))

### Data corrections
- [x] Add the 12 city corporations ([#36](https://github.com/rajuAhmed1705/bangladesh-address/issues/36))
- [x] Add the missing upazilas Naldanga and Mokamtola ([#45](https://github.com/rajuAhmed1705/bangladesh-address/issues/45))
- [x] Add the missing upazilas Karnaphuli, Lalmai and Guimara ([#46](https://github.com/rajuAhmed1705/bangladesh-address/issues/46))
- [x] Remove Shahbazpur Town and Narundi Police I.C, and move Tongi and Siddirgonj to the thana data ([#48](https://github.com/rajuAhmed1705/bangladesh-address/issues/48))

### Examples
- [x] A runnable React dropdown example in `examples/react-dropdown/` ([#29](https://github.com/rajuAhmed1705/bangladesh-address/issues/29))

---

## v3.0.1 - Fixes (Completed)

- [x] TypeScript error TS2732 fixed: the type files no longer import the JSON data files
- [x] `suggest()` finds an alternative spelling that is incomplete or misspelled (`Chitt`, `Chitagong`)

---

## v3.1.0 - Lookups for Shared Names (Completed)

Focus: Names that exist in more than one district, and results that are safe to change.

### New Functions
- [x] `findUpazilas(name)` - Every upazila with a name (`Kaliganj` exists in four districts)
- [x] `findThanas(name)` - Every thana with a name (`Kotwali` exists in Dhaka and in Chattogram)

### Fixes
- [x] The upazila `Naryanganj Sadar` is now `Narayanganj Sadar`; the former spelling is still accepted as input
- [x] Results are copies, so changing a result no longer changes the data of the package
- [x] A second argument that is not a string no longer throws
- [x] `thanaData` can be used as `Thana[]` in TypeScript

### Performance
- [x] A faster `suggest()` for typos and long queries

---

## v3.2.0 - Change History (Completed)

Focus: The start of a record of how the administrative units changed, each change with its official source. Issue: [#58](https://github.com/rajuAhmed1705/bangladesh-address/issues/58).

- [x] `bd-changes.json` with the first two records: Mokamtola (with its gazette) and Naldanga (with the official list as its source)
- [x] Tests for the format, the dates, the names and the sources
- [x] Safer import commands in the docs of the database dumps

The other changes named in the issue are still open, see "Maps & Smart Address Tools" below.

---

## Coordinate Functions (Planned)

Focus: Functions on top of `bd-geo.json`. The data itself (BBS geocode and centre point for divisions, districts and upazilas) shipped in v3.0.0.

This is not tied to a version number yet.

### Data Updates
- [ ] Add `lat`, `lng` for thanas (not covered by #35, needs its own source)

### New Functions
- [ ] `getCoordinates(location)` - Get lat/lng for any location
- [ ] `findNearbyLocations(lat, lng, radius)` - Find locations within radius
- [ ] `getDistanceBetween(location1, location2)` - Calculate distance

### Interfaces
- [ ] Add `Coordinates` interface `{ lat: number, lng: number }`
- [ ] Update location interfaces to include optional coordinates

---

## Union Data (Planned)

Focus: Add the 4th administrative level - unions. Issue: [#30](https://github.com/rajuAhmed1705/bangladesh-address/issues/30).

This is about union names. Union boundaries (map shapes) are not planned: the source says that level is not officially confirmed, and the only open set is from 2020. It is not tied to a version number yet.

### Data Addition
- [ ] Compile union data (~4,500 unions) from the source named in the issue
- [ ] Create `bd-union.json` with union, upazila, district, division fields
- [ ] Add `Union` interface to types
- [ ] Add `unionBn` Bengali names to union data

### New Functions
- [ ] `allUnion()` - Get all union names
- [ ] `allUnionData()` - Get all union objects
- [ ] `unionsOf(upazila)` - Get unions for an upazila
- [ ] `unionNamesOf(upazila)` - Get union names for an upazila
- [ ] `isUnion(name)` - Check if location is a union
- [ ] `getUnion(name, upazila?)` - Get union object by name
- [ ] `getUpazilaOfUnion(union)` - Reverse lookup: get upazila from union

### Data Integrity
- [ ] Validate all unions reference valid upazilas
- [ ] Add union count tests per upazila

---

## Postal Code Functions (Planned)

Focus: Functions on top of `bd-postal.json`. The data itself (1,349 postal codes) shipped in v3.0.0.

This is not tied to a version number yet.

### Data Addition
- [ ] Map postal codes to upazilas/thanas

### New Functions
- [ ] `allPostalCodes()` - Get all postal codes
- [ ] `postalCodesOf(district)` - Get postal codes for a district
- [ ] `getLocationByPostalCode(code)` - Get location details from postal code
- [ ] `isValidPostalCode(code)` - Validate postal code format and existence

---

## Maps & Smart Address Tools (Planned)

Focus: Maps, location lookup and smarter address entry, all from static files with no server and no API key. Tracking issue: [#53](https://github.com/rajuAhmed1705/bangladesh-address/issues/53).

These are not tied to a version number yet. Map data will be a separate package, so the main package stays small.

### Foundation
- [x] Official codes and centre points, in v3.0.0 ([#35](https://github.com/rajuAhmed1705/bangladesh-address/issues/35))
- [ ] History of administrative changes, each with its official source ([#58](https://github.com/rajuAhmed1705/bangladesh-address/issues/58)). The file and its first two records are in v3.2.0; the other changes named in the issue are open.

### Maps and location
- [ ] Map data for divisions, districts and upazilas, small enough for the web ([#54](https://github.com/rajuAhmed1705/bangladesh-address/issues/54))
- [ ] Find the division, district and upazila of a GPS point, offline ([#56](https://github.com/rajuAhmed1705/bangladesh-address/issues/56))

### Address entry
- [x] `suggest(query)` - One search box for Bengali and English names, in v3.0.0 ([#55](https://github.com/rajuAhmed1705/bangladesh-address/issues/55))
- [ ] `parseAddress(text)` - Paste a whole address and get the fields ([#59](https://github.com/rajuAhmed1705/bangladesh-address/issues/59))

### Use from any language
- [ ] Static JSON API and demo site on GitHub Pages ([#57](https://github.com/rajuAhmed1705/bangladesh-address/issues/57))

### Extra data
- [x] 2022 population for divisions and districts, in v3.0.0 ([#60](https://github.com/rajuAhmed1705/bangladesh-address/issues/60))
- [x] Research: bank routing number format ([#61](https://github.com/rajuAhmed1705/bangladesh-address/issues/61))
- [ ] `parseRoutingNumber(number)` - Check a bank routing number and find its district ([#91](https://github.com/rajuAhmed1705/bangladesh-address/issues/91))

### Sources and licences
- Boundaries will come from the HDX dataset COD-AB (from BBS, published by UN OCHA) and population from the HDX dataset COD-PS (from UNFPA and the US Census Bureau). Both are CC BY-IGO and will be credited separately from the MIT-licensed code.
- Only primary sources are used. New administrative units are added only after their gazette is published.

---

## Other Open Work

Smaller items that are not tied to a version:

- [ ] Add thanas for more metropolitan areas and check the existing cities are complete ([#28](https://github.com/rajuAhmed1705/bangladesh-address/issues/28))
- [ ] Add the units created in 2026, each one only after its gazette is published ([#47](https://github.com/rajuAhmed1705/bangladesh-address/issues/47))

---

## v4.0.0 - ESM & Modern JavaScript (Planned)

Focus: Modern module system and build improvements.

### Build System
- [ ] Dual ESM/CommonJS output
- [ ] Tree-shaking support
- [ ] Smaller bundle size with code splitting

### Package Updates
- [ ] Add `"type": "module"` to package.json
- [ ] Add `exports` field for proper module resolution
- [ ] Keep `build/json/*` in the `exports` map, because the data files are loaded with deep requires since v3.0.0
- [ ] Maintain backward compatibility with CommonJS

### Developer Experience
- [ ] Improve TypeScript strict mode compliance
- [ ] Add source maps
- [ ] Optimize build for modern bundlers (Vite, esbuild)

---

## Future Considerations (Not Scheduled)

These items are under consideration but not yet planned:

- **Ward data**: Ward mappings for the city corporations
- **Address form component**: A ready-made form that works in any framework
- **Plus Codes**: Short location codes for places that have no street address
- **Other languages**: Packages for Laravel, Flutter and Python generated from the same data
- **Offline-first**: Service worker support for offline access

Not planned: union boundaries, street-level address search, courier area lists, bank branch lists, and data from GADM or OpenStreetMap inside the package. The reasons are in [#53](https://github.com/rajuAhmed1705/bangladesh-address/issues/53).

---

## Known Issues

### Duplicate Names
Ten upazila names exist in more than one district (`Kaliganj` in four), and the thana `Kotwali` exists in Dhaka and in Chattogram. `findUpazilas(name)` and `findThanas(name)` return all of them. To get one, pass the district: `getUpazila(name, district)`, `getThana(name, district)`.

---

## Contributing

We welcome contributions! Please see [CONTRIBUTING.md](../CONTRIBUTING.md) for guidelines.

### Priority Areas
- Writing tests
- Documentation improvements
- Performance optimizations
- Adding new utility functions

### How to Help
1. Check [GitHub Issues](https://github.com/rajuAhmed1705/bangladesh-address/issues) for open tasks
2. Look for `good first issue` labels
3. Submit PRs following our contribution guidelines

---

## Changelog

See [CHANGELOG.md](../CHANGELOG.md) for detailed version history.
