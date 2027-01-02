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
let warnings = 0;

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

// ---------------------------------------------------------------------------
// Internal link checking
//
// The live site serves each manifest page at /docs/<frontmatter tab>/<slug>,
// where slug is the frontmatter `slug:` override when present and the slugified
// frontmatter `title` otherwise. Links are checked against a registry built the
// same way, plus plain-on-disk resolution for relative .md links.
// ---------------------------------------------------------------------------

function frontmatterText(content) {
  const fm = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  return fm ? fm[1] : "";
}

function frontmatterValue(fmText, key) {
  const m = fmText.match(new RegExp("^" + key + ":\\s*(.*)$", "m"));
  return m ? m[1].trim() : undefined;
}

function slugifyTitle(title) {
  return (title || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// GitHub-style heading anchor: lowercase, punctuation stripped (hyphens,
// underscores and spaces kept), spaces become hyphens, runs are kept as-is.
function anchorSlug(text) {
  return (text || "")
    .replace(/`/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}_\- ]/gu, "")
    .replace(/\s/g, "-");
}

// Route registry: "tab/slug" -> { file, title }.
const registry = new Map();
for (const file of files) {
  if (!fs.existsSync(file)) continue;
  const fmText = frontmatterText(fs.readFileSync(file, "utf8"));
  const tab = frontmatterValue(fmText, "tab");
  const title = frontmatterValue(fmText, "title");
  const override = frontmatterValue(fmText, "slug");
  if (!tab || (!title && !override)) continue;
  const slug = override || slugifyTitle(title);
  const key = `${tab}/${slug}`;
  if (registry.has(key)) {
    console.warn(
      "WARN duplicate docs route (" + key + "):",
      registry.get(key).file,
      "and",
      file
    );
    warnings++;
    continue;
  }
  registry.set(key, { file, title });
}

// Heading anchors per doc file, collected outside fenced code blocks.
const headingCache = new Map();
function headingsOf(file) {
  if (headingCache.has(file)) return headingCache.get(file);
  const lines = codeFencesBlanked(fs.readFileSync(file, "utf8")).split(/\r?\n/);
  const headings = [];
  for (const line of lines) {
    const h = line.match(/^ {0,3}(#{1,6})\s+(.+?)\s*#*\s*$/);
    if (h) headings.push(h[2]);
  }
  headingCache.set(file, headings);
  return headings;
}

function anchorExists(headings, fragment) {
  const counts = new Map();
  for (const heading of headings) {
    const slug = anchorSlug(heading);
    if (slug) counts.set(slug, (counts.get(slug) || 0) + 1);
  }
  if (counts.has(fragment)) return true;
  const numbered = fragment.match(/^(.*)-(\d+)$/);
  if (numbered) {
    const base = counts.get(numbered[1]);
    const n = Number(numbered[2]);
    if (base !== undefined && n >= 1 && n <= base - 1) return true;
  }
  return false;
}

// Replace fenced code block lines with empty lines so link and heading scans
// never see code samples, while line numbers stay stable.
function codeFencesBlanked(content) {
  let fence = null;
  return content
    .split(/\r?\n/)
    .map((line) => {
      const fenceMark = line.match(/^\s{0,3}(`{3,}|~{3,})/);
      if (fence) {
        if (
          fenceMark &&
          fenceMark[1][0] === fence.char &&
          fenceMark[1].length >= fence.len
        ) {
          fence = null;
        }
        return "";
      }
      if (fenceMark) {
        fence = { char: fenceMark[1][0], len: fenceMark[1].length };
        return "";
      }
      return line;
    })
    .join("\n");
}

const ASSET_EXT =
  /\.(png|jpe?g|gif|svg|webp|ico|avif|css|js|mjs|cjs|json|txt|pdf|zip|mp4|mp3|wav|woff2?|ttf|eot|html?)$/i;

function levenshtein(a, b) {
  const dp = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = dp[j];
      dp[j] = Math.min(
        dp[j] + 1,
        dp[j - 1] + 1,
        prev + (a[i - 1] === b[j - 1] ? 0 : 1)
      );
      prev = tmp;
    }
  }
  return dp[b.length];
}

function closestRoutes(key) {
  const ranked = [...registry.keys()]
    .map((k) => {
      let d = levenshtein(key, k);
      if (k.split("/")[0] === key.split("/")[0]) d -= 0.5;
      return [k, d];
    })
    .sort((a, b) => a[1] - b[1]);
  return ranked.slice(0, 3).map(([k]) => k);
}

function closestAnchors(headings, fragment) {
  const ranked = [...new Set(headings.map(anchorSlug))]
    .filter(Boolean)
    .map((s) => [s, levenshtein(fragment, s)])
    .sort((a, b) => a[1] - b[1]);
  return ranked.slice(0, 3).map(([s]) => s);
}

function reportBrokenLink(file, line, target, suggestion) {
  console.error(`BROKEN LINK (${file}:${line} -> ${target})`);
  if (suggestion) console.error("    closest route:", suggestion);
  errors++;
}

function reportBrokenAnchor(file, line, target, headings) {
  console.error(`BROKEN ANCHOR (${file}:${line} -> ${target})`);
  const suggestion = closestAnchors(headings, target.split("#")[1] || "");
  if (suggestion.length)
    console.error("    closest heading anchor:", suggestion.join(", "));
  errors++;
}

// Resolve a site-absolute /docs/... route path (fragment already removed).
// Returns { status: "ok" | "skip" | "broken" | "ambiguous", file? }.
function resolveSiteRoute(routePath) {
  if (routePath === "/docs/mini-apps" || routePath === "/docs/mini-apps/") {
    return { status: "ok" }; // the docs home
  }
  if (routePath.startsWith("/docs/raw/")) return { status: "skip" };
  const rest = routePath.replace(/^\/docs\/(mini-apps\/)?/, "");
  const segments = rest.split("/").filter(Boolean);
  if (segments.length === 2) {
    const key = segments.join("/");
    const entry = registry.get(key);
    if (!entry) return { status: "broken", key };
    if (!fs.existsSync(entry.file)) return { status: "skip" };
    return { status: "ok", file: entry.file };
  }
  if (segments.length === 1 && ASSET_EXT.test(segments[0])) {
    return { status: "skip" };
  }
  return { status: "ambiguous" };
}

function checkFragment(file, line, target, targetFile) {
  const fragment = target.split("#")[1];
  if (!fragment) return;
  if (!targetFile) {
    console.warn(
      `WARN unverified anchor (${file}:${line} -> ${target}): target page not resolvable to a file`
    );
    warnings++;
    return;
  }
  const headings = headingsOf(targetFile);
  let decoded = null;
  try {
    decoded = decodeURIComponent(fragment);
  } catch {
    decoded = null;
  }
  if (
    (!decoded || !anchorExists(headings, decoded)) &&
    !anchorExists(headings, fragment)
  ) {
    reportBrokenAnchor(file, line, target, headings);
  }
}

function classifyAndCheck(file, line, rawTarget) {
  let target = rawTarget.trim();
  const titleSuffix = target.match(/\s+("[^"]*"|'[^']*')$/);
  if (titleSuffix) target = target.slice(0, titleSuffix.index).trim();
  if (target.startsWith("<") && target.endsWith(">")) {
    target = target.slice(1, -1);
  }
  if (!target) return;
  if (/^(https?:)?\/\//i.test(target) || /^(mailto|tel):/i.test(target)) {
    return; // external
  }
  const [route, fragment] = target.split("#");
  if (!route && fragment !== undefined) {
    // same-page anchor
    checkFragment(file, line, target, file);
    return;
  }
  if (route.startsWith("/")) {
    if (route.startsWith("/docs/")) {
      const resolved = resolveSiteRoute(route);
      if (resolved.status === "broken") {
        reportBrokenLink(file, line, target, closestRoutes(resolved.key).join(", "));
      } else if (resolved.status === "ambiguous") {
        console.warn(
          `WARN ambiguous docs route (${file}:${line} -> ${target}): not a <tab>/<slug> docs route`
        );
        warnings++;
      } else if (resolved.status === "ok") {
        checkFragment(file, line, target, resolved.file);
      }
    }
    // other site-absolute routes (/developers, /apps, /sdk/...) are not docs pages
    return;
  }
  // relative target
  if (ASSET_EXT.test(route)) return; // raw asset
  const resolved = path.resolve(path.dirname(file), route);
  if (!fs.existsSync(resolved)) {
    if (route.endsWith(".md")) {
      reportBrokenLink(file, line, target);
    } else {
      console.warn(
        `WARN unresolvable relative target (${file}:${line} -> ${target}): not a .md file and not found on disk`
      );
      warnings++;
    }
    return;
  }
  if (route.endsWith(".md")) {
    checkFragment(file, line, target, resolved);
  }
}

function scanFileForLinks(file) {
  const lines = codeFencesBlanked(fs.readFileSync(file, "utf8")).split(/\r?\n/);
  lines.forEach((rawLine, index) => {
    const lineNo = index + 1;
    // drop inline code spans and HTML comments so samples are not scanned
    const line = rawLine
      .replace(/`[^`]*`/g, "")
      .replace(/<!--.*?-->/g, "");
    for (const m of line.matchAll(/\[[^\]]*\]\(([^)]*)\)/g)) {
      classifyAndCheck(file, lineNo, m[1]);
    }
    for (const m of line.matchAll(/\bhref\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)) {
      classifyAndCheck(file, lineNo, m[1] !== undefined ? m[1] : m[2]);
    }
  });
}

for (const file of docs) {
  scanFileForLinks(file);
}

// docs.json homeGroups entries must resolve to real pages too.
for (const group of cfg.homeGroups || []) {
  for (const item of group.items || []) {
    if (item.slug !== undefined) {
      const key = `${item.tab || ""}/${item.slug}`;
      if (!registry.has(key)) {
        console.error(`UNRESOLVED homeGroups slug (${key})`);
        const suggestion = closestRoutes(key).join(", ");
        if (suggestion) console.error("    closest route:", suggestion);
        errors++;
      }
    } else if (item.href !== undefined) {
      const href = item.href.split("#")[0];
      if (/^(https?:)?\/\//i.test(href)) continue;
      if (href.startsWith("/docs/")) {
        const resolved = resolveSiteRoute(href);
        if (resolved.status === "broken") {
          console.error(
            `UNRESOLVED homeGroups href (${href})`
          );
          const suggestion = closestRoutes(resolved.key).join(", ");
          if (suggestion) console.error("    closest route:", suggestion);
          errors++;
        } else if (resolved.status === "ambiguous") {
          console.warn(`WARN ambiguous homeGroups href (${href})`);
          warnings++;
        }
      } else {
        console.warn(`WARN ambiguous homeGroups href (${href})`);
        warnings++;
      }
    }
  }
}

if (errors > 0) {
  console.error("Validation failed with", errors, "error(s).");
  if (warnings > 0) console.error("Warnings:", warnings);
  process.exit(1);
}

if (warnings > 0) console.warn("Warnings:", warnings);
console.log(
  "Validation passed:",
  files.length,
  "manifest files,",
  docs.length,
  "doc files checked."
);
