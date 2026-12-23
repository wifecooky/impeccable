#!/usr/bin/env node
// Rebuilds the patched skill: the upstream part of SKILL.md (everything before the additions heading), then patch.md.
//   node sync-skill.js          write skills/impeccable/SKILL.md
//   node sync-skill.js --check  exit 1 when SKILL.md is not upstream + patch.md (run before a commit)
// patch.md is the source of the extra rules. A rule added there and not synced is never loaded by the skill.
const fs = require("node:fs");
const path = require("node:path");

const MARK = "## Additions (not upstream)";
const file = path.join(__dirname, "skills", "impeccable", "SKILL.md");
const patch = fs.readFileSync(path.join(__dirname, "patch.md"), "utf8");
const now = fs.readFileSync(file, "utf8");
const at = now.indexOf(MARK);
if (at < 0 || !patch.startsWith(MARK)) {
  console.error(`sync-skill: "${MARK}" must be the first line of patch.md and a heading in SKILL.md`);
  process.exit(2);
}
const want = now.slice(0, at) + patch;
const rules = (s) => (s.slice(s.indexOf(MARK)).match(/^### /gm) || []).length;

if (now === want) {
  console.log(`SKILL.md is in sync with patch.md: ${rules(want)} rules`);
} else if (process.argv.includes("--check")) {
  console.error(`SKILL.md has ${rules(now)} extra rules, patch.md has ${rules(want)}. Run: node sync-skill.js`);
  process.exit(1);
} else {
  fs.writeFileSync(file, want);
  console.log(`SKILL.md: ${rules(now)} → ${rules(want)} extra rules`);
}
