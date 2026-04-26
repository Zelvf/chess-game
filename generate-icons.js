// generate-icons.js — Run with: node generate-icons.js
// Requires: npm install sharp
const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const SRC = path.join(__dirname, 'icons', 'icon-source.png');
const OUT = path.join(__dirname, 'icons');
if (!fs.existsSync(OUT)) fs.mkdirSync(OUT);

const sizes = [72, 96, 128, 144, 152, 192, 384, 512];

(async () => {
  for (const size of sizes) {
    await sharp(SRC).resize(size, size).toFile(path.join(OUT, `icon-${size}.png`));
    console.log(`✓ icon-${size}.png`);
  }
  console.log('All icons generated!');
})();
