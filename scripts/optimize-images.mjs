// Generates web-ready gallery images from the originals in assets-src/gallery.
//
//   yarn images
//
// For every source photo it writes two WebP sizes to public/gallery/
// (a grid thumbnail and a lightbox size) and records each photo's dimensions
// in src/data/gallery.manifest.json so the gallery can reserve space before
// images load (no layout shift).
//
// To add a photo: drop the original into assets-src/gallery/, run `yarn images`,
// then add an entry for it in src/data/gallery.js.

import { mkdir, readdir, writeFile } from 'node:fs/promises';
import { basename, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = fileURLToPath(new URL('..', import.meta.url));
const srcDir = join(root, 'assets-src', 'gallery');
const outDir = join(root, 'public', 'gallery');
const manifestPath = join(root, 'src', 'data', 'gallery.manifest.json');

const SIZES = { thumb: 800, full: 1800 };
const EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp']);

await mkdir(outDir, { recursive: true });

const files = (await readdir(srcDir))
  .filter((file) => EXTENSIONS.has(extname(file).toLowerCase()))
  .sort();

const manifest = {};

for (const file of files) {
  const name = basename(file, extname(file)).toLowerCase();
  const input = join(srcDir, file);

  // EXIF orientations 5-8 are rotated a quarter turn, so swap the stored
  // dimensions to match what people actually see (.rotate() below bakes it in).
  const meta = await sharp(input).metadata();
  const quarterTurn = (meta.orientation ?? 1) >= 5;
  const width = quarterTurn ? meta.height : meta.width;
  const height = quarterTurn ? meta.width : meta.height;

  for (const [label, longEdge] of Object.entries(SIZES)) {
    await sharp(input)
      .rotate()
      .resize({ width: longEdge, height: longEdge, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: label === 'thumb' ? 72 : 80 })
      .toFile(join(outDir, `${name}-${label}.webp`));
  }

  manifest[name] = { width, height };
  console.log(`✓ ${name}  ${width}×${height}`);
}

await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`\n${files.length} photos → public/gallery, manifest → src/data/gallery.manifest.json`);
