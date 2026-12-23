#!/usr/bin/env node
// Import the reviewed artifact produced by whobot-agent-server's
// `make public-apidoc`. The source repository remains the contract authority;
// this repo stores the reviewed website snapshot.
import { cp, mkdir, mkdtemp, readdir, readFile, rename, rm, stat, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const source = process.argv[2];
if (!source) {
  console.error("usage: node docs/scripts/import-openapi.mjs <build/public-openapi>");
  process.exit(2);
}
const docs = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const openapiRoot = path.join(docs, "openapi");
const manifestPath = path.join(source, "manifest.json");
const manifest = JSON.parse(await readFile(manifestPath, "utf8"));

function requirePositive(value, name) {
  if (!Number.isInteger(value) || value <= 0) throw new Error(`invalid public OpenAPI manifest: ${name} must be a positive integer`);
}
requirePositive(manifest.operations?.auth, "operations.auth");
requirePositive(manifest.operations?.capability, "operations.capability");
if (!Array.isArray(manifest.sitePages) || manifest.sitePages.length === 0) throw new Error("invalid public OpenAPI manifest: sitePages is required");
for (const file of manifest.artifacts ?? []) {
  if (!file.startsWith("capability.openapi.") && !file.startsWith("auth.openapi.") && file !== "manifest.json") throw new Error(`unexpected artifact: ${file}`);
}
for (const required of ["auth.openapi.json", "auth.openapi.yaml", "capability.openapi.json", "capability.openapi.yaml", "capability.openapi.md"]) {
  if (!(manifest.artifacts ?? []).includes(required)) throw new Error(`missing manifest artifact: ${required}`);
}
const counts = {};
for (const sourceName of ["auth", "capability"]) {
  const parsed = JSON.parse(await readFile(path.join(source, `${sourceName}.openapi.json`), "utf8"));
  let count = 0;
  for (const methods of Object.values(parsed.paths ?? {})) {
    for (const method of Object.keys(methods)) if (["get", "post", "put", "patch", "delete", "options"].includes(method)) count++;
  }
  counts[sourceName] = count;
  if (count !== manifest.operations[sourceName]) throw new Error(`manifest operation count mismatch for ${sourceName}: manifest=${manifest.operations[sourceName]} contract=${count}`);
}

const siteSource = path.join(source, "site");
await stat(path.join(siteSource, "index.md"));
for (const page of manifest.sitePages) {
  if (!page.path?.startsWith("openapi/")) throw new Error(`invalid site page path: ${page.path}`);
  await stat(path.join(siteSource, page.path.slice("openapi/".length)));
}

function publicSectionTitle(title) {
  return String(title)
    .replace("创建数字员工：草稿与材料", "创建数字员工：草稿材料")
    .replace("创建数字员工：提交与雇佣", "创建数字员工：提交雇佣");
}

function publicSlug(value) {
  let out = "";
  for (let i = 0; i < value.length; i++) {
    const c = value[i];
    if (/[A-Z]/.test(c)) {
      if (i > 0 && !out.endsWith("-")) out += "-";
      out += c.toLowerCase();
    } else if (/[a-z0-9]/.test(c)) out += c;
    else if (out && !out.endsWith("-")) out += "-";
  }
  return out.replace(/-+/g, "-").replace(/^-|-$/g, "");
}

function publicPath(apiPath) {
  if (!apiPath) return apiPath;
  return apiPath.startsWith("/api/") ? apiPath : `/api/v1${apiPath}`;
}

function formatJson(text) {
  const trimmed = String(text ?? "").trim();
  if (!trimmed || (trimmed[0] !== "{" && trimmed[0] !== "[")) return text;
  try { return JSON.stringify(JSON.parse(trimmed), null, 2); } catch {}
  const cleaned = trimmed.replace(/,(\s*[}\]])/g, "$1");
  try { return JSON.stringify(JSON.parse(cleaned), null, 2); } catch { return text; }
}

function parseMetaBlock(body) {
  const match = body.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!match) return { meta: {}, content: body };
  const meta = {};
  const lines = match[1].split("\n");
  for (let i = 0; i < lines.length; i++) {
    const row = lines[i].match(/^([A-Za-z_]+):\s*(.*)$/);
    if (!row) continue;
    const [, key, value] = row;
    if (value === "|") {
      const block = [];
      for (++i; i < lines.length && (lines[i].startsWith("  ") || lines[i] === ""); i++) block.push(lines[i].replace(/^  /, ""));
      meta[key] = block.join("\n").trim();
      i--;
    } else meta[key] = value;
  }
  return { meta, content: body.slice(match[0].length) };
}

function replaceMeta(body, meta) {
  const order = ["layout", "title", "api_method", "api_path", "api_summary", "api_request", "api_response"];
  const lines = ["---"];
  for (const key of order) {
    if (meta[key] === undefined) continue;
    if (key === "api_request" || key === "api_response") {
      lines.push(`${key}: |`);
      for (const line of String(meta[key]).split("\n")) lines.push(`  ${line}`);
    } else lines.push(`${key}: ${meta[key]}`);
  }
  lines.push("---");
  return lines.join("\n") + "\n\n";
}

const pagesByModule = new Map();
for (const page of manifest.sitePages) {
  const parts = page.path.split("/");
  if (parts.length < 3) continue;
  const module = parts[1];
  if (!pagesByModule.has(module)) pagesByModule.set(module, []);
  if (parts.at(-1) !== "index.md") pagesByModule.get(module).push(page);
}

function relatedLinks(module, pages) {
  const links = [];
  for (const page of pages) {
    if (!page.operationId || !page.title) continue;
    const slug = publicSlug(page.operationId);
    links.push(`<a href="${module}/${slug}.html">${page.title}</a>`);
  }
  return links;
}

// Build the target tree in memory after normalizing each page.
const tempRoot = await mkdtemp(path.join(os.tmpdir(), "whobot-openapi-import-"));
try {
  const staged = path.join(tempRoot, "openapi");
  await mkdir(staged, { recursive: true });
  await cp(siteSource, staged, { recursive: true });
  const generated = path.join(staged, "generated");
  await mkdir(generated, { recursive: true });
  for (const file of manifest.artifacts ?? []) await cp(path.join(source, file), path.join(generated, file));
  const markdown = path.join(generated, "capability.openapi.md");
  const capBody = await readFile(markdown, "utf8");
  if (!capBody.startsWith("---\n")) await writeFile(markdown, `---\nlayout: openapi\ntitle: Capability API 参考\n---\n\n${capBody}`);

  const rewrittenPages = [];
  for (const page of manifest.sitePages) {
    if (!page.operationId) continue;
    const module = page.path.split("/")[1];
    const rel = page.path.split("/").slice(2).join("/");
    const oldFile = path.join(staged, page.path.slice("openapi/".length));
    const body = await readFile(oldFile, "utf8");
    const { meta, content } = parseMetaBlock(body);
    const newSlug = publicSlug(page.operationId);
    meta.api_path = publicPath(meta.api_path);
    if (meta.api_response) meta.api_response = formatJson(meta.api_response);
    let nextContent = content;
    // Turn related interface names into links within the "关联接口" block.
    const related = new Map();
    for (const [candidateModule, candidates] of pagesByModule) {
      for (const candidate of candidates) {
        if (!candidate.operationId) continue;
        const slug = publicSlug(candidate.operationId);
        const href = candidateModule === module ? `${slug}.html` : `../${candidateModule}/${slug}.html`;
        related.set(candidate.title, href);
      }
    }
    const lines = nextContent.split("\n");
    let inRelated = false;
    let relatedEnd = -1;
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (line.trim() === "### 关联接口") { inRelated = true; continue; }
      if (inRelated && line.trim().startsWith("### ")) inRelated = false;
      if (!inRelated) continue;
      for (const [title, href] of related) {
        if (!href) continue;
        lines[i] = lines[i].replaceAll(`<span class="data-value">${title}</span>`, `<span class="data-value"><a href="${href}">${title}</a></span>`);
      }
    }
    nextContent = lines.join("\n");
    const isJSON = /^[\[{]/.test(String(meta.api_response ?? "").trim());
    const exampleBlock = [
      meta.api_request ? `### 请求示例\n\n\`\`\`bash\n${meta.api_request}\n\`\`\`` : "",
      meta.api_response ? `### 响应示例\n\n\`\`\`${isJSON ? "json" : "text"}\n${meta.api_response}\n\`\`\`` : "",
    ].filter(Boolean).join("\n\n");
    if (exampleBlock && !nextContent.includes("### 请求示例")) {
      const marker = nextContent.indexOf("### 请求参数");
      nextContent = marker >= 0 ? nextContent.slice(0, marker) + exampleBlock + "\n\n" + nextContent.slice(marker) : nextContent + "\n\n" + exampleBlock;
    }
    const nextBody = replaceMeta(body, meta) + nextContent;
    const newRelPath = `${module}/${newSlug}.md`;
    const stagedPath = path.join(staged, newRelPath);
    await mkdir(path.dirname(stagedPath), { recursive: true });
    await writeFile(stagedPath, nextBody);
    rewrittenPages.push({ ...page, path: `openapi/${newRelPath}` });
    if (rel !== `${newSlug}.md`) await rm(oldFile, { force: true });
  }

  // Rewrite module index links and the overview module links to readable slug pages.
  const updateLinks = async (file, module) => {
    let body = await readFile(file, "utf8").catch(() => "");
    for (const page of pagesByModule.get(module) ?? []) {
      if (!page.operationId) continue;
      const oldName = path.basename(page.path).replace(/\.md$/, ".html");
      const newName = `${publicSlug(page.operationId)}.html`;
      if (oldName !== newName) body = body.replaceAll(`(${oldName})`, `(${newName})`);
    }
    await writeFile(file, body);
  };
  for (const [module, pages] of pagesByModule) await updateLinks(path.join(staged, module, "index.md"), module);

  const modules = new Map();
  for (const page of rewrittenPages) {
    if (page.path === "openapi/index.md") continue;
    const parts = page.path.split("/");
    if (parts.length < 3) continue;
    const module = parts[1];
    if (!modules.has(module)) modules.set(module, { title: publicSectionTitle(page.section), pages: [] });
    if (parts.at(-1) === "index.md") modules.get(module).title = publicSectionTitle(page.title);
    else modules.get(module).pages.push(page);
  }
  const lines = ["# Generated by docs/scripts/import-openapi.mjs", "- section: 开始", "  pages:", "    - { title: OpenAPI 概览, path: openapi/index.md }", "    - { title: 身份与调用边界, path: openapi/authentication.md }"];
  for (const [module, group] of modules) {
    lines.push(`- section: ${group.title}`, "  pages:", `    - { title: 模块概览, path: openapi/${module}/index.md }`);
    for (const page of group.pages) lines.push(`    - { title: ${page.title}, path: ${page.path} }`);
  }
  lines.push("- section: Agent 可读", "  pages:", "    - { title: 分组索引, path: openapi/llms.txt }", "    - { title: Auth API JSON, path: openapi/generated/auth.openapi.json }", "    - { title: Auth API YAML, path: openapi/generated/auth.openapi.yaml }", "    - { title: Capability API JSON, path: openapi/generated/capability.openapi.json }", "    - { title: Capability API YAML, path: openapi/generated/capability.openapi.yaml }", "    - { title: llms-full.txt, path: openapi/llms-full.txt }");
  await writeFile(path.join(tempRoot, "openapi-nav.yml"), lines.join("\n") + "\n");

  const preserved = [];
  for (const entry of await readdir(openapiRoot, { withFileTypes: true }).catch(() => [])) {
    if (entry.isFile() && entry.name === "authentication.md") preserved.push({ name: entry.name, body: await readFile(path.join(openapiRoot, entry.name)) });
  }
  await rm(openapiRoot, { recursive: true, force: true });
  await rename(staged, openapiRoot);
  for (const item of preserved) await writeFile(path.join(openapiRoot, item.name), item.body);
  await rename(path.join(tempRoot, "openapi-nav.yml"), path.join(docs, "_data", "openapi-nav.yml"));
} finally {
  await rm(tempRoot, { recursive: true, force: true });
}
console.log(`imported ${manifest.operations.auth} auth and ${manifest.operations.capability} capability operations from ${manifest.sourceCommit}`);
