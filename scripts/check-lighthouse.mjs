import fs from "node:fs";

const reportPath = process.argv[2] || "/tmp/portfolio-lighthouse.json";
if (!fs.existsSync(reportPath)) {
  console.error("Lighthouse report not found: " + reportPath);
  process.exit(1);
}
const report = JSON.parse(fs.readFileSync(reportPath, "utf8"));
const minimumScores = { performance: 90, accessibility: 100, "best-practices": 100, seo: 100 };
const failures = [];
const scores = {};
for (const [category, minimum] of Object.entries(minimumScores)) {
  const score = report.categories?.[category]?.score;
  if (typeof score !== "number") {
    failures.push("Missing Lighthouse category: " + category);
    continue;
  }
  scores[category] = Math.round(score * 100);
  if (scores[category] < minimum) failures.push(category + " score " + scores[category] + " is below " + minimum);
}
const audit = report.audits || {};
const budgets = [
  ["first-contentful-paint", 1800, "FCP"],
  ["largest-contentful-paint", 2700, "LCP"],
  ["total-blocking-time", 300, "TBT"],
  ["cumulative-layout-shift", 0.1, "CLS"]
];
const metrics = {};
for (const [id, limit, label] of budgets) {
  const value = audit[id]?.numericValue;
  if (typeof value !== "number") {
    failures.push("Missing Lighthouse metric: " + label);
    continue;
  }
  metrics[label] = label === "CLS" ? Number(value.toFixed(3)) : Math.round(value);
  if (value > limit) failures.push(label + " " + metrics[label] + (label === "CLS" ? "" : "ms") + " exceeds budget " + limit + (label === "CLS" ? "" : "ms"));
}
console.log("Lighthouse scores:", JSON.stringify(scores));
console.log("Lighthouse metrics:", JSON.stringify(metrics));
if (failures.length) {
  console.error("Lighthouse quality gate failed:");
  failures.forEach(message => console.error(" - " + message));
  process.exit(1);
}
console.log("Lighthouse quality gates passed.");
