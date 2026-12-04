// Generates web-optimised, responsive derivatives of the original photographs
// in /assets-src into /public/images/opt. Originals are left untouched.
// Run with: npm run images
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

const SRC = 'assets-src'; // original, full-resolution photographs (not deployed)
const OUT = 'public/images/opt';

// crop: [left, top, width, height] in original pixels (used for the collage images)
const JOBS = [
  { name: 'survey', src: 'projectpic5.jpeg', widths: [960, 1600, 2400] },
  { name: 'road', src: 'projectpic2.jpeg', widths: [800, 1400] },
  { name: 'grading', src: 'projectpic4.jpeg', widths: [800, 1400] },
  { name: 'columns', src: 'projectpic6.jpeg', widths: [800, 1400, 2200] },
  { name: 'masonry', src: 'projectpic1.jpeg', crop: [1080, 0, 1080, 1440], widths: [600, 1000] },
  { name: 'drawings', src: 'projectpic3.jpeg', crop: [1080, 1920, 1080, 960], widths: [600, 1000] },
  { name: 'rebar', src: 'projectpic3.jpeg', crop: [1080, 0, 1080, 960], widths: [600, 1000] },
  { name: 'team', src: 'projectpic3.jpeg', crop: [0, 960, 1080, 960], widths: [600, 1000] },
  { name: 'testpit', src: 'projectpic3.jpeg', crop: [1080, 960, 1080, 960], widths: [600, 1000] },
  { name: 'badge', src: 'projectpic3.jpeg', crop: [0, 0, 1080, 960], widths: [600, 1000] },
  { name: 'portrait', src: 'profilepic1.jpeg', widths: [600, 1000] },
  { name: 'portrait-alt', src: 'profilepic2.jpeg', widths: [600, 1000] },
  // Awards & recognition — never cropped; widths never exceed the original
  { name: 'award-she-certificate', src: 'awards/she-certificate.jpeg', widths: [640, 1080] },
  { name: 'award-she-plaques', src: 'awards/she-plaques.jpeg', widths: [800, 1600] },
  { name: 'award-prm-portrait', src: 'awards/prm-portrait.jpeg', widths: [640, 960] },
  { name: 'award-prm-stage', src: 'awards/prm-stage.jpeg', widths: [640, 1080] },
  { name: 'award-prm-certificate', src: 'awards/prm-certificate.png', widths: [298] },
  { name: 'award-ambassador', src: 'awards/ambassador.jpeg', widths: [640, 1080] },
];

await mkdir(OUT, { recursive: true });

for (const job of JOBS) {
  for (const w of job.widths) {
    let img = sharp(path.join(SRC, job.src)).rotate();
    if (job.crop) {
      const [left, top, width, height] = job.crop;
      img = img.extract({ left, top, width, height });
    }
    await img
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: 74, effort: 5 })
      .toFile(path.join(OUT, `${job.name}-${w}.webp`));
  }
  console.log('✓', job.name);
}

// Social sharing image (1200×630)
await sharp(path.join(SRC, 'projectpic5.jpeg'))
  .resize(1200, 630, { fit: 'cover', position: 'centre' })
  .modulate({ saturation: 0.35, brightness: 0.75 })
  .tint({ r: 40, g: 80, b: 130 })
  .jpeg({ quality: 80 })
  .toFile('public/og-image.jpg');
console.log('✓ og-image');
