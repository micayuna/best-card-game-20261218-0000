// BRINEBOUND build entry: copies the static game and its screenshots into
// the output directory and writes dossier.json via the kit vendor helper.
// Node 22+ standard library only; no network, no dependencies.
import { cpSync, mkdirSync, writeFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const rootDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || join(rootDir, 'output');

function copyTree(name: string): void {
  const from = join(rootDir, name);
  if (!existsSync(from)) throw new Error(`missing ${name}/ next to main.ts`);
  cpSync(from, join(outputDir, name), { recursive: true });
}

// Fail loudly before copying if the dossier screenshots are missing or
// oversized, instead of shipping a dossier the gate would reject.
function verifyScreenshots(): void {
  const dir = join(rootDir, 'screenshots');
  const shots = readdirSync(dir).filter((name) => /\.(jpe?g|png)$/i.test(name)).sort();
  if (shots.length < 3 || shots.length > 4) {
    throw new Error(`expected 3-4 screenshots, found ${shots.length}`);
  }
  for (const name of shots) {
    const bytes = statSync(join(dir, name)).size;
    if (bytes > 256 * 1024) throw new Error(`screenshots/${name} is ${bytes} bytes, over the 256 KiB cap`);
    console.log(`screenshot ${name}: ${Math.round(bytes / 1024)} KiB`);
  }
}

function main(): void {
  verifyScreenshots();
  mkdirSync(outputDir, { recursive: true });
  copyTree('game');
  copyTree('screenshots');
  const dossier = buildDossier(rootDir, {
    text_max_bytes: 4 * 1024 * 1024,
    screenshots: { max: 4, max_bytes: 256 * 1024 },
  });
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
  console.log(`BRINEBOUND: game + screenshots copied, dossier.json ${dossier.byteLength} bytes -> ${outputDir}`);
}

main();
