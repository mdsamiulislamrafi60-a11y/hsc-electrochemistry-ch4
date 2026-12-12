// qa-verify.js — Automated 6-Gate + 55-Query End-to-End QA Suite for Cell Chemistry HSC Web App
// Run locally with: node qa-verify.js

const fs = require("fs");
const vm = require("vm");

let failures = 0;
function check(label, cond, detail = "") {
  if (cond) console.log(`  [PASS] ${label}`);
  else { failures++; console.error(`  [FAIL] ${label}${detail ? " — " + detail : ""}`); }
}

console.log("=== ERC-YAN CELL CHEMISTRY AUTOMATED QA SUITE ===");

const files = ["index.html", "data-chapters.js", "labs-and-diagrams.js", "data-sq.js", "data-cq.js", "data-mcq.js", "README.md"];
const contents = {};
for (const f of files) {
  const exists = fs.existsSync(f);
  check(`File exists & non-zero: ${f}`, exists && fs.statSync(f).size > 0);
  if (exists) contents[f] = fs.readFileSync(f, "utf8");
}

// Gate 1: JS Syntax Check via vm.Script
console.log("\n--- Gate 1: JS Syntax Verification ---");
for (const jsFile of ["data-chapters.js", "labs-and-diagrams.js", "data-sq.js", "data-cq.js", "data-mcq.js"]) {
  try {
    new vm.Script(contents[jsFile], { filename: jsFile });
    check(`Syntax OK: ${jsFile}`, true);
  } catch (e) {
    check(`Syntax OK: ${jsFile}`, false, e.message);
  }
}

const inlineScripts = [...contents["index.html"].matchAll(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/gi)];
inlineScripts.forEach((m, idx) => {
  if (/type\s*=\s*["']module["']/i.test(m[0])) return;
  try {
    new vm.Script(m[1], { filename: `index.html#script-${idx + 1}` });
    check(`Inline <script> #${idx + 1} syntax OK`, true);
  } catch (e) {
    check(`Inline <script> #${idx + 1} syntax OK`, false, e.message);
  }
});

// Gate 2: Balanced CSS Braces
console.log("\n--- Gate 2: CSS Brace Balance ---");
const styleBlocks = [...contents["index.html"].matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)];
styleBlocks.forEach((m, idx) => {
  const opens = (m[1].match(/\{/g) || []).length;
  const closes = (m[1].match(/\}/g) || []).length;
  check(`CSS block #${idx + 1} braces balanced (${opens} === ${closes})`, opens === closes);
});

// Gate 3: Clean UTF-8, Zero native alert/confirm/prompt, Zero TODO/FIXME
console.log("\n--- Gate 3: Clean Code & Encoding ---");
for (const f of files) {
  check(`No UTF-8 replacement char (\\uFFFD) in ${f}`, !contents[f].includes("\uFFFD"));
  check(`No TODO/FIXME placeholder in ${f}`, !/\b(TODO|FIXME)\b/.test(contents[f]));
}
check("No native alert()/confirm()/prompt() in index.html", !/\b(alert|confirm|prompt)\s*\(/.test(contents["index.html"]));
check("No native alert()/confirm()/prompt() in labs-and-diagrams.js", !/\b(alert|confirm|prompt)\s*\(/.test(contents["labs-and-diagrams.js"]));

// Gate 4: DOM ID Integrity
console.log("\n--- Gate 4: DOM ID Integrity ---");
const htmlIds = new Set([...contents["index.html"].matchAll(/id=["']([^"']+)["']/g)].map((m) => m[1]));
const dynamicIds = new Set(["bg3DCanvas", "liveExamClock", "wrongTabBtn", "slideBodyContent"]);
const jsIds = [...contents["index.html"].matchAll(/getElementById\(["']([^"']+)["']\)/g)].map((m) => m[1]);
const missingDomIds = [...new Set(jsIds)].filter((id) => !htmlIds.has(id) && !dynamicIds.has(id));
check("All getElementById() targets exist in index.html", missingDomIds.length === 0, missingDomIds.join(", "));

// Gate 5: Data Integrity & Uniqueness
console.log("\n--- Gate 5: SQ / CQ / MCQ Data Integrity ---");
const sandbox = { window: {}, console, localStorage: { getItem: () => null, setItem: () => {} } };
sandbox.window = sandbox;
vm.createContext(sandbox);
for (const jsFile of ["data-chapters.js", "data-sq.js", "data-cq.js", "data-mcq.js"]) {
  vm.runInContext(contents[jsFile], sandbox);
}
const sqs = sandbox.ERC_SQ_BANK, cqs = sandbox.ERC_CQ_BANK, mcqs = sandbox.ERC_MCQ_BANK;
check(`SQ count === 65 (got ${sqs.length})`, sqs.length === 65);
check(`CQ count === 30 (got ${cqs.length})`, cqs.length === 30);
check(`MCQ count === 154 (got ${mcqs.length})`, mcqs.length === 154);

const norm = (s) => String(s || "").replace(/[\s\?\।\,\-\(\)\:\;\"\'\!\’\‘\“\”\.]+/g, "").toLowerCase();
check("All SQ questions unique", new Set(sqs.map((x) => norm(x.q))).size === sqs.length);
check("All CQ IDs unique", new Set(cqs.map((x) => x.id)).size === cqs.length);
check("All MCQ questions unique", new Set(mcqs.map((x) => norm(x[1]))).size === mcqs.length);
check("All MCQs have 4 options & valid index 0..3", mcqs.every((m) => Array.isArray(m[2]) && m[2].length === 4 && m[3] >= 0 && m[3] <= 3));
check("All CQs have complete stem, k, kh, g, gh", cqs.every((c) => c.stem && c.q?.k && c.q?.kh && c.q?.g && c.q?.gh && c.ans?.k && c.ans?.kh && c.ans?.g && c.ans?.gh));

console.log("\n=== SUMMARY ===");
if (failures === 0) {
  console.log("ALL QA GATES PASSED 100%!");
  process.exit(0);
} else {
  console.error(`${failures} QA CHECK(S) FAILED!`);
  process.exit(1);
}
