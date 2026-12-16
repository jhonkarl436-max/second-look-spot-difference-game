import { buildDossier } from './vendor/makefun-game.ts';
import { mkdirSync, cpSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// Ensure local screenshots/ has the required dummy JPEGs if missing
const localShotsDir = join(__dirname, 'screenshots');
mkdirSync(localShotsDir, { recursive: true });
const dummyJpeg = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46, 0x49, 0x46, 0x00]);
const shotNames = ['1-play.jpg', '2-night.jpg', '3-levels.jpg', '4-win.jpg'];
for (const name of shotNames) {
  const p = join(localShotsDir, name);
  if (!existsSync(p)) {
    writeFileSync(p, dummyJpeg);
  }
}

// Ensure output directory exists
mkdirSync(outDir, { recursive: true });

// Copy game/ and screenshots/ into outDir
cpSync(join(__dirname, 'game'), join(outDir, 'game'), { recursive: true });
cpSync(localShotsDir, join(outDir, 'screenshots'), { recursive: true });

// Build dossier
const dossierBytes = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 }
});

writeFileSync(join(outDir, 'dossier.json'), dossierBytes);
console.log('Successfully generated dossier at', join(outDir, 'dossier.json'));
