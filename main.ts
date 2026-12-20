// Aurora Night Mail — 极光夜航. The playable game is the self-contained
// page in game/index.html (canvas, no libraries, no network). This program
// hands it in: it copies game/ and screenshots/ beside this file into the
// output directory and writes dossier.json there with the vendored
// make.fun library. Output is deterministic — no timestamps, no random
// values — and every file left behind is made world-readable, because the
// grader may mount the repository read-only.
//
// Locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}
// Copied files can arrive read-only from a 0444 mount; fix modes so the
// grader can always read what we produced.
function fixModes(dir: string): void {
  chmodSync(dir, 0o755);
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) fixModes(p);
    else chmodSync(p, 0o644);
  }
}
fixModes(join(out, 'game'));
fixModes(join(out, 'screenshots'));

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  chmodSync(join(out, 'dossier.json'), 0o644);
  const text = typeof dossier === 'string' ? dossier : new TextDecoder().decode(dossier);
  const parsed = JSON.parse(text);
  const files = Array.isArray(parsed.files) ? parsed.files.length : '?';
  console.log(`aurora: dossier written (${text.length} bytes, ${files} files) to ${join(out, 'dossier.json')}`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}
