# Database Dumps

Pre-built database dumps for Bangladesh administrative divisions data. Use these to integrate the data directly into your database without npm.

## Available Formats

| Database | File | Size |
|----------|------|------|
| MySQL | `mysql/bangladesh-address.sql` | ~35KB |
| PostgreSQL | `postgresql/bangladesh-address.sql` | ~35KB |
| SQLite | `sqlite/bangladesh-address.sql` | ~70KB |
| MongoDB | `mongodb/bangladesh-address.json` | ~130KB |

## Schema

All databases use the same normalized schema:

```
divisions (8 records)
├── id (PK)
├── name
├── name_bn (Bengali name)
└── timestamps

districts (64 records)
├── id (PK)
├── division_id (FK → divisions.id)
├── name
├── name_bn
└── timestamps

upazilas (496 records)
├── id (PK)
├── district_id (FK → districts.id)
├── name
├── name_bn
└── timestamps

thanas (29 records)
├── id (PK)
├── district_id (FK → districts.id)
├── name
├── name_bn
└── timestamps
```

`name_bn` is filled for every row: the Bengali name of the division, district, upazila or thana (MongoDB uses the same field name).

The `id` values are positions in the data, not permanent codes. Division and district ids are the alphabetical position of the name, so they stay the same as long as no division or district is added, removed or renamed. Upazila and thana ids can change when a row is added or removed. If you keep your own tables that point to these rows, match on district and name after an update, not on `id`.

Every SQL dump drops the tables and creates them again. The four MongoDB files for one collection each are plain lists of documents; import them with `--drop` to replace an older import. If your tables point to these ids, do not import a new dump over an old one without the steps in the [migration guide](../docs/MIGRATION.md#3-database-dumps).

## Import Instructions

### MySQL

```bash
mysql -u username -p database_name < db/mysql/bangladesh-address.sql
```

Or in MySQL client:
```sql
SOURCE /path/to/db/mysql/bangladesh-address.sql;
```

### PostgreSQL

```bash
psql --single-transaction -v ON_ERROR_STOP=1 -U username -d database_name -f db/postgresql/bangladesh-address.sql
```

With these two options the import stops at the first error and changes nothing in that case.

Or in psql:
```sql
\i /path/to/db/postgresql/bangladesh-address.sql
```

`\i` alone has neither protection: it goes on after an error and keeps what it did until then. Prefer the command above for a database that already has data.

### SQLite

```bash
sqlite3 database.db < db/sqlite/bangladesh-address.sql
```

Or create a new database:
```bash
sqlite3 bangladesh.db < db/sqlite/bangladesh-address.sql
```

Run the file directly, as shown. Do not run it inside a transaction or through a migration tool that opens one: SQLite then ignores the line of the dump that turns foreign key checks off. If the connection has foreign keys turned on, as many ORMs and migration tools do, dropping the tables fails or deletes the rows of your own tables that use `ON DELETE CASCADE`.

### MongoDB

Import all collections:
```bash
mongoimport --db bangladesh --collection divisions --drop --file db/mongodb/divisions.json --jsonArray
mongoimport --db bangladesh --collection districts --drop --file db/mongodb/districts.json --jsonArray
mongoimport --db bangladesh --collection upazilas --drop --file db/mongodb/upazilas.json --jsonArray
mongoimport --db bangladesh --collection thanas --drop --file db/mongodb/thanas.json --jsonArray
```

`--drop` removes the collection before the import, together with any index or document you added to it yourself. Without it, `mongoimport` skips every document whose `_id` already exists, so an import over an older version would keep the old documents.

Or use the combined file in your application:
```javascript
const data = require('./db/mongodb/bangladesh-address.json');
// data.divisions, data.districts, data.upazilas, data.thanas
```

## Example Queries

### MySQL / PostgreSQL / SQLite

```sql
-- Get all districts in Dhaka division
SELECT d.name as district
FROM districts d
JOIN divisions dv ON d.division_id = dv.id
WHERE dv.name = 'Dhaka';

-- Get all upazilas in a district
SELECT u.name as upazila
FROM upazilas u
JOIN districts d ON u.district_id = d.id
WHERE d.name = 'Tangail';

-- Get district and division for an upazila
SELECT u.name as upazila, d.name as district, dv.name as division
FROM upazilas u
JOIN districts d ON u.district_id = d.id
JOIN divisions dv ON d.division_id = dv.id
WHERE u.name = 'Savar';

-- Count upazilas per district
SELECT d.name as district, COUNT(u.id) as upazila_count
FROM districts d
LEFT JOIN upazilas u ON d.id = u.district_id
GROUP BY d.id, d.name
ORDER BY upazila_count DESC;

-- Get all thanas in Dhaka
SELECT t.name as thana
FROM thanas t
JOIN districts d ON t.district_id = d.id
WHERE d.name = 'Dhaka';

-- Get the upazilas of a district with their Bengali names
SELECT u.name as upazila, u.name_bn as upazila_bn
FROM upazilas u
JOIN districts d ON u.district_id = d.id
WHERE d.name = 'Tangail';
```

### MongoDB

```javascript
// Get all districts in Dhaka division
const dhakaDivision = await db.divisions.findOne({ name: 'Dhaka' });
const districts = await db.districts.find({ division_id: dhakaDivision._id }).toArray();

// Get all upazilas in a district
const tangail = await db.districts.findOne({ name: 'Tangail' });
const upazilas = await db.upazilas.find({ district_id: tangail._id }).toArray();

// Aggregation: Count upazilas per district
const counts = await db.upazilas.aggregate([
  { $group: { _id: '$district_id', count: { $sum: 1 } } },
  { $lookup: { from: 'districts', localField: '_id', foreignField: '_id', as: 'district' } },
  { $unwind: '$district' },
  { $project: { district: '$district.name', count: 1 } },
  { $sort: { count: -1 } }
]).toArray();
```

## Language Support

These dumps can be used with any programming language:

- **PHP**: Use PDO, mysqli, or Laravel migrations
- **Python**: Use SQLAlchemy, Django ORM, or pymongo
- **Java**: Use JDBC, Hibernate, or Spring Data
- **Go**: Use database/sql, GORM, or mongo-driver
- **Ruby**: Use ActiveRecord or Mongoid
- **C#/.NET**: Use Entity Framework or MongoDB.Driver

## Regenerating Dumps

If you modify the source JSON files, regenerate the dumps:

```bash
npm run generate:db
```

## Data Source

Generated from:
- `src/json/bd-division.json` (8 divisions, with Bengali names)
- `src/json/bd-district.json` (64 districts, with Bengali names)
- `src/json/bd-upazila.json` (496 upazilas)
- `src/json/bd-thana.json` (29 thanas)

Postal codes, city corporations, geocodes and population figures are not in the dumps yet. They are available as JSON files, see the [main README](../README.md#raw-json-over-http).

For the npm package with TypeScript support, see the [main README](../README.md).
