const fs = require('fs');
const path = require('path');

const srcDir = '/Users/jagannadhswamybheesetti/.gemini/antigravity/brain/3954f3d8-d204-49c2-bbac-d0343424cd99';
const destDir = path.join(__dirname, 'src', 'assets', 'images');

const filesToCopy = {
  'halwa_closeup_1777862902954.png': 'hero1.png',
  'halwa_packaging_1777862919561.png': 'hero2.png',
  'dry_fruits_halwa_1777862936846.png': 'hero3.png',
  'honey_halwa_1777862974498.png': 'hero4.png',
  'kaju_badam_halwa_1777862991139.png': 'hero5.png',
  'founder_portrait_1777863006951.png': 'founder.png',
};

if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

for (const [src, dest] of Object.entries(filesToCopy)) {
  fs.copyFileSync(path.join(srcDir, src), path.join(destDir, dest));
}

console.log('Images copied safely');
