#!/usr/bin/env bun
// The one tool. Start small: each command is added the second time you ask for the same thing,
// with a test in tests/. Numbers in replies come from here, never from the model's memory.
//   bun tools/life.ts today          rows logged today, per data table (missing table = reported)
//   bun tools/life.ts capture "..."  save a raw line to inbox/capture.tsv, to file later
import { appendFileSync, existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const REPO = join(import.meta.dir, "..");
export const today = (d = new Date()) => d.toLocaleDateString("sv-SE"); // YYYY-MM-DD, local time

/** Rows dated `day` in each data/*.tsv that has a «date» column. A table that is missing or empty says so. */
export function todayReport(dir: string, day: string): string[] {
  if (!existsSync(dir)) return [`missing: ${dir}`];
  return readdirSync(dir).filter((f) => f.endsWith(".tsv")).sort().map((f) => {
    const [head, ...rows] = readFileSync(join(dir, f), "utf8").split("\n").filter(Boolean);
    const i = (head ?? "").split("\t").indexOf("date");
    if (i < 0) return `${f}: no date column`;
    const n = rows.filter((r) => r.split("\t")[i] === day).length;
    return `${f}: ${n ? `${n} today` : "nothing today"}`;
  });
}

if (import.meta.main) {
  const [cmd, ...rest] = process.argv.slice(2);
  if (cmd === "today") console.log(todayReport(join(REPO, "data"), today()).join("\n"));
  else if (cmd === "capture" && rest.length) {
    const id = crypto.randomUUID().slice(0, 8);
    appendFileSync(join(REPO, "inbox", "capture.tsv"), `${id}\t${today()}\t${rest.join(" ").replace(/[\t\n]/g, " ")}\n`);
    console.log(`captured ${id}`);
  } else { console.log("usage: life today | life capture \"<text>\""); process.exit(cmd ? 1 : 0); }
}
