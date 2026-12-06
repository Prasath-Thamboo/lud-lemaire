/**
 * Copie les polices variables (auto-hébergées, sans appel à Google Fonts — RGPD)
 * depuis node_modules vers assets/fonts/.
 *
 * Usage : npm run fonts
 */
import { copyFile, mkdir } from "node:fs/promises";
import path from "node:path";

const OUT_DIR = path.join("assets", "fonts");
const FONTS = [
  ["@fontsource-variable/inter", "inter-latin-wght-normal.woff2"],
  ["@fontsource-variable/fraunces", "fraunces-latin-wght-normal.woff2"],
  ["@fontsource-variable/fraunces", "fraunces-latin-wght-italic.woff2"],
];

await mkdir(OUT_DIR, { recursive: true });
for (const [pkg, file] of FONTS) {
  await copyFile(path.join("node_modules", pkg, "files", file), path.join(OUT_DIR, file));
  console.log(`✓ ${file}`);
}
