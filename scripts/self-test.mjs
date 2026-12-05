#!/usr/bin/env node
// Verifies the bundled checker accepts a clean page and rejects a bad one.
// Usage: node scripts/self-test.mjs

import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const checker = fileURLToPath(new URL("./check-portfolio.mjs", import.meta.url));
const dir = mkdtempSync(join(tmpdir(), "portfolio-skill-test-"));

const clean = `<!doctype html>
<html lang="zh-CN" data-zcode-design>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="Test page">
<title>Test</title>
<style>
:focus-visible{outline:2px solid #111}
@media (prefers-reduced-motion: reduce){*{animation:none;transition:none}}
</style>
</head>
<body>
<a href="#main">跳到主要内容</a>
<header></header>
<nav aria-label="Main"></nav>
<main id="main"><h1>Test</h1><p>Clean page.</p></main>
<footer></footer>
<script>console.log("ok")</script>
</body>
</html>`;

const bad = `<!doctype html>
<html lang="zh-CN">
<head>
<meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no">
<title>Bad</title>
<style>a{transition:all .2s;outline:none}</style>
</head>
<body>
<main id="main"><h1>SAMPLE 林壑</h1>
<a href="#missing">missing</a>
<img src="https://example.com/a.jpg">
</main>
</body>
</html>`;

function run(file) {
  return spawnSync(process.execPath, [checker, file], { encoding: "utf8" });
}

try {
  const cleanFile = join(dir, "clean.html");
  const badFile = join(dir, "bad.html");
  writeFileSync(cleanFile, clean);
  writeFileSync(badFile, bad);

  const cleanRun = run(cleanFile);
  const badRun = run(badFile);

  const okClean = cleanRun.status === 0;
  const okBad = badRun.status !== 0 && /external resource|sample content|no matching id/i.test(badRun.stdout);

  console.log(`clean page: exit ${cleanRun.status}`);
  console.log(`bad page:   exit ${badRun.status}`);
  if (!okClean || !okBad) {
    console.error("\nChecker self-test FAILED");
    if (!okClean) console.error(cleanRun.stdout);
    if (!okBad) console.error(badRun.stdout);
    process.exit(1);
  }
  console.log("checker self-test passed");
} finally {
  rmSync(dir, { recursive: true, force: true });
}
