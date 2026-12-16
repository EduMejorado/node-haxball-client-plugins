import test from "node:test";
import assert from "node:assert/strict";
import { detectUses } from "../scripts/uses.mjs";

test("a literal require tells which module", () => {
  assert.deepEqual(detectUses('const cp = require("child_process");'), ["programs"]);
  assert.deepEqual(detectUses("const fs = require('node:fs/promises');"), ["files"]);
  assert.deepEqual(detectUses("const net = require(`net`);"), ["system"]);
  assert.deepEqual(detectUses('const x = require("some-package");'), ["modules"]);
  assert.deepEqual(detectUses('const net = await import("node:net");'), ["system"]);
});

test("require used any other way may reach the system", () => {
  // As bundlers write it: require passed to a function, which then loads net.
  assert.deepEqual(detectUses('function load(r) { return r("net"); }\nload(require);'), ["system"]);
  assert.deepEqual(detectUses("const r = require; r('fs');"), ["system"]);
  assert.deepEqual(detectUses('require("ch" + "ild_process");'), ["system"]);
  assert.deepEqual(detectUses('window.require("net");'), ["system"]);
  assert.deepEqual(detectUses('globalThis["req" + "uire"]; process.mainModule.require("net");'), ["system"]);
  assert.deepEqual(detectUses("const name = 'net'; import(name);"), ["system"]);
  // Literal loads next to a hidden one: both count.
  assert.deepEqual(detectUses('require("fs"); load(require);'), ["files", "system"]);
});

test("the network is internet", () => {
  assert.deepEqual(detectUses('fetch("https://example.com");'), ["internet"]);
  assert.deepEqual(detectUses('const ws = new WebSocket("wss://example.com");'), ["internet"]);
});

test("words that only look like require do not count", () => {
  assert.deepEqual(detectUses("const required = true; requireAdmin(); obj.requires = 1; const $require = 0;"), []);
  assert.deepEqual(detectUses("module.exports = function (API) {};"), []);
});
