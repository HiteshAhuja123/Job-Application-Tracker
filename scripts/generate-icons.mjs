/**
 * Generates PWA icons at 192×192 and 512×512 using the @resvg/resvg-js package.
 * Run once: node scripts/generate-icons.mjs
 * (Requires: npm install --save-dev @resvg/resvg-js)
 *
 * Or simply replace public/icons/icon-192.png and icon-512.png with your own artwork.
 */

import { writeFileSync, mkdirSync } from 'fs';

// Minimal SVG icon — briefcase on navy background
function makeSVG(size) {
  const pad = size * 0.15;
  const inner = size - pad * 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" rx="${size * 0.2}" fill="#1A4D8F"/>
  <g transform="translate(${pad}, ${pad})">
    <rect x="${inner*0.1}" y="${inner*0.3}" width="${inner*0.8}" height="${inner*0.55}" rx="${inner*0.07}" fill="none" stroke="white" stroke-width="${inner*0.07}"/>
    <path d="M${inner*0.35} ${inner*0.3} v-${inner*0.1} a${inner*0.04} ${inner*0.04} 0 0 1 ${inner*0.04}-${inner*0.04} h${inner*0.22} a${inner*0.04} ${inner*0.04} 0 0 1 ${inner*0.04} ${inner*0.04} v${inner*0.1}" fill="none" stroke="white" stroke-width="${inner*0.07}" stroke-linejoin="round"/>
    <line x1="${inner*0.1}" y1="${inner*0.575}" x2="${inner*0.9}" y2="${inner*0.575}" stroke="white" stroke-width="${inner*0.05}"/>
  </g>
</svg>`;
}

mkdirSync('./public/icons', { recursive: true });

// Write SVG versions as fallback placeholders (replace with real PNGs for production)
writeFileSync('./public/icons/icon-192.svg', makeSVG(192));
writeFileSync('./public/icons/icon-512.svg', makeSVG(512));

console.log('SVG icons written to public/icons/. Replace with PNG files for production.');
