# bangladesh-address

This is an alias of [`@bangladeshi/bangladesh-address`](https://www.npmjs.com/package/@bangladeshi/bangladesh-address): divisions, districts, upazilas and thanas of Bangladesh, in English and Bengali, as a typed npm package.

It re-exports the scoped package unchanged, so both names give you the same API and the same data.

The raw JSON data files (postal codes, geocodes, population, city corporations) are only in the scoped package. Load them from `@bangladeshi/bangladesh-address/build/json/...`, and add the scoped package to your own dependencies when you do.

This alias has its own version number. It depends on `@bangladeshi/bangladesh-address@^3.0.0`, so a fresh install always gets the latest 3.x release of the data and API. Version 1.x of this alias gives you the 2.x data. If you upgrade from it, read the [migration guide](https://github.com/rajuAhmed1705/bangladesh-address/blob/master/docs/MIGRATION.md).

```bash
npm install bangladesh-address
```

```javascript
import { allDivision, districtsOf, upazilaNamesOf } from 'bangladesh-address'

allDivision()             // ['Barisal', 'Chattogram', 'Dhaka', ...]
districtsOf('Dhaka')      // ['Dhaka', 'Faridpur', 'Gazipur', ...]
upazilaNamesOf('Gazipur') // ['Gazipur Sadar-Joydebpur', 'Kaliakior', ...]
```

Full documentation, the changelog and the issue tracker are in the main repository:
https://github.com/rajuAhmed1705/bangladesh-address
