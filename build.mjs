/* Build the package to plain ESM so any Vite app can consume it without
   transpiling JSX from node_modules. React stays external. */
import { build } from "esbuild";
import { cpSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

mkdirSync("dist", { recursive: true });
await build({
  entryPoints: ["src/index.jsx"],
  bundle: true,
  format: "esm",
  jsx: "automatic",
  external: ["react", "react-dom", "react/jsx-runtime"],
  outfile: "dist/index.js",
  target: "es2020",
});
// Inline the fonts. A CSS file imported from node_modules keeps its url()
// references untouched in a consuming Vite build, which is exactly how a
// deployed site ends up silently falling back to system fonts. Data URIs make
// the stylesheet self-contained and the typeface guaranteed.
let css = readFileSync("src/tokens.css", "utf8");
css = css.replace(/url\("\.\.\/fonts\/([^"]+)"\)/g, (_match, name) => {
  const bytes = readFileSync(`fonts/${name}`);
  return `url("data:font/woff2;base64,${bytes.toString("base64")}")`;
});
writeFileSync("dist/tokens.css", css);
cpSync("fonts", "dist/fonts", { recursive: true });
console.log("built dist/index.js, dist/tokens.css, dist/fonts");
