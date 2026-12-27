---
name: new-migration
description: Create a database migration for Pulseboard. Use it
  whenever a table, column, index, or constraint has to change.
argument-hint: "[what must change]"
allowed-tools:
  - Bash(bun .claude/skills/new-migration/create.ts *)
---

# New migration

Change requested: $ARGUMENTS

1. Create the file and register it:
   `bun .claude/skills/new-migration/create.ts SHORT_NAME`
   Use lowercase words with underscores: `add_date`.
2. Write the SQL in the new file. Remember:
   - The tables contain data. A new NOT NULL column needs a
     DEFAULT.
   - SQLite cannot change a constraint. Create a new table,
     copy the rows, drop the old one, and rename the new one.
   - Tables are STRICT.
3. Add a test to test/migrations.test.ts. It must open a
   database at the previous version, insert a row, apply the
   new migration, and check that the row is still correct.
4. Run `bun run verify`.
5. Report: the SQL, what happens to existing rows, and whether
   the previous version of the program would still work.

Never edit a migration that is already committed.
