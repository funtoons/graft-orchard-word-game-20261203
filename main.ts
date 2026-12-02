// Entry builder: copies game/ and screenshots/ into the output directory
// and writes dossier.json via the vendored make.fun dossier builder.
// Node stdlib only. Never deletes the output directory itself.
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const rootDir = dirname(fileURLToPath(import.meta.url));
const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output");

mkdirSync(outputDir, { recursive: true });
// Clear previous contents (but never the output directory itself).
for (const entry of readdirSync(outputDir)) {
  rmSync(join(outputDir, entry), { recursive: true, force: true });
}

for (const folder of ["game", "screenshots"]) {
  const source = join(rootDir, folder);
  if (!existsSync(source)) throw new Error(`Missing required folder: ${folder}`);
  cpSync(source, join(outputDir, folder), { recursive: true });
}

const dossierBytes = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000
});

writeFileSync(join(outputDir, "dossier.json"), dossierBytes);
console.log(`Wrote ${join(outputDir, "dossier.json")} (${dossierBytes.length} bytes)`);
