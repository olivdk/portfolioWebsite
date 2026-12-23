import { mkdir, mkdtemp, readFile, readdir, realpath, rename, rm, stat, writeFile } from 'node:fs/promises';
import { extname, isAbsolute, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const project = fileURLToPath(new URL('../', import.meta.url));
const manifest = JSON.parse(await readFile(join(project, 'photos.json'), 'utf8'));
const publicDir = join(project, 'public');
const output = join(publicDir, 'portfolio-photos');
const extensions = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.gif']);
const variants = [
  { suffix: '', size: 1600, quality: 86 },
  { suffix: '-full', size: 3200, quality: 90 },
];
const descriptions = new Map(Object.values(manifest).map((photo) => [photo.file, photo.alt]));
const photos = [];
let content;
try {
  content = await realpath(join(project, '..', 'Content'));
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
  // Hosted builds use the committed catalog and optimized photos; originals stay local.
  const catalog = JSON.parse(await readFile(join(project, 'photo-catalog.json'), 'utf8'));
  for (const photo of catalog) {
    for (const src of [photo.src, photo.fullSrc]) {
      if (typeof src !== 'string' || !/^\/portfolio-photos\/\d+(?:-full)?\.webp$/.test(src)) {
        throw new Error('The photo catalog contains an invalid asset path.');
      }
      if (!(await stat(join(publicDir, src.slice(1)))).isFile()) {
        throw new Error(`Missing optimized photo: ${src}`);
      }
    }
  }
  console.log(`Using ${catalog.length} committed photos (local Content/ folder not present).`);
  process.exit(0);
}

async function collectPhotos(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  entries.sort((left, right) => left.name.localeCompare(right.name));
  for (const entry of entries) {
    if (entry.name.startsWith('.')) continue;
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      await collectPhotos(path);
      continue;
    }
    if (!extensions.has(extname(entry.name).toLowerCase())) continue;
    const source = await realpath(path);
    const fromContent = relative(content, source);
    if (isAbsolute(fromContent) || fromContent === '..' || fromContent.startsWith('../') || !(await stat(source)).isFile()) {
      throw new Error(`Photo "${entry.name}" must reference a file inside Content.`);
    }
    const file = relative(content, path);
    const alt = descriptions.get(file) ?? entry.name
      .slice(0, -extname(entry.name).length)
      .replace(/([a-z])([A-Z])/g, '$1 $2')
      .replace(/[_-]+/g, ' ');
    photos.push({ index: photos.length, source, alt });
  }
}

await collectPhotos(content);
await mkdir(publicDir, { recursive: true });
const staging = await mkdtemp(join(project, '.photo-sync-'));
const catalog = [];
try {
  for (const { index, source, alt } of photos) {
    let dimensions;
    for (const { suffix, size, quality } of variants) {
      const info = await sharp(source, { animated: true })
        .autoOrient()
        .resize(size, size, { fit: 'inside', withoutEnlargement: true })
        .webp({ quality })
        .toFile(join(staging, `${index}${suffix}.webp`));
      if (!suffix) dimensions = { width: info.width, height: info.pageHeight ?? info.height };
    }
    catalog.push({ src: `/portfolio-photos/${index}.webp`, fullSrc: `/portfolio-photos/${index}-full.webp`, alt, ...dimensions });
  }
  await rm(output, { recursive: true, force: true });
  await rename(staging, output);
  await writeFile(join(project, 'photo-catalog.json'), `${JSON.stringify(catalog, null, 2)}\n`);
  console.log(`Synced ${catalog.length} photos from Content/.`);
} finally {
  await rm(staging, { recursive: true, force: true });
}
