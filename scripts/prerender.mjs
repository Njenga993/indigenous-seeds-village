// Turns each route into a finished HTML file after `vite build`,
// so visitors see the page before any JavaScript has run.
import { readFile, readdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");

const vite = await createServer({
  root,
  appType: "custom",
  logLevel: "error",
  server: { middlewareMode: true, hmr: false, ws: false },
});

try {
  const { render, head, routes } = await vite.ssrLoadModule("/src/entry-server.tsx");
  let template = await readFile(join(dist, "index.html"), "utf8");

  // The stylesheet is small, so ship it inside the page and save a round trip.
  const cssFile = (await readdir(join(dist, "assets"))).find((f) => f.endsWith(".css"));
  const css = await readFile(join(dist, "assets", cssFile), "utf8");
  template = template.replace(/<link rel="stylesheet"[^>]*>/, () => `<style>${css}</style>`);

  const page = (path) =>
    template
      .replace(/<!--head-->[\s\S]*<!--\/head-->/, () => head(path))
      .replace('<div id="root"></div>', () => `<div id="root">${render(path)}</div>`);

  for (const path of routes) {
    // /about becomes about.html, which .htaccess and vercel.json serve without the extension.
    await writeFile(join(dist, path === "/" ? "index.html" : `${path}.html`), page(path));
  }
  await writeFile(join(dist, "404.html"), page("/404"));
  console.log(`Prerendered ${routes.length + 1} pages`);
} finally {
  await vite.close();
}
