// Totals the points in test names like "Q1: something (5 pts)" from results.json.
import fs from "node:fs";

const report = JSON.parse(fs.readFileSync("results.json", "utf8"));
const files = [...report.testResults].sort((a, b) => a.name.localeCompare(b.name, "en", { numeric: true }));

let earned = 0;
let possible = 0;
const rows = [];
for (const file of files) {
  for (const t of file.assertionResults) {
    const title = t.title.replaceAll(String.raw`\"`, "\"");
    const pts = Number(/\((\d+) pts?\)/.exec(title)?.[1] ?? 0);
    const passed = t.status === "passed";
    possible += pts;
    if (passed) earned += pts;
    rows.push({ title, passed, got: passed ? pts : 0, pts });
  }
}
// Files are ordered 01..10, tests keep their order inside a file => Q1, Q2, ... Q10.

// GitHub markdown: code spans stop <Type> being read as HTML; "|" must be escaped inside a table cell.
const cell = (s) => "`" + s.replaceAll("|", "\\|") + "`";
const md =
  `## Score: ${earned}/${possible}\n\n| | Test | Points |\n|---|---|---|\n` +
  rows.map((r) => `| ${r.passed ? "✅" : "❌"} | ${cell(r.title)} | ${r.got}/${r.pts} |`).join("\n") +
  "\n";

console.log(`Score: ${earned}/${possible}\n`);
for (const r of rows) console.log(`${r.passed ? "PASS" : "FAIL"}  ${r.got}/${r.pts}  ${r.title}`);
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, md);
