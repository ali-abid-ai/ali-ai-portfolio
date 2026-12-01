import fs from "node:fs";
import path from "node:path";

const html = fs.readFileSync("index.html", "utf8");
const js = fs.readFileSync("script.js", "utf8");
const errors = [];
const ids = [...html.matchAll(/\\bid="([^"]+)"/g)].map(m => m[1]);
const duplicates = ids.filter((id, i) => ids.indexOf(id) !== i);
if (duplicates.length) errors.push("Duplicate HTML IDs: " + [...new Set(duplicates)].join(", "));

for (const tag of html.matchAll(/<button\\b[^>]*>/gi)) {
  if (!/\\btype=["'](?:button|submit|reset)["']/i.test(tag[0])) errors.push("Button without explicit type: " + tag[0]);
}
for (const tag of html.matchAll(/<img\\b[^>]*>/gi)) {
  if (!/\\balt=["']/i.test(tag[0])) errors.push("Image without alt text: " + tag[0]);
}
for (const tag of html.matchAll(/<a\\b[^>]*target=["']_blank["'][^>]*>/gi)) {
  if (!/\\brel=["'][^"']*noopener/i.test(tag[0])) errors.push("External blank link missing noopener: " + tag[0]);
}
const staticIds = [...js.matchAll(/\\$\\("#([^"]+)"\\)/g)].map(m => m[1]).filter(id => !id.includes(" "));
for (const id of [...new Set(staticIds)]) if (!ids.includes(id)) errors.push("Script selector references missing HTML ID: #" + id);
if (!js.includes('nav=$$("#navLinks a")')) errors.push("Navigation links must be selected as a collection.");
if (!js.includes('filters=$$(".filter"),cards=$$(".project-card")')) errors.push("Project filter/card selectors must be collections.");
if (!html.includes('id="main"')) errors.push("Missing main content target for skip link.");
if (!html.includes('href="#main"')) errors.push("Missing skip-to-content link.");

const localFiles = new Set();
for (const match of html.matchAll(/(?:href|src)=["']([^"']+)["']/gi)) {
  const url = match[1];
  if (/^(?:https?:|mailto:|tel:|#|data:|javascript:)/i.test(url)) continue;
  localFiles.add(url.split(/[?#]/)[0]);
}
for (const file of localFiles) {
  if (file && !fs.existsSync(file)) errors.push("Missing local file: " + file);
}
if (errors.length) {
  console.error("Portfolio quality checks FAILED:");
  errors.forEach(e => console.error(" - " + e));
  process.exit(1);
}
console.log("Portfolio quality checks passed.");
console.log("IDs: " + ids.length + " (no duplicates)");
console.log("Buttons, image alt text, external link safety, static selectors, key interactive collections, and local files verified.");
