import fs from "node:fs";
import path from "node:path";

const cfg = JSON.parse(fs.readFileSync("docs.json", "utf8"));
const files = cfg.files || [];
const requiredKeys = ["title", "tab", "group", "order", "pitch"];
const forbidden = [
  "This Is A Draft",
  "working draft",
  "Not Settled Yet",
  "open for counsel",
];

let errors = 0;

const seenFiles = new Set();
for (const file of files) {
  if (seenFiles.has(file)) {
    console.error("DUPLICATE manifest file:", file);
    errors++;
  }
  seenFiles.add(file);
  if (!fs.existsSync(file)) {
    console.error("MISSING manifest file:", file);
    errors++;
  }
}

for (const entry of fs.readdirSync("docs", { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const catDir = path.join("docs", entry.name);
  const hasOverview = fs
    .readdirSync(catDir)
    .some((f) => f === `${entry.name}-overview.md` || f === "overview.md");
  if (!hasOverview) {
    console.error("MISSING overview file in category:", catDir);
    errors++;
  }
}

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(full);
    return entry.name.endsWith(".md") ? [full] : [];
  });
}

const docs = walk("docs");
for (const file of docs) {
  if (!seenFiles.has(file)) {
    console.error("ORPHAN doc file not in docs.json:", file);
    errors++;
  }
  const content = fs.readFileSync(file, "utf8");
  const fm = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!fm) {
    console.error("MISSING frontmatter:", file);
    errors++;
    continue;
  }
  for (const key of requiredKeys) {
    if (!new RegExp("^" + key + ":", "m").test(fm[1])) {
      console.error("MISSING frontmatter key (" + key + "):", file);
      errors++;
    }
  }
  const slugMatch = fm[1].match(/^slug:\s*(.+)$/m);
  if (slugMatch) {
    const slugVal = slugMatch[1].trim();
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slugVal)) {
      console.error("INVALID frontmatter slug (" + slugVal + "):", file);
      errors++;
    }
  }
  const lower = content.toLowerCase();
  for (const phrase of forbidden) {
    if (lower.includes(phrase.toLowerCase())) {
      console.error("FORBIDDEN draft marker (" + phrase + "):", file);
      errors++;
    }
  }
}

if (errors > 0) {
  console.error("Validation failed with", errors, "error(s).");
  process.exit(1);
}

console.log(
  "Validation passed:",
  files.length,
  "manifest files,",
  docs.length,
  "doc files checked."
);
