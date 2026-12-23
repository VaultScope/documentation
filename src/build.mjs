// Builds content/**/*.md into the static site in dist/.
import { readFileSync, writeFileSync, readdirSync, mkdirSync, rmSync, cpSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import NAV from './nav.mjs';
import { generatedPages } from './catalog.mjs';
import { parsePage, renderPage, url, slug } from './render.mjs';
import { shareImage, appIcon } from './og.mjs';
import { logo } from './brands.mjs';
import SITE from './site.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, process.env.DOCS_DEV ? '.dev' : 'dist');

const source = readdirSync(join(root, 'content'), { recursive: true })
  .map((f) => f.replace(/\\/g, '/'))
  .filter((f) => f.endsWith('.md'))
  .map((f) => f.slice(0, -3));
const generated = generatedPages();
source.push(...Object.keys(generated));
const order = NAV.flatMap((c) => c.pages);
const problems = [
  ...source.filter((n) => !order.includes(n)).map((n) => `not in nav.mjs: ${n}`),
  ...order.filter((n) => !source.includes(n)).map((n) => `in nav.mjs but no file: ${n}`),
];

const pages = order
  .filter((n) => source.includes(n))
  .map((name) => parsePage(name, generated[name] ?? readFileSync(join(root, 'content', `${name}.md`), 'utf8')));
const byName = Object.fromEntries(pages.map((p) => [p.name, p]));

for (const page of pages) {
  for (const l of page.links) {
    if (!byName[l.target] || (l.hash && !byName[l.target].anchors.has(l.hash))) {
      problems.push(`broken link: ${page.name} -> ${l.target}${l.hash ? `#${l.hash}` : ''}`);
    }
  }
  for (const r of page.related) if (!byName[r]) problems.push(`unknown related page: ${page.name} -> ${r}`);
}

rmSync(dist, { recursive: true, force: true });
cpSync(join(root, 'src', 'assets'), dist, { recursive: true });

// When each page last changed; generated pages change with the catalog snapshot.
const changed = (file) => statSync(file).mtime.toISOString().slice(0, 10);
const modified = Object.fromEntries(pages.map((p) => [p.name, changed(join(root, generated[p.name] ? 'src/catalog.json' : `content/${p.name}.md`))]));

// A share image for every page.
for (const page of pages) {
  const file = join(dist, 'og', `${page.name}.png`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, shareImage({
    title: page.title,
    category: page.name === 'index' ? '' : NAV.find((c) => c.pages.includes(page.name)).title,
    brand: SITE.brand,
    host: new URL(SITE.url).host,
    productLogo: page.icon ? logo(page.icon) : '',
  }));
}
writeFileSync(join(dist, 'icon-48.png'), appIcon(48));
writeFileSync(join(dist, 'apple-touch-icon.png'), appIcon(180));
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);

// Two pages with the same description look like duplicates to search engines.
const seen = new Map();
for (const p of pages) {
  if (seen.has(p.description)) problems.push(`same description: ${seen.get(p.description)} and ${p.name} (set "description:")`);
  seen.set(p.description, p.name);
}

for (const [i, page] of pages.entries()) {
  const file = join(dist, `${page.name}.html`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, renderPage({ page, prev: pages[i - 1], next: pages[i + 1], byName, nav: NAV, modified: modified[page.name] }));
}

// Search index: one entry per section.
const index = pages.flatMap((p) =>
  p.md.split(/^(?=## )/m).map((part) => {
    const heading = part.match(/^## (.+)$/m)?.[1];
    return {
      url: url(p.name) + (heading ? `#${slug(heading)}` : ''),
      title: heading ? `${p.title}: ${heading.replace(/`/g, '')}` : p.title,
      text: part.replace(/^(:::.*|== )/gm, ' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[#|`*>-]+/g, ' ').replace(/\s+/g, ' ').toLowerCase(),
    };
  }),
);
writeFileSync(join(dist, 'search.json'), JSON.stringify(index));
writeFileSync(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${SITE.url}${url(p.name)}</loc><lastmod>${modified[p.name]}</lastmod></url>`).join('\n')}\n</urlset>\n`,
);

console.log(`Built ${pages.length} pages, checked ${pages.reduce((n, p) => n + p.links.length, 0)} internal links.`);
if (problems.length) {
  console.error(problems.join('\n'));
  // The dev server keeps serving; a release build must be clean.
  if (!process.env.DOCS_DEV) process.exitCode = 1;
}
