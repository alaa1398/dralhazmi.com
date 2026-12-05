// Rebuilds the raster icons in src/assets/brand/ from the SVG logo files there.
// Run it after the logo SVGs change:
//   npm install --no-save sharp && node scripts/build-icons.mjs
// sharp is not a project dependency; nothing here runs during `astro build`.
import { readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const dir = new URL('../src/assets/brand/', import.meta.url);
const svg = (name) => readFile(new URL(name, dir));
const png = async (name, size, flatten) => {
  let img = sharp(await svg(name), { density: (72 * size) / 120 * 4 }).resize(size, size);
  if (flatten) img = img.flatten({ background: '#ffffff' });
  return img.png({ compressionLevel: 9 }).toBuffer();
};

// Favicon: the small cut on a transparent ground, 16, 32 and 48 px in one .ico (PNG entries).
const sizes = [16, 32, 48];
const images = await Promise.all(sizes.map((s) => png('c01-small.svg', s)));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((s, i) => {
  const e = 6 + 16 * i;
  header.writeUInt8(s, e); header.writeUInt8(s, e + 1); header.writeUInt8(0, e + 2); header.writeUInt8(0, e + 3);
  header.writeUInt16LE(1, e + 4); header.writeUInt16LE(32, e + 6);
  header.writeUInt32LE(images[i].length, e + 8); header.writeUInt32LE(offset, e + 12);
  offset += images[i].length;
});
await writeFile(new URL('favicon.ico', dir), Buffer.concat([header, ...images]));

// Apple touch icon: iOS paints transparent corners black, so the tile is flattened onto white.
await writeFile(new URL('apple-touch-icon.png', dir), await png('c11-appicon-white.svg', 180, true));
// Android / web manifest icons.
await writeFile(new URL('icon-192.png', dir), await png('c11-appicon-white.svg', 192));
await writeFile(new URL('icon-512.png', dir), await png('c11-appicon-white.svg', 512));
console.log('icons written to src/assets/brand/');
