// LANTERNDUSK v48 — the entrypoint the scorer runs. It ships the game
// and the four screenshots exactly as committed, then asks the kit's
// dossier builder to validate and describe them. Nothing is generated
// here at grade time, so a read-only grader sees the same entry the
// screenshots show.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
if (!existsSync(join(here, 'game', 'index.html'))) {
  console.error('LANTERNDUSK v48: game/index.html is missing — nothing to hand in.');
  process.exit(1);
}
mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's caps, in the shape buildDossier expects: a text budget
// for the dossier, four shots at 256 KiB, and the game-file ceilings.
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log(`LANTERNDUSK v48: dossier written to ${join(out, 'dossier.json')}.`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`LANTERNDUSK v48: dossier refused (${err.limit ?? 'input'}): ${err.message}`);
    process.exitCode = 1;
  } else throw err;
}
