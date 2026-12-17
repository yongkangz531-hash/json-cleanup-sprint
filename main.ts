import { mkdirSync, writeFileSync } from "node:fs";

// The entry text: a Node.js 22 program that keeps the first record per
// id, sorts by ascending numeric id and preserves every field.
const entry = `import { readFileSync } from "node:fs";

// Read the whole JSON array of records from stdin.
const records = JSON.parse(readFileSync(0, "utf8"));

// One pass: index the first record seen for each id. Keying the Map by
// the numeric id itself keeps negatives and large safe integers exact;
// later duplicates, whatever data they carry, are dropped.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Sort by ascending numeric id: > and < (never subtraction or string
// comparison) order negatives and large safe integers correctly. The
// records are untouched, so every field is preserved; [] stays [].
const result = [...firstById.values()].sort(
  (a, b) => (a.id > b.id) - (a.id < b.id),
);

// Write exactly the resulting JSON array, nothing else.
process.stdout.write(JSON.stringify(result));
`;

if (entry.length < 1 || entry.length > 1000) {
  throw new Error(`entry text is ${entry.length} characters, outside 1..1000`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
