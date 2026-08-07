import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { JA_CATALOG } from "../src/lib/translations-ja.ts";

function findClosingBrace(text, openIndex) {
  let depth = 0;
  for (let i = openIndex; i < text.length; i++) {
    if (text[i] === "{") depth++;
    else if (text[i] === "}") {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

const files = [];
function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) walk(p);
    else if (/\.tsx?$/.test(entry.name)) files.push(p);
  }
}
export function findMissingJapaneseStrings() {
  if (files.length === 0) {
    walk("src/app");
    walk("src/components");
  }
  const missing = new Map();
  for (const file of files) {
    const src = readFileSync(file, "utf8");
    if (!/useI18n\(\s*zh,\s*en\s*\)/.test(src)) continue;
    const match = src.match(/const en\s*:\s*typeof zh\s*=\s*\{/);
    if (!match || match.index === undefined) continue;
    const open = src.indexOf("{", match.index);
    const close = findClosingBrace(src, open);
    if (close < 0) continue;
    const obj = src.slice(open, close);
    const strings = [];
    for (const m of obj.matchAll(/(?::|,)\s*"((?:[^"\\]|\\.)*)"/g)) {
      const value = m[1].replace(/\\"/g, '"');
      if (value.trim()) strings.push(value);
    }
    const unique = [...new Set(strings)];
    const missingHere = unique.filter((s) => !(s in JA_CATALOG));
    if (missingHere.length) missing.set(file, missingHere);
  }
  return missing;
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isMain) {
  const missing = findMissingJapaneseStrings();
  if (process.argv.includes("--list")) {
    const all = new Set([...missing.values()].flat());
    console.log([...all].sort().join("\n"));
  } else {
    let total = 0;
    for (const [file, list] of missing) {
      console.log(`\n${file} (${list.length})`);
      console.log(list.slice(0, 25).join(" | "));
      total += list.length;
    }
    console.log(`\nFiles with missing Japanese strings: ${missing.size}; total missing: ${total}`);
  }
}
