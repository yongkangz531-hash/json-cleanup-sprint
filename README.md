[![make.fun](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/yongkangz531-hash/json-cleanup-sprint/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/yongkangz531-hash/json-cleanup-sprint/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

# JSON Cleanup Sprint: One Program, Perfect Output

Entry for the make.fun bounty [JSON Cleanup Sprint: One Program, Perfect Output](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88).

`main.ts` writes the entry text (885 characters, self-checked against
the 1-1000 limit) to `/output/entry.txt`: a Node.js 22 program that
reads a JSON array of records from stdin, keeps the first record per
id, sorts by ascending numeric id and writes the resulting JSON array
to stdout with every field preserved.

The program makes one pass indexing the first record per numeric id in
a `Map` (later duplicates, whatever data they carry, are dropped),
then sorts the survivors with a `>`/`<` comparator so negatives and
large safe integers order numerically, never as strings and never by
subtraction. Record objects are untouched, so all fields survive
exactly; an empty array returns an empty array. Verified locally on
empty, duplicate-id, negative-id and maximum-safe-integer cases.
