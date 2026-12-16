# node-haxball-client plugins

Plugins for [node-haxball-client](https://github.com/wxyz-abcd/node-haxball-client), installable from the client: **Settings → Plugins → Explore**.

> **Plugins run with full access to your computer.** Every plugin and every update is reviewed before it is published, and the client checks that the file it downloads is exactly the reviewed one. Still, install only what you need.

## Publishing a plugin

1. [Fork this repository](https://github.com/jerryoldson/node-haxball-client-plugins/fork).
2. In your fork, add your plugin as **a single file** `plugins/<Name>.js`, where `<Name>` is the plugin's name (on GitHub: **Add file → Create new file**, or **Upload files**).
3. Open a pull request from your fork (GitHub offers it under **Contribute → Open pull request**) and fill in the template.

The file has the usual shape, with `version`, `author` and `description`:

```js
module.exports = function (API) {
  const { Plugin } = API;
  Object.setPrototypeOf(this, Plugin.prototype);
  Plugin.call(this, "MyPlugin", false, {
    version: "1.0",
    author: "your nick",
    description: "What the plugin does.",
  });
};
```

To update a plugin, change its file in a new pull request and raise its `version`.

An automatic check loads each plugin the way the client does and verifies:

- that the file exports a plugin named like the file;
- that it has `version`, `author` and `description`;
- that it is not over 300 KB and that no two plugins share a name.

Then someone reviews the code by hand. Plugins that use the internet, files or programs of the computer get a closer look: explain in the pull request what they need it for.

By publishing, you agree that your plugin is distributed under this repository's [MIT license](LICENSE).

## How it works

On every merge to `main`, the **Publish catalog** Action builds `index.json` with each plugin, its version, the SHA-256 hash of its file and what it uses, and publishes it with the plugins on GitHub Pages:

`https://jerryoldson.github.io/node-haxball-client-plugins/index.json`

The client downloads that index; when installing, it downloads the plugin and compares its hash before saving it.

What a plugin uses is detected from its code and shown to players before they install it:

| Use | When |
|---|---|
| `internet` | it calls `fetch`, `WebSocket`, `XMLHttpRequest` or `EventSource` |
| `files` | it loads `fs`, `path` or `os` |
| `programs` | it loads `child_process` |
| `system` | it loads other Node modules (`net`, `http`, `process`...), or uses `require` or `import()` in a way that does not tell which module |
| `modules` | it loads other packages |

It is only a hint: reading the code is what tells what a plugin does.

To run the checks locally: `npm install`, then `npm test` and `npm run check` (or `npm run build` to generate `dist/`).
