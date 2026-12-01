#!/usr/bin/env node
// Validates the skills in skills/*/SKILL.md and scans text files for emails and absolute user paths.
// Usage: node scripts/validar-skills.mjs
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join, relative, extname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const skillsDir = join(root, "skills");
const errors = [];

const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/;
const USER_PATH = /\b[A-Za-z]:[\\/]Users[\\/]/i;
const D_DRIVE = /\bD:[\\/]/i;
const NAME_FORMAT = /^[a-z0-9]+(-[a-z0-9]+)*$/;

function unquote(value) {
  const v = value.trim();
  if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
    return v.slice(1, -1);
  }
  return v;
}

function parseFrontmatter(text) {
  const lines = text.replace(/^﻿/, "").split(/\r?\n/);
  if (lines[0] !== "---") return null;
  const end = lines.indexOf("---", 1);
  if (end === -1) return null;
  const data = {};
  for (const line of lines.slice(1, end)) {
    const m = line.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
    if (m) data[m[1]] = unquote(m[2]);
  }
  return data;
}

function scanContent(file, text) {
  const rel = relative(root, file);
  text.split(/\r?\n/).forEach((line, i) => {
    const where = `${rel}:${i + 1}`;
    if (EMAIL.test(line)) errors.push(`${where}: contains an email address`);
    if (USER_PATH.test(line)) errors.push(`${where}: contains a user path`);
    if (D_DRIVE.test(line)) errors.push(`${where}: contains an absolute drive path`);
  });
}

// 1. Skills
if (!existsSync(skillsDir)) {
  errors.push("skills/ folder not found");
} else {
  const dirs = readdirSync(skillsDir).filter((d) => statSync(join(skillsDir, d)).isDirectory());
  if (dirs.length === 0) errors.push("skills/ has no skill folders");
  for (const dir of dirs) {
    const file = join(skillsDir, dir, "SKILL.md");
    if (!existsSync(file)) {
      errors.push(`skills/${dir}: missing SKILL.md`);
      continue;
    }
    const text = readFileSync(file, "utf8");
    const fm = parseFrontmatter(text);
    if (!fm) {
      errors.push(`skills/${dir}/SKILL.md: missing frontmatter`);
      continue;
    }
    if (!fm.name) errors.push(`skills/${dir}/SKILL.md: missing name`);
    if (!fm.description) errors.push(`skills/${dir}/SKILL.md: missing description`);
    if (fm.name && fm.name !== dir) errors.push(`skills/${dir}/SKILL.md: name "${fm.name}" does not match folder "${dir}"`);
    if (fm.name && (!NAME_FORMAT.test(fm.name) || fm.name.length > 64)) {
      errors.push(`skills/${dir}/SKILL.md: name must be lowercase with hyphens, 64 characters at most`);
    }
    if (fm.description && fm.description.length > 1024) {
      errors.push(`skills/${dir}/SKILL.md: description is longer than 1024 characters`);
    }
  }
}

// 2. Emails and absolute paths in every Markdown, JSON and YAML file
const SCAN_EXT = new Set([".md", ".json", ".yml", ".yaml"]);
function walk(dir) {
  for (const entry of readdirSync(dir)) {
    if (entry === ".git" || entry === "node_modules") continue;
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full);
    else if (SCAN_EXT.has(extname(entry).toLowerCase())) scanContent(full, readFileSync(full, "utf8"));
  }
}
walk(root);

if (errors.length) {
  console.error(`Skill validation failed (${errors.length}):`);
  for (const e of errors) console.error(`- ${e}`);
  process.exit(1);
}
console.log("Skill validation passed.");
