# React Dropdown Example

A small React example of cascading dropdowns (Division → District → Upazila or Thana) using the published `@bangladeshi/bangladesh-address` npm package. A switch changes the names in the lists between English and Bengali.

**Live demo:** https://rajuahmed1705.github.io/bangladesh-address/

## Requirements

- Node.js 20.19+ or 22.12+

## Install and run

```bash
npm install
npm run dev
```

Then open the local URL shown by Vite (usually `http://localhost:5173`).

## Live demo

The live demo is this example. The [Demo workflow](../../.github/workflows/pages.yml) builds it and puts it on GitHub Pages after each change to this folder on `master`.

It shows the data of the package version in `package-lock.json`. To move the demo to a new release, run this here and commit the lock file:

```bash
npm update @bangladeshi/bangladesh-address
```

For a new major version, run `npm install @bangladeshi/bangladesh-address@latest` instead.
