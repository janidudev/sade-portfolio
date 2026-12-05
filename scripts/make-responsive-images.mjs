// Generates smaller WebP variants of the section artwork. Originals stay as the largest source.
import sharp from 'sharp';
import { existsSync } from 'node:fs';

const sections = ['hero', 'about', 'creativity', 'performance', 'community'];
const widths = { desktop: [1280], mobile: [480, 780] };

for (const section of sections) {
  for (const [kind, list] of Object.entries(widths)) {
    const src = `public/images/${section}/${section}-${kind}.webp`;
    if (!existsSync(src)) continue;
    const meta = await sharp(src).metadata();
    for (const w of list) {
      if (w >= meta.width) continue;
      const out = `public/images/${section}/${section}-${kind}-${w}.webp`;
      await sharp(src).resize({ width: w }).webp({ quality: 80, effort: 5 }).toFile(out);
      console.log(out);
    }
  }
}
