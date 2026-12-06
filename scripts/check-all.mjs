#!/usr/bin/env node
// Checks every bundled template and showcase page with the static checker.
// Demo names are expected in these files, so sample checks are skipped here;
// generated portfolios should still run check-portfolio.mjs without the flag.

import { readdirSync } from "node:fs";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const checker = join(root, "scripts", "check-portfolio.mjs");
const templates = readdirSync(join(root, "assets"))
  .filter((name) => name.endsWith(".html"))
  .map((name) => join("assets", name));
const examples = readdirSync(join(root, "docs", "examples"))
  .filter((name) => name.endsWith(".html"))
  .map((name) => join("docs", "examples", name));
const pages = ["docs/index.html", ...examples, ...templates];

let failed = 0;
for (const page of pages) {
  const result = spawnSync(process.execPath, [checker, join(root, page), "--allow-sample"], {
    encoding: "utf8",
  });
  const summary = result.stdout.trim().split("\n").at(-1) || "no output";
  console.log(`${result.status === 0 ? "PASS" : "FAIL"} ${page} — ${summary}`);
  if (result.status !== 0) {
    failed += 1;
    console.log(result.stdout.trim());
    if (result.stderr.trim()) console.log(result.stderr.trim());
  }
}

if (failed > 0) {
  console.error(`\n${failed} page(s) failed`);
  process.exit(1);
}
console.log(`\nall ${pages.length} pages passed`);
