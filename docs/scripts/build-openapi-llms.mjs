#!/usr/bin/env node
// Generate OpenAPI-only Agent indexes. The groups come from the same
// openapi-nav.yml that renders the human documentation sidebar.
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const docs = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const site = "https://www.whobot.com/skills/docs/openapi";
const nav = await readFile(path.join(docs, "_data", "openapi-nav.yml"), "utf8");
const groups = [];
let current;
for (const line of nav.split("\n")) {
  const section = line.match(/^- section:\s*(.+)$/);
  if (section) {
    current = { title: section[1].trim(), pages: [] };
    groups.push(current);
    continue;
  }
  const page = line.match(/^\s+- \{\s*title:\s*([^,]+?),\s*path:\s*([^\s}]+)\s*\}/);
  if (page && current) {
    const file = page[2].trim();
    if (file.endsWith(".md")) current.pages.push({ title: page[1].trim(), file });
  }
}
if (groups.every((group) => group.pages.length === 0)) throw new Error("openapi-nav.yml has no Markdown pages");
const target = path.join(docs, "openapi", "llms-full.txt");
const indexTarget = path.join(docs, "openapi", "llms.txt");

function stripFrontMatter(src) {
  const match = src.match(/^---\n[\s\S]*?\n---\n/);
  return match ? src.slice(match[0].length) : src;
}

function pageUrl(file) {
  const relative = file.replace(/^openapi\//, "").replace(/\.md$/, ".html");
  return relative === "index.html" ? `${site}/` : `${site}/${relative}`;
}

let full = `# WhoBot（呼波特）OpenAPI 文档（全文）\n\n> 本文件由 docs/scripts/build-openapi-llms.mjs 生成，只包含企业 HTTP OpenAPI 内容。\n> 文档分组与官网目录共用同一份导航。\n> 索引：${site}/llms.txt\n\n`;
for (const group of groups) {
  if (group.pages.length === 0) continue;
  full += `\n## ${group.title}\n`;
  for (const { title, file } of group.pages) {
    const body = stripFrontMatter(await readFile(path.join(docs, file), "utf8"));
    full += `\n---\n\n<!-- 分组：${group.title}；来源：${pageUrl(file)} -->\n\n### ${title}\n\n${body.trim()}\n`;
  }
}

let index = `# WhoBot（呼波特）OpenAPI\n\n> 下面的接口分组与官网 OpenAPI 页面目录保持一致。\n\n`;
for (const group of groups) {
  if (group.pages.length === 0) continue;
  index += `## ${group.title}\n\n`;
  for (const { title, file } of group.pages) {
    index += `- [${title}](${pageUrl(file)})\n`;
  }
  index += "\n";
}
index += `## Agent 可读\n\n- [Auth API JSON](${site}/generated/auth.openapi.json)\n- [Auth API YAML](${site}/generated/auth.openapi.yaml)\n- [Capability API JSON](${site}/generated/capability.openapi.json)\n- [Capability API YAML](${site}/generated/capability.openapi.yaml)\n\n> 机器可读文件与官网 OpenAPI 页面使用同一份公开契约。\n`;

if (process.argv.includes("--check")) {
  const currentFull = await readFile(target, "utf8").catch(() => "");
  const currentIndex = await readFile(indexTarget, "utf8").catch(() => "");
  if (currentFull !== full || currentIndex !== index) {
    console.error("OpenAPI llms artifacts are stale; run node docs/scripts/build-openapi-llms.mjs");
    process.exit(1);
  }
  console.log("OpenAPI llms artifacts are current");
} else {
  await writeFile(target, full);
  await writeFile(indexTarget, index);
  console.log(`wrote ${path.relative(path.resolve(docs, ".."), target)}`);
}
