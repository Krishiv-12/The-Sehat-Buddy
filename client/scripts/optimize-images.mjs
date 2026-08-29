import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const inputDir = path.resolve(__dirname, '../src/assets/images');
const outputDir = path.resolve(__dirname, '../src/assets/images');

const imagesToOptimize = [
  { name: 'hero-family-C16oUpmK.jpg', out: 'hero-family.webp' },
  { name: 'doctor.jpg', out: 'doctor.webp' }
];

async function optimizeImages() {
  for (const img of imagesToOptimize) {
    const inputPath = path.join(inputDir, img.name);
    const outputPath = path.join(outputDir, img.out);

    if (fs.existsSync(inputPath)) {
      console.log(`Optimizing ${img.name}...`);
      await sharp(inputPath)
        .webp({ quality: 80 })
        .toFile(outputPath);
      console.log(`Optimized! Saved to ${img.out}`);
    } else {
      console.log(`File not found: ${inputPath}`);
    }
  }
}

optimizeImages().catch(console.error);
