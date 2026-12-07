import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const RAW_DIR = path.resolve('src/assets/raw-images');
const OUT_DIR = path.resolve('public/images');

const IMAGE_CONFIGS = {
  'hero-desktop': { widths: [1260, 2520], heightRatio: null },
  'hero-mobile': { widths: [480, 960], heightRatio: null },
  'product-phone-1': { widths: [400, 800], heightRatio: null },
  'product-ear-2': { widths: [400, 800], heightRatio: null },
  'product-ear-stick': { widths: [400, 800], heightRatio: null },
  'category-all-1': { widths: [480, 960], heightRatio: null },
  'category-all-2': { widths: [400, 800], heightRatio: null },
  'category-audio-1': { widths: [400, 800], heightRatio: null },
  'category-audio-2': { widths: [480, 960], heightRatio: null },
  'category-accessories-1': { widths: [480, 960], heightRatio: null },
  'category-accessories-2': { widths: [400, 800], heightRatio: null },
  'banner-texture': { widths: [744, 1440, 2520], heightRatio: null },
};

async function ensureDir(dir) {
  await fs.mkdir(dir, { recursive: true });
}

async function processImages() {
  await ensureDir(RAW_DIR);
  await ensureDir(OUT_DIR);

  const files = await fs.readdir(RAW_DIR);
  const validExt = new Set(['.png', '.jpg', '.jpeg', '.webp']);
  let processed = 0;

  for (const file of files) {
    const ext = path.extname(file).toLowerCase();
    if (!validExt.has(ext)) continue;

    const baseName = path.basename(file, ext);
    const inputPath = path.join(RAW_DIR, file);
    const config = IMAGE_CONFIGS[baseName] || { widths: [480, 960] };

    for (const width of config.widths) {
      const pipeline = sharp(inputPath).resize({ width, withoutEnlargement: true });

      await pipeline
        .clone()
        .avif({ quality: 75 })
        .toFile(path.join(OUT_DIR, `${baseName}-${width}.avif`));
      await pipeline
        .clone()
        .webp({ quality: 82 })
        .toFile(path.join(OUT_DIR, `${baseName}-${width}.webp`));
      await pipeline
        .clone()
        .jpeg({ quality: 85, mozjpeg: true })
        .toFile(path.join(OUT_DIR, `${baseName}-${width}.jpg`));
    }

    processed += 1;
    console.log(`Processed: ${file} -> ${config.widths.join(', ')}w (AVIF, WebP, JPG)`);
  }

  if (processed === 0) {
    console.log(
      `No images found in ${RAW_DIR}. Place your Figma exports there and run npm run images.`
    );
  }
}

processImages().catch((err) => {
  console.error(err);
  process.exit(1);
});
