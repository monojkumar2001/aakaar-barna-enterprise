import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const pkgPath = join(process.cwd(), "node_modules", "tw-animate-css", "package.json");
if (!existsSync(pkgPath)) process.exit(0);

const pkg = JSON.parse(readFileSync(pkgPath, "utf8"));
const root = pkg.exports?.["."];
if (root && !root.default) {
  pkg.exports["."] = { ...root, default: root.style || "./dist/tw-animate.css" };
  if (pkg.exports["./prefix"] && !pkg.exports["./prefix"].default) {
    pkg.exports["./prefix"] = {
      ...pkg.exports["./prefix"],
      default: pkg.exports["./prefix"].style || "./dist/tw-animate-prefix.css",
    };
  }
  writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + "\n");
  console.log("patched tw-animate-css exports for Turbopack");
}
