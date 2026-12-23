// Share images (1200x630) and app icons, drawn as SVG and rendered to PNG.
// Results are cached by content, so only changed pages are drawn again.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Resvg } from '@resvg/resvg-js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const cache = join(root, '.cache', 'og');
const mark = `data:image/png;base64,${readFileSync(join(root, 'src', 'assets', 'mark.png'), 'base64')}`;
const fonts = ['Regular', 'SemiBold'].map((w) => join(root, 'node_modules', 'geist', 'dist', 'fonts', 'geist-sans', `Geist-${w}.ttf`));

const xml = (s) => s.replace(/&(?!amp;|lt;|gt;|quot;|#)/g, '&amp;').replace(/</g, '&lt;');

function png(svg, width) {
  const file = join(cache, `${createHash('sha1').update(`${width}${svg}`).digest('hex')}.png`);
  if (existsSync(file)) return readFileSync(file);
  const data = new Resvg(svg, {
    fitTo: { mode: 'width', value: width },
    font: { fontFiles: fonts, loadSystemFonts: false, defaultFontFamily: 'Geist' },
  }).render().asPng();
  mkdirSync(cache, { recursive: true });
  writeFileSync(file, data);
  return data;
}

// The VaultScope mark in any colour: the file only provides the shape.
const logo = (x, y, width, height, fill) =>
  `<mask id="m" maskUnits="userSpaceOnUse" x="${x}" y="${y}" width="${width}" height="${height}" mask-type="alpha"><image href="${mark}" x="${x}" y="${y}" width="${width}" height="${height}"/></mask><rect x="${x}" y="${y}" width="${width}" height="${height}" fill="${fill}" mask="url(#m)"/>`;

function wrap(text, max) {
  const lines = [''];
  for (const word of text.split(' ')) {
    const last = lines.at(-1);
    if (last && `${last} ${word}`.length > max) lines.push(word);
    else lines[lines.length - 1] = last ? `${last} ${word}` : word;
  }
  if (lines.length > 3) lines.splice(2, lines.length - 2, `${lines[2]}…`);
  return lines;
}

export function shareImage({ title, category, brand, host, productLogo }) {
  const size = title.length > 44 ? 64 : 80;
  const lines = wrap(title, title.length > 44 ? 29 : 23);
  const top = 340 - ((lines.length - 1) * size * 1.14) / 2;
  const badge = productLogo
    ? `<g transform="translate(980 84)" color="#9D7BFF">${productLogo.replace('<svg ', '<svg width="132" height="132" ')}</g>`
    : '';
  return png(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#000"/>
<rect y="606" width="1200" height="24" fill="#3A01A9"/>
${logo(84, 84, 66, 46, '#9D7BFF')}
<text x="170" y="120" font-size="34" font-weight="600" fill="#fff">VaultScope <tspan font-weight="400" fill="#A1A1AA">${xml(brand)}</tspan></text>
${badge}
<text x="84" y="${top - size - 8}" font-size="30" fill="#9D7BFF">${xml(category)}</text>
${lines.map((l, i) => `<text x="84" y="${top + i * size * 1.14}" font-size="${size}" font-weight="600" fill="#fff">${xml(l)}</text>`).join('\n')}
<text x="84" y="560" font-size="28" fill="#71717A">${xml(host)}</text>
</svg>`,
    1200,
  );
}

export const appIcon = (size) =>
  png(`<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180"><rect width="180" height="180" rx="36" fill="#3A01A9"/>${logo(30, 48, 120, 84, '#fff')}</svg>`, size);
