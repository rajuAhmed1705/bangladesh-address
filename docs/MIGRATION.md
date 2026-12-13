# Migration Guide

- [v2.x to v3.0.0](#migration-guide-v2x-to-v300)
- [v1.x to v2.0.0](#migration-guide-v1x-to-v200)

---

# Migration Guide: v2.x to v3.0.0

No function was removed or renamed in v3.0.0. What changed is the data: four records left the upazila list, and objects now carry Bengali names. Most projects need no code change.

## Breaking Changes Summary

| Change | v2.x | v3.0.0 |
|--------|------|--------|
| `Tongi` (Gazipur) | upazila | two thanas: `Tongi East`, `Tongi West` |
| `Siddirgonj` (Narayanganj) | upazila | thana |
| `Shahbazpur Town` (Brahmanbaria) | upazila | removed (not an upazila) |
| `Narundi Police I.C` (Jamalpur) | upazila | removed (not an upazila) |
| Thana count | 26, metropolitan only | 29 |
| Upazila and thana objects | English fields only | also `upazilaBn` / `thanaBn` |
| Database dumps | `name_bn` empty | `name_bn` filled; most upazila ids changed |

---

## 1. Four records left the upazila list

These four were listed as upazilas, but they are not. The decision and the sources are in [#48](https://github.com/rajuAhmed1705/bangladesh-address/issues/48).

### Before (v2.x)

```typescript
isUpazila("Tongi");            // true
upazilaNamesOf("Gazipur");     // [..., "Tongi"]
getUpazila("Siddirgonj");      // { upazila: "Siddirgonj", district: "Narayanganj", division: "Dhaka" }
```

### After (v3.0.0)

```typescript
isUpazila("Tongi");            // false
upazilaNamesOf("Gazipur");     // ["Gazipur Sadar-Joydebpur","Kaliakior","Kapasia","Sripur","Kaliganj"]
thanaNamesOf("Gazipur");       // ["Tongi East","Tongi West"]

getUpazila("Siddirgonj");      // undefined
getThana("Siddirgonj");        // { thana: "Siddirgonj", thanaBn: "সিদ্ধিরগঞ্জ", district: "Narayanganj", division: "Dhaka", type: "thana" }
```

### What to do

- If your address form shows upazilas **and** thanas for a district (as in the README Quick Start), nothing changes for the user: Tongi East, Tongi West and Siddirgonj now come from `thanaNamesOf()`. There is no `Tongi` entry any more.
- If your form shows only upazilas, add the thanas for Gazipur and Narayanganj, or these places can no longer be selected.
- If you have saved addresses with `Tongi` as the upazila, decide how to map them. The package cannot tell which of `Tongi East` and `Tongi West` an old record belongs to.
- Saved addresses with `Shahbazpur Town` or `Narundi Police I.C` no longer validate with `isUpazila()`. Shahbazpur is a union in Sarail upazila, and Narundi is a police investigation centre in Jamalpur.

---

## 2. Objects now carry Bengali names

Every upazila has `upazilaBn` and every thana has `thanaBn`.

```typescript
getUpazila("Savar");
// v2.x:   { upazila: "Savar", district: "Dhaka", division: "Dhaka" }
// v3.0.0: { upazila: "Savar", upazilaBn: "সাভার", district: "Dhaka", division: "Dhaka" }
```

This only matters if you compare whole objects, for example with `toEqual()` in a test or in a saved snapshot. Add the new field there. In TypeScript both fields are optional (`upazilaBn?: string`, `thanaBn?: string`), so existing code still compiles.

---

## 3. Database dumps

- `name_bn` is now filled in all four tables. Before, it was always `NULL`.
- The upazila rows follow the data: 496 rows now. Because rows were added and removed, 350 upazila `id` values changed. Division, district and existing thana ids did not.

### If your own tables point to `upazilas.id`

Do not just import the new dump. Every SQL dump drops the four tables and creates them again with the new ids, so your saved ids would then point to other upazilas. For example, id 148 was Savar in v2.2.0 and is Keraniganj in v3.0.0.

- **MySQL and SQLite do not stop you.** The dumps turn foreign key checks off while they load. The import ends without an error, and your rows now point to the wrong upazila.
- **PostgreSQL stops halfway.** `DROP TABLE` fails because of your foreign key, and `psql` then goes on with the rest of the file. Run it with `--single-transaction -v ON_ERROR_STOP=1`, so it stops at the first error and leaves your database as it was.
- **SQLite inside a transaction is different.** If a migration tool runs the file inside a transaction, SQLite ignores the line that turns foreign key checks off. If the connection has foreign keys turned on, as many tools do, the import then fails, or it deletes the rows of your tables that use `ON DELETE CASCADE`. Run the file directly with `sqlite3`.
- **MongoDB keeps the old documents.** `mongoimport` skips every document whose `_id` already exists. Import with `--drop`; this also removes any index or document you added to those collections. The warning about changed ids is the same.

Update in this order:

1. Before the import, save the district name and the upazila name for every `upazilas.id` that your tables use.
2. Import the new dump. In PostgreSQL, drop your foreign key first and add it again after step 3.
3. Set your ids again from the saved names: for each row, find the new id with the same district and upazila name.
4. Rows that pointed to `Tongi`, `Siddirgonj`, `Shahbazpur Town` or `Narundi Police I.C` have no match. Handle them by hand (see section 1).

---

## 4. New in v3.0.0

Nothing here needs a change in your code.

| Function or data | Description |
|------------------|-------------|
| `suggest(query, options?)` | Search English and Bengali names with typo tolerance |
| `allDivisionBn()`, `allDistrictsBn()`, `districtsOfBn(division)` | Bengali names of divisions and districts |
| `bd-geo.json`, `bd-population.json`, `bd-postal.json`, `bd-city-corporation.json` | New data files, see the README |

---

## Quick Migration Checklist

- [ ] Check where you use `Tongi`, `Siddirgonj`, `Shahbazpur Town` or `Narundi Police I.C` as an upazila
- [ ] Make sure forms for Gazipur and Narayanganj also show thanas
- [ ] Update tests and snapshots that compare whole upazila or thana objects
- [ ] If your tables store upazila ids from the database dumps, follow the steps in section 3 before you import the new dump
- [ ] Run your tests

---

# Migration Guide: v1.x to v2.0.0

This guide helps you migrate from `@bangladeshi/bangladesh-address` v1.x to v2.0.0.

## Breaking Changes Summary

| Change | v1.x | v2.0.0 |
|--------|------|--------|
| Division enum | `DivisonName` (deprecated) | `DivisionName` only |
| All districts function | `allDistict()` (deprecated) | `allDistricts()` only |
| Thana interface | `{ thana, district, division }` | `{ thana, district, division, type: "thana" }` |

---

## 1. Replace `DivisonName` with `DivisionName`

The incorrectly spelled `DivisonName` enum has been removed. Use `DivisionName` instead.

### Before (v1.x)

```typescript
import { DivisonName, districtsOf } from '@bangladeshi/bangladesh-address';

const districts = districtsOf(DivisonName.Dhaka);
```

### After (v2.0.0)

```typescript
import { DivisionName, districtsOf } from '@bangladeshi/bangladesh-address';

const districts = districtsOf(DivisionName.Dhaka);
```

### Find & Replace

Search your codebase for `DivisonName` and replace with `DivisionName`:

```bash
# Using grep to find occurrences
grep -r "DivisonName" --include="*.ts" --include="*.tsx" --include="*.js"

# Using sed to replace (macOS)
find . -type f \( -name "*.ts" -o -name "*.tsx" -o -name "*.js" \) -exec sed -i '' 's/DivisonName/DivisionName/g' {} +

# Using sed to replace (Linux)
find . -type f \( -name "*.ts" -o -name "*.tsx" -o -name "*.js" \) -exec sed -i 's/DivisonName/DivisionName/g' {} +
```

---

## 2. Replace `allDistict()` with `allDistricts()`

The incorrectly spelled `allDistict()` function has been removed. Use `allDistricts()` instead.

### Before (v1.x)

```typescript
import { allDistict } from '@bangladeshi/bangladesh-address';

const districts = allDistict();
```

### After (v2.0.0)

```typescript
import { allDistricts } from '@bangladeshi/bangladesh-address';

const districts = allDistricts();
```

### Find & Replace

```bash
# Using grep to find occurrences
grep -r "allDistict" --include="*.ts" --include="*.tsx" --include="*.js"

# Using sed to replace (macOS)
find . -type f \( -name "*.ts" -o -name "*.tsx" -o -name "*.js" \) -exec sed -i '' 's/allDistict/allDistricts/g' {} +

# Using sed to replace (Linux)
find . -type f \( -name "*.ts" -o -name "*.tsx" -o -name "*.js" \) -exec sed -i 's/allDistict/allDistricts/g' {} +
```

---

## 3. Thana Interface Changes

The `Thana` interface now includes a `type` field for consistency.

### Before (v1.x)

```typescript
interface Thana {
  thana: string;
  district: string;
  division: string;
}
```

### After (v2.0.0)

```typescript
interface Thana {
  thana: string;
  district: string;
  division: string;
  type: "thana";  // New required field
}
```

### Impact

- If you're only reading thana data, no changes needed
- If you're creating mock Thana objects in tests, add the `type` field:

```typescript
// Before (v1.x)
const mockThana: Thana = {
  thana: "Gulshan",
  district: "Dhaka",
  division: "Dhaka"
};

// After (v2.0.0)
const mockThana: Thana = {
  thana: "Gulshan",
  district: "Dhaka",
  division: "Dhaka",
  type: "thana"
};
```

---

## 4. New Functions in v2.0.0

These new functions provide string array variants of existing object-returning functions:

| Function | Returns | Description |
|----------|---------|-------------|
| `upazilaNamesOf(district)` | `string[]` | Upazila names for a district |
| `thanaNamesOf(district)` | `string[]` | Thana names for a district |
| `upazilaNamesOfDivision(division)` | `string[]` | Upazila names for a division |

### Usage

```typescript
import {
  upazilaNamesOf,
  thanaNamesOf,
  upazilaNamesOfDivision
} from '@bangladeshi/bangladesh-address';

// Get upazila names for Dhaka district
const upazilaNames = upazilaNamesOf("Dhaka");
// Returns: ["Dhamrai", "Dohar", "Keraniganj", "Nawabganj", "Savar"]

// Get thana names for Dhaka district
const thanaNames = thanaNamesOf("Dhaka");
// Returns: ["Kotwali", "Mohammadpur", "Lalbagh", ...]

// Get all upazila names in Sylhet division
const sylhetUpazilas = upazilaNamesOfDivision("Sylhet");
// Returns: ["Ajmiriganj", "Baniachang", "Bahubal", ...]
```

---

## Quick Migration Checklist

- [ ] Replace all `DivisonName` imports with `DivisionName`
- [ ] Replace all `allDistict()` calls with `allDistricts()`
- [ ] Update mock Thana objects to include `type: "thana"`
- [ ] Run tests to verify no breaking changes
- [ ] Consider using new `*Names` functions for cleaner code

---

## Need Help?

If you encounter issues during migration:

1. Check [GitHub Issues](https://github.com/rajuAhmed1705/bangladesh-address/issues)
2. Open a new issue
3. Include the version you are upgrading from and the error message
