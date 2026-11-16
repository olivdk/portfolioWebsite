import { mkdir, mkdtemp, readFile, realpath, rename, rm, stat } from 'node:fs/promises';
import { extname, isAbsolute, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { FEATURED_CARD_COUNT } from '../portfolio-config.mjs';

const project = fileURLToPath(new URL('../', import.meta.url));
const manifest = JSON.parse(await readFile(join(project, 'photos.json'), 'utf8'));
const publicDir = join(project, 'public');
const output = join(publicDir, 'portfolio-photos');
const extensions = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.gif']);
const variants = [
  { suffix: '', size: 1600, quality: 86 },
  { suffix: '-full', size: 3200, quality: 90 },
];
const entries = Object.entries(manifest);
const photos = [];

if (entries.length) {
  const content = await realpath(join(project, '..', 'Content'));
  for (const [index, photo] of entries) {
    if (!/^(0|[1-9]\d*)$/.test(index) || !photo || typeof photo.file !== 'string' || typeof photo.alt !== 'string') {
      throw new Error(`Photo slot "${index}" must use a nonnegative integer and specify a file and alt text in photos.json.`);
    }
    if (Number(index) >= Math.max(FEATURED_CARD_COUNT, entries.length)) {
      throw new Error(`Photo slot "${index}" is out of range. Use consecutive slots starting at 0 for collections larger than ${FEATURED_CARD_COUNT} photos.`);
    }
    const parts = photo.file.split('/');
    if (parts.some((part) => !part || part === '.' || part === '..' || /[\\:]/.test(part))
        || !extensions.has(extname(photo.file).toLowerCase())) {
      throw new Error(`Use a relative path to a supported image for photo slot ${index}.`);
    }
    const source = await realpath(join(content, ...parts));
    const fromContent = relative(content, source);
    if (isAbsolute(fromContent) || fromContent === '..' || fromContent.startsWith('../') || !(await stat(source)).isFile()) {
      throw new Error(`Photo slot ${index} must reference a file inside Content.`);
    }
    photos.push({ index, source });
  }
}

await mkdir(publicDir, { recursive: true });
const staging = await mkdtemp(join(project, '.photo-sync-'));
try {
  for (const { index, source } of photos) {
    for (const { suffix, size, quality } of variants) {
      await sharp(source, { animated: true })
        .autoOrient()
        .resize(size, size, { fit: 'inside', withoutEnlargement: true })
        .webp({ quality })
        .toFile(join(staging, `${index}${suffix}.webp`));
    }
  }
  await rm(output, { recursive: true, force: true });
  await rename(staging, output);
} finally {
  await rm(staging, { recursive: true, force: true });
}
