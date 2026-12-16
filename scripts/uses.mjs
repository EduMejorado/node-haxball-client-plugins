// What a plugin can reach beyond the game, shown to players before they install it. Only a hint
// for players and reviewers: reading the code is what tells what a plugin does.

const NODE_MODULES = ["child_process", "fs", "fs/promises", "os", "path", "net", "http", "https", "dgram", "dns", "tls", "worker_threads", "vm", "process"];

// require("x") or import("x"), with x a literal: the module is known.
const LITERAL_LOAD = /\b(?:require|import)\s*\(\s*(["'`])(?:node:)?([A-Za-z0-9_@./-]+)\1\s*\)/g;

function useOf(name) {
  if (name === "child_process") return "programs";
  if (name.startsWith("fs") || name === "path" || name === "os") return "files";
  if (NODE_MODULES.includes(name)) return "system";
  return "modules";
}

export function detectUses(code) {
  const uses = new Set();
  for (const m of code.matchAll(LITERAL_LOAD)) uses.add(useOf(m[2]));

  // Any other use of require or import(): passed to a function, stored in a variable, called with
  // a computed name... (bundlers do this, e.g. `load(require)` and then `r("net")`). The module it
  // loads cannot be told, so it may reach the system.
  const rest = code.replace(LITERAL_LOAD, "");
  if (/(?<![\w$])require(?![\w$])/.test(rest) || /\bimport\s*\(/.test(rest) || /\b(?:module\.require|process\.mainModule|process\.binding|createRequire)\b/.test(rest)) {
    uses.add("system");
  }

  if (/\b(fetch|WebSocket|XMLHttpRequest|EventSource)\s*\(/.test(code) || /new\s+WebSocket\b/.test(code)) uses.add("internet");
  return [...uses].sort();
}
