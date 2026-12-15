// Checks every plugin in plugins/ and builds the catalog the client downloads.
//
//   node scripts/catalog.mjs          checks the plugins (used on pull requests)
//   node scripts/catalog.mjs --build  also writes dist/: index.json and a copy of each plugin
//
// Each plugin is loaded the way node-haxball-client loads it: the file must export
// `module.exports = function (API) { ... }` creating a Plugin, with a name equal to the file name
// and metadata { version, author, description }.
import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PLUGINS = path.join(ROOT, "plugins");
const DIST = path.join(ROOT, "dist");
const MAX_BYTES = 300 * 1024;
const FILE_NAME = /^[A-Za-z0-9][A-Za-z0-9_-]{0,47}\.js$/;

// What a plugin can reach beyond the game, shown to players before they install it. Only a hint
// for players and reviewers: reading the code is what tells what a plugin does.
const NODE_MODULES = ["child_process", "fs", "fs/promises", "os", "path", "net", "http", "https", "dgram", "dns", "tls", "worker_threads", "vm", "process"];
function detectUses(code) {
  const uses = new Set();
  for (const m of code.matchAll(/require\(\s*["'`](?:node:)?([a-z_/]+)["'`]\s*\)/g)) {
    const name = m[1];
    if (name === "child_process") uses.add("programs");
    else if (name.startsWith("fs") || name === "path" || name === "os") uses.add("files");
    else if (NODE_MODULES.includes(name)) uses.add("system");
    else uses.add("modules");
  }
  if (/\b(fetch|WebSocket|XMLHttpRequest|EventSource)\s*\(/.test(code) || /new\s+WebSocket\b/.test(code)) uses.add("internet");
  return [...uses].sort();
}

// The client API version a plugin needs, when it checks app.version (e.g. `app.version >= 3`).
function detectClientApi(code) {
  let min = null;
  for (const m of code.matchAll(/app\.version\s*>=\s*(\d+)/g)) min = Math.max(min ?? 0, Number(m[1]));
  return min;
}

function loadPlugin(API, code, file) {
  const module = { exports: {} };
  const fn = new Function("module", "exports", "require", "__filename", `${code}\n//# sourceURL=plugins/${file}`);
  fn(module, module.exports, require, file);
  const Factory = module.exports?.default ?? module.exports;
  if (typeof Factory !== "function") throw new Error("the file must export a function: module.exports = function (API) { ... }");
  const instance = new Factory(API);
  if (!(instance instanceof API.Plugin)) throw new Error("it must create a Plugin (Object.setPrototypeOf(this, Plugin.prototype); Plugin.call(this, ...))");
  try { instance.finalize?.(); } catch { /* finalizers usually expect a room */ }
  return { name: instance.name, metadata: instance.metadata ?? {}, client: typeof Factory.client === "function" };
}

const text = (v) => (typeof v === "string" ? v.trim() : v == null ? "" : String(v).trim());

// node-haxball throws the metadata away; keep it, as the client does (src/features/plugins/addons.js).
function keepMetadata(API) {
  API.Plugin.prototype.defineMetadata = function (metadata) {
    Object.defineProperty(this, "metadata", { value: metadata ?? {}, configurable: true, writable: true });
  };
}

function main() {
  const build = process.argv.includes("--build");
  const API = require("node-haxball")();
  keepMetadata(API);
  const errors = [];
  const entries = [];
  const names = new Map();
  const files = fs.existsSync(PLUGINS) ? fs.readdirSync(PLUGINS).sort((a, b) => a.localeCompare(b)) : [];

  for (const file of files) {
    const fail = (msg) => errors.push(`plugins/${file}: ${msg}`);
    const full = path.join(PLUGINS, file);
    if (fs.statSync(full).isDirectory()) { fail("folders are not allowed: put the plugin in a single .js file"); continue; }
    if (!FILE_NAME.test(file)) { fail("the file name must be letters, digits, - or _, ending in .js (e.g. MyPlugin.js)"); continue; }
    const bytes = fs.readFileSync(full);
    if (bytes.length > MAX_BYTES) { fail(`it is ${Math.ceil(bytes.length / 1024)} KB; the maximum is ${MAX_BYTES / 1024} KB`); continue; }
    const code = bytes.toString("utf8");
    let info;
    try {
      info = loadPlugin(API, code, file);
    } catch (e) {
      fail(`could not be loaded: ${e?.message ?? e}`);
      continue;
    }
    const { name, metadata, client } = info;
    if (`${name}.js` !== file) fail(`the plugin is named "${name}": rename the file to ${name}.js`);
    if (names.has(name)) fail(`another plugin is already named "${name}" (${names.get(name)})`);
    names.set(name, file);
    for (const key of ["version", "author", "description"]) {
      if (!text(metadata[key])) fail(`metadata.${key} is missing: Plugin.call(this, "${name}", false, { version, author, description })`);
    }
    entries.push({
      name,
      file,
      path: `plugins/${file}`,
      version: text(metadata.version),
      author: text(metadata.author),
      description: text(metadata.description),
      client,
      minClientApi: detectClientApi(code),
      uses: detectUses(code),
      size: bytes.length,
      sha256: createHash("sha256").update(bytes).digest("hex"),
    });
  }

  if (errors.length) {
    for (const e of errors) console.log(`::error::${e}`);
    console.error(`\n${errors.length} problem(s) found.`);
    process.exit(1);
  }
  console.log(`${entries.length} plugin(s) OK: ${entries.map((e) => `${e.name} v${e.version}`).join(", ")}`);

  if (build) {
    fs.rmSync(DIST, { recursive: true, force: true });
    fs.mkdirSync(path.join(DIST, "plugins"), { recursive: true });
    for (const e of entries) fs.copyFileSync(path.join(PLUGINS, e.file), path.join(DIST, e.path));
    const index = { format: 1, generatedAt: new Date().toISOString(), commit: process.env.GITHUB_SHA ?? null, plugins: entries };
    fs.writeFileSync(path.join(DIST, "index.json"), JSON.stringify(index, null, 2));
    fs.writeFileSync(path.join(DIST, ".nojekyll"), "");
    console.log(`Wrote dist/index.json`);
  }
  process.exit(0); // plugins may have started timers while being checked
}

main();
