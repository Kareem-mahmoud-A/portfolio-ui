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
const css = readFileSync("src/tokens.css", "utf8");
writeFileSync("dist/tokens.css", css);
cpSync("fonts", "dist/fonts", { recursive: true });
console.log("built dist/index.js, dist/tokens.css, dist/fonts");
