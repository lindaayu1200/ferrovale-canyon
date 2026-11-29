// Package the FERROVALE entry in the grader-selected output directory; keep the dossier deterministic.
import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError } from "./vendor/makefun-game.ts";

const root = fileURLToPath(new URL(".", import.meta.url));
const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(destination, { recursive: true });
cpSync(join(root, "game"), join(destination, "game"), { recursive: true });
cpSync(join(root, "screenshots"), join(destination, "screenshots"), { recursive: true });

try {
  const dossier = buildDossier(destination, caps);
  writeFileSync(join(destination, "dossier.json"), dossier);
  console.log(`Handed in game and screenshots to ${destination}.`);
} catch (error) {
  if (error instanceof DossierError) {
    console.error(error.message);
    process.exitCode = 1;
  } else {
    throw error;
  }
}
