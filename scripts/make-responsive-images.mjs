// Generates static WebP artwork. Use --compare to render portrait trials outside public/.
import sharp from 'sharp';
import { existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs';

const widths = { desktop: [1280], mobile: [480, 780] };
const portraits = {
  hero: {
    desktop: { source: 'Hero-section.png', width: 1671, sigma: 0.94, saturation: 0.95, contrast: 0.975, warmth: 0, treatment: 'subtle' },
    mobile: { source: 'hero-section-mobile.png', width: 941, sigma: 0.99, saturation: 0.95, contrast: 0.975, warmth: 0 },
  },
  about: {
    desktop: { source: 'about-desktop.png', width: 1672, sigma: 0.88, saturation: 0.97, contrast: 0.98, warmth: 0, treatment: 'subtle' },
    mobile: { source: 'about-mobile.png', width: 941, sigma: 0.94, saturation: 0.97, contrast: 0.98, warmth: 0 },
  },
  performance: {
    desktop: { source: 'beyond-the-page-background.webp', width: 1920, sigma: 0.84, saturation: 0.96, contrast: 0.98, warmth: 1, treatment: 'subtle' },
    mobile: { source: 'beyond the page mobile.png', width: 941, sigma: 0.9, saturation: 0.96, contrast: 0.98, warmth: 1 },
  },
};

const compare = process.argv.includes('--compare');
const trials = { subtle: 0.7, moderate: 1, stronger: 1.55 };

for (const [section, crops] of Object.entries(portraits)) {
  for (const [kind, settings] of Object.entries(crops)) {
    const input = `design-assets/img/${settings.source}`;
    const treatment = settings.treatment ?? 'moderate';
    for (const width of [...widths[kind], settings.width]) {
      const size = width === settings.width ? '' : `-${width}`;
      const base = `${section}-${kind}${size}`;
      const original = `public/images/${section}/${base}.webp`;
      const budget = statSync(original).size;
      // Resize directly from the master. The long edge normalizes landscape and portrait crops.
      const { data, info } = await sharp(input).resize({ width }).raw().toBuffer({ resolveWithObject: true });
      for (const [trial, strength] of Object.entries(compare ? trials : { [treatment]: trials[treatment] })) {
        const sigma = Math.max(0.3, settings.sigma * strength * Math.max(info.width, info.height) / 1920);
        const saturation = 1 - (1 - settings.saturation) * strength;
        const contrast = 1 - (1 - settings.contrast) * strength;
        // Pivot around the cream highlights so the contrast change mainly lifts shadows.
        const offset = 230 * (1 - contrast);
        const { warmth } = settings;
        const adjusted = await sharp(data, { raw: info })
          .blur({ sigma, minAmplitude: 0.02 })
          .modulate({ saturation })
          .linear([contrast, contrast, contrast], [offset + warmth, offset, offset - warmth])
          .raw().toBuffer();

        const folder = compare ? `test-results/portrait-variants/${trial}/${section}` : `public/images/${section}`;
        mkdirSync(folder, { recursive: true });
        const out = `${folder}/${section}-${kind}-soft${size}.webp`;
        let encoded;
        for (const quality of [84, 82, 80, 78, 76]) {
          const candidate = await sharp(adjusted, { raw: info }).webp({ quality, effort: 6 }).toBuffer();
          if (candidate.length <= budget) {
            encoded = candidate;
            break;
          }
        }
        if (!encoded) throw new Error(`${base} exceeds its existing WebP budget at quality 76`);
        writeFileSync(out, encoded);
        console.log(`${out} (${encoded.length} B, previously ${budget} B)`);
      }
    }
  }
}

for (const section of compare || process.argv.includes('--portraits-only') ? [] : ['creativity', 'community']) {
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
