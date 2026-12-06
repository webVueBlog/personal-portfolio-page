#!/usr/bin/env node
// Static pre-flight for a generated portfolio page. No dependencies.
// Usage: node check-portfolio.mjs <path-to-index.html>

import { readFileSync, statSync } from "node:fs";
import { resolve } from "node:path";

const path = process.argv[2];
if (!path) {
  console.error("Usage: node check-portfolio.mjs <path-to-index.html>");
  process.exit(2);
}

const file = resolve(path);
let html;
try {
  html = readFileSync(file, "utf8");
} catch (error) {
  console.error(`Cannot read ${file}: ${error.message}`);
  process.exit(2);
}

const errors = [];
const warnings = [];
const lineOf = (index) => html.slice(0, index).split("\n").length;
const report = (list, kind, message, index) => {
  list.push(index == null ? `${kind} ${message}` : `${kind} line ${lineOf(index)}: ${message}`);
};

// Strip comments for structural checks, but keep offsets stable by replacing
// commented characters with spaces (newlines preserved).
const scrubbed = html.replace(/<!--[\s\S]*?-->/g, (match) =>
  match.replace(/[^\n]/g, " "),
);

// --- Required document scaffolding -----------------------------------------

if (!/<html\b/i.test(scrubbed)) report(errors, "ERROR", "missing <html> element");
if (!/<html\b[^>]*\blang\s*=/i.test(scrubbed)) report(errors, "ERROR", "missing lang on <html>");
if (!/<title>\s*\S[\s\S]*?<\/title>/i.test(scrubbed)) report(errors, "ERROR", "missing or empty <title>");
if (!/<meta\b[^>]*name\s*=\s*["']viewport["'][^>]*>/i.test(scrubbed)) {
  report(errors, "ERROR", "missing viewport meta");
}
if (!/<meta\b[^>]*name\s*=\s*["']description["'][^>]*>/i.test(scrubbed)) {
  report(warnings, "WARN", "missing meta description");
}
if (!/<main\b/i.test(scrubbed)) report(warnings, "WARN", "missing <main> landmark");
if (!/<header\b/i.test(scrubbed)) report(warnings, "WARN", "missing <header> landmark");
if (!/<footer\b/i.test(scrubbed)) report(warnings, "WARN", "missing <footer> landmark");
if (!/<nav\b/i.test(scrubbed)) report(warnings, "WARN", "missing <nav> landmark");
if (!/<a\b[^>]*href\s*=\s*["']#(?:main|content)["']/i.test(scrubbed)) {
  report(warnings, "WARN", "no skip link to #main / #content");
}
if (!/data-zcode-design/i.test(scrubbed)) {
  report(warnings, "WARN", "missing data-zcode-design on <html> (ZCode design marker)");
}

const h1Count = (scrubbed.match(/<h1\b/gi) || []).length;
if (h1Count === 0) report(errors, "ERROR", "missing <h1>");
if (h1Count > 1) report(warnings, "WARN", `${h1Count} <h1> elements; use one and style <h2> for the rest`);

// --- External dependencies (must work offline) ------------------------------

const externalAttr = /\b(?:src|href|poster|srcset)\s*=\s*["']((?:https?:)?\/\/[^"']+)["']/gi;
let match;
while ((match = externalAttr.exec(scrubbed))) {
  report(errors, "ERROR", `external resource: ${match[1]}`, match.index);
}

const cssUrl = /(?:url\(|@import\s+)\s*["']?((?:https?:)?\/\/[^)"']+)/gi;
while ((match = cssUrl.exec(scrubbed))) {
  report(errors, "ERROR", `external CSS url(): ${match[1]}`, match.index);
}

if (/<script\b[^>]*\btype\s*=\s*["']module["']/i.test(scrubbed)) {
  report(errors, "ERROR", "type=\"module\" script will not run from file://; use a classic inline script");
}
if (/\bfetch\s*\(|\bXMLHttpRequest\b/.test(scrubbed)) {
  report(errors, "ERROR", "network request in page; inline the data instead");
}

// --- Images and alt text ----------------------------------------------------

const imgTags = scrubbed.match(/<img\b[^>]*>/gi) || [];
for (const tag of imgTags) {
  if (!/\balt\s*=/i.test(tag)) {
    const at = scrubbed.indexOf(tag);
    report(errors, "ERROR", `<img> without alt: ${tag.slice(0, 90)}`, at);
  }
}

// --- Internal anchors and duplicate ids ------------------------------------

const ids = new Map();
const idRe = /\bid\s*=\s*["']([^"']+)["']/gi;
while ((match = idRe.exec(scrubbed))) {
  const id = match[1];
  if (ids.has(id)) {
    report(errors, "ERROR", `duplicate id="${id}"`, match.index);
  } else {
    ids.set(id, true);
  }
}

const hashLinks = scrubbed.match(/href\s*=\s*["']#[^"']*["']/gi) || [];
for (const href of hashLinks) {
  const id = href.replace(/^href\s*=\s*["']#?/i, "").replace(/["']$/, "");
  if (id === "") {
    const at = scrubbed.indexOf(href);
    report(warnings, "WARN", "href=\"#\" placeholder link", at);
  } else if (!ids.has(id)) {
    const at = scrubbed.indexOf(href);
    report(errors, "ERROR", `anchor #${id} has no matching id`, at);
  }
}

// --- CSS / motion basics ----------------------------------------------------

if (/transition\s*:\s*all\b/i.test(scrubbed)) {
  report(warnings, "WARN", "transition: all — animate transform and opacity instead");
}
if (/user-scalable\s*=\s*no/i.test(scrubbed)) {
  report(errors, "ERROR", "user-scalable=no blocks zoom");
}
if (!/prefers-reduced-motion/i.test(scrubbed)) {
  report(warnings, "WARN", "no prefers-reduced-motion handling");
}
if (!/:focus-visible/i.test(scrubbed)) {
  report(warnings, "WARN", "no :focus-visible styling");
}
if (/outline\s*:\s*(?:none|0)\b/i.test(scrubbed) && !/:focus-visible/i.test(scrubbed)) {
  report(errors, "ERROR", "outline removed without a focus-visible replacement");
}

// --- Sample content ---------------------------------------------------------

const sampleTokens = [
  "SAMPLE",
  "林壑",
  "LIN HE",
  "溪口茶室",
  "山脊图书馆",
  "棉纺厂",
  "巷宅",
  "沈砚",
  "SHEN YAN",
  "青芝坞",
  "湖墅南路",
  "转塘",
  "shenyan.photo",
  "陈屿",
  "CHEN YU",
  "chenyu.design",
  "周启",
  "ZHOU QI",
  "zhouqi.dev",
  "宋桁",
  "SONG HENG",
  "songheng.finance",
  "林可",
  "LIN KE",
  "linke.pm",
  "example.com",
  "lorem ipsum",
  "placeholder text",
  "示例",
];

for (const token of sampleTokens) {
  const re = new RegExp(token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi");
  let hit;
  while ((hit = re.exec(html))) {
    report(errors, "ERROR", `sample content left in page: "${token}"`, hit.index);
    break;
  }
}

// --- Size sanity ------------------------------------------------------------

try {
  const bytes = statSync(file).size;
  if (bytes > 2_500_000) {
    report(warnings, "WARN", `file is ${(bytes / 1_048_576).toFixed(1)} MB; consider compressing images`);
  }
} catch {}

// --- Output -----------------------------------------------------------------

for (const line of errors) console.log(line);
for (const line of warnings) console.log(line);

const summary = `${errors.length} error(s), ${warnings.length} warning(s) — ${file}`;
console.log(summary);

process.exit(errors.length > 0 ? 1 : 0);
