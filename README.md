# Plugins de node-haxball-client

Plugins para [node-haxball-client](https://github.com/wxyz-abcd/node-haxball-client) que se instalan desde el cliente: **Configuración → Plugins → Explorar**.

> **Los plugins corren con acceso completo a tu computadora.** Cada plugin y cada actualización se revisa antes de publicarse, y el cliente comprueba que el archivo que descarga sea exactamente el revisado. Igual, instalá solo lo que necesites.

## Publicar un plugin

La forma más fácil es desde el cliente: en **Configuración → Plugins**, abrí tu plugin y tocá **Publicar**. Se abre GitHub con el archivo listo; GitHub crea tu copia del repositorio y te propone abrir el pull request.

A mano:

1. Hacé un fork de este repositorio.
2. Agregá tu plugin como **un solo archivo** `plugins/<Nombre>.js`, donde `<Nombre>` es el nombre del plugin.
3. Abrí un pull request y completá la plantilla.

El archivo tiene la forma de siempre, con `version`, `author` y `description`:

```js
module.exports = function (API) {
  const { Plugin } = API;
  Object.setPrototypeOf(this, Plugin.prototype);
  Plugin.call(this, "MiPlugin", false, {
    version: "1.0",
    author: "tu nick",
    description: "Qué hace el plugin.",
  });
};
```

Para actualizarlo, cambiá el archivo y subí la `version`.

Una verificación automática carga cada plugin como lo hace el cliente y revisa:

- que el archivo exporte un plugin y que se llame igual que el archivo;
- que tenga `version`, `author` y `description`;
- que no pese más de 300 KB y que no haya dos plugins con el mismo nombre.

Después, alguien revisa el código a mano. Los plugins que usan internet, archivos o programas de la computadora se revisan con más cuidado: explicá en el PR para qué lo necesitás.

Al publicar aceptás que tu plugin se distribuya bajo la [licencia MIT](LICENSE) de este repositorio.

## Cómo funciona

Al mergear a `main`, la Action **Publish catalog** genera `index.json` con cada plugin, su versión, el hash SHA-256 del archivo y qué usa (internet, archivos, programas), y lo publica junto con los plugins en GitHub Pages:

`https://jerryoldson.github.io/node-haxball-client-plugins/index.json`

El cliente descarga ese índice, y al instalar baja el plugin y compara su hash antes de guardarlo.

Para probar la verificación localmente: `npm install` y `npm run check` (o `npm run build` para generar `dist/`).

---

## English

Plugins for node-haxball-client, installable from the client (**Settings → Plugins → Explore**). To publish one, use **Publish** on your plugin in the client, or open a pull request adding a single file `plugins/<Name>.js` whose plugin is named `<Name>` and has `version`, `author` and `description`. Every plugin and update is reviewed before it is published, and the client checks the SHA-256 of what it downloads against the catalog. Plugins run with full access to your computer: install only what you need.
