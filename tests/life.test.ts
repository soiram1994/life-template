import { expect, test } from "bun:test";
import { existsSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { todayReport } from "../tools/life";

test("today counts rows per table and reports what is missing, never a silent zero", () => {
  const d = mkdtempSync(join(tmpdir(), "life-"));
  writeFileSync(join(d, "food.tsv"), "date\tfood\n2027-01-05\tegg\n2027-01-04\trice\n2027-01-05\tbanana\n");
  writeFileSync(join(d, "foods.tsv"), "food\tkcal\negg\t70\n");
  writeFileSync(join(d, "sleep.tsv"), "date\thours\n");
  expect(todayReport(d, "2027-01-05")).toEqual(["food.tsv: 2 today", "foods.tsv: no date column", "sleep.tsv: nothing today"]);
  expect(todayReport(join(d, "nope"), "2027-01-05")[0]).toStartWith("missing:");
});

test("every path named in CLAUDE.md exists", async () => {
  const md = await Bun.file("CLAUDE.md").text();
  const paths = [...md.matchAll(/`((?:data|notes|tools|inbox|\.claude)\/[^`*<]+)`/g)].map((m) => m[1].split(",")[0].trim());
  expect(paths.length).toBeGreaterThan(5);
  expect(paths.filter((p) => !existsSync(p))).toEqual([]);
});
