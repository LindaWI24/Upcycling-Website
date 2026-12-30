import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const imagesDir = path.join(__dirname, 'public', 'images');

async function compressImages() {
  try {
    const files = fs.readdirSync(imagesDir);
    let compressed = 0;
    let totalSavings = 0;

    for (const file of files) {
      const filePath = path.join(imagesDir, file);
      const ext = path.extname(file).toLowerCase();

      // Skip non-image files
      if (!['.jpg', '.jpeg', '.png', '.gif'].includes(ext)) continue;

      const stats = fs.statSync(filePath);
      const originalSize = stats.size;

      try {
        if (ext === '.png') {
          await sharp(filePath)
            .withMetadata()
            .png({ quality: 80, progressive: true })
            .toFile(filePath + '.tmp');
        } else if (['.jpg', '.jpeg'].includes(ext)) {
          await sharp(filePath)
            .rotate()
            .withMetadata()
            .jpeg({ quality: 75, progressive: true })
            .toFile(filePath + '.tmp');
        } else {
          continue;
        }

        // Check if compressed file is smaller
        const compressedStats = fs.statSync(filePath + '.tmp');
        const compressedSize = compressedStats.size;

        if (compressedSize < originalSize) {
          fs.renameSync(filePath + '.tmp', filePath);
          const saved = originalSize - compressedSize;
          totalSavings += saved;
          compressed++;
          const reduction = ((saved / originalSize) * 100).toFixed(1);
          console.log(
            `✓ ${file}: ${(originalSize / 1024).toFixed(1)}KB → ${(compressedSize / 1024).toFixed(1)}KB (-${reduction}%)`
          );
        } else {
          fs.unlinkSync(filePath + '.tmp');
        }
      } catch (err) {
        console.error(`✗ Error compressing ${file}:`, err.message);
        if (fs.existsSync(filePath + '.tmp')) {
          fs.unlinkSync(filePath + '.tmp');
        }
      }
    }

    console.log('\n📊 Komprimierung abgeschlossen:');
    console.log(`   Bilder bearbeitet: ${compressed}`);
    console.log(`   Gesamt gespart: ${(totalSavings / 1024 / 1024).toFixed(2)}MB`);
  } catch (err) {
    console.error('Fehler beim Komprimieren:', err);
    process.exit(1);
  }
}

compressImages();
