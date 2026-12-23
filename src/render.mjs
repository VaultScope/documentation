// Markdown parsing and the HTML page template.
import { posix } from 'node:path';
import { Marked } from 'marked';
import { logo, mark, TAB_LOGOS } from './brands.mjs';
import SITE from './site.mjs';

export const url = (name) => (name === 'index' ? '/' : `/${name}`);
export const slug = (s) => s.toLowerCase().replace(/<[^>]+>|`/g, '').replace(/[^a-z0-9 -]/g, '').trim().replace(/ +/g, '-');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const icon = (cls, d) => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const chevron = '<svg class="chevron" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';

/** Splits the optional front matter ("related: a, b", "ref: Label | url") from the Markdown. */
function frontMatter(raw) {
  const match = raw.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n+/);
  const meta = { related: [], refs: [], accordion: false, icon: '', brands: {}, description: '' };
  if (!match) return { meta, md: raw.replace(/\r\n/g, '\n') };
  for (const line of match[1].split('\n')) {
    const [key, value] = [line.slice(0, line.indexOf(':')), line.slice(line.indexOf(':') + 1).trim()];
    if (key === 'related') meta.related = value.split(',').map((s) => s.trim()).filter(Boolean);
    if (key === 'ref') meta.refs.push(value.split('|').map((s) => s.trim()));
    if (key === 'accordion') meta.accordion = true;
    if (key === 'icon') meta.icon = value;
    if (key === 'description') meta.description = value;
    // "brand: Heading text = logo" puts a logo on that heading.
    if (key === 'brand') meta.brands[value.split('=')[0].trim()] = value.split('=')[1].trim();
  }
  return { meta, md: raw.replace(/\r\n/g, '\n').slice(match[0].length) };
}

/** A collapsible block. The same markup drives the sidebar, FAQ answers and the mobile contents list. */
const drop = (cls, label, body, open = false, id = '') =>
  `<div class="drop ${cls}${open ? ' open' : ''}"${id ? ` id="${id}"` : ''}><button type="button" aria-expanded="${open}">${label}${chevron}</button><div class="panel"><div>${body}</div></div></div>`;

const tabs = ({ items, linkable }) =>
  `<div class="tabs${linkable ? ' pick' : ''}"><div class="tablist" role="tablist">${items.map(([label]) => `<button type="button" role="tab"${linkable ? ` data-anchor="${slug(label)}"` : ''}>${[TAB_LOGOS[label]].flat().map(logo).join('')}${label}</button>`).join('')}<span class="pill" aria-hidden="true"></span></div>${items.map(([label, body]) => `<div class="tabpanel" role="tabpanel" data-label="${label}">${body}</div>`).join('')}</div>`;

const restore = `for (const d of document.querySelectorAll('nav .drop')) if (JSON.parse(localStorage.getItem('vs-docs-open') || '[]').includes(d.firstElementChild.textContent)) { d.classList.add('open'); d.firstElementChild.setAttribute('aria-expanded', 'true'); } document.getElementById('nav').scrollTop = sessionStorage.getItem('vs-docs-scroll') || 0;`;

export function parsePage(name, raw) {
  const { meta, md } = frontMatter(raw);
  const anchors = new Set();
  const links = [];
  const toc = [];
  const marked = new Marked({
    renderer: {
      heading({ tokens, depth }) {
        const html = this.parser.parseInline(tokens);
        if (depth === 1) return `<h1>${meta.icon ? mark(meta.icon, html) : ''}${html}</h1>`;
        const id = slug(html);
        anchors.add(id);
        toc.push({ id, depth, html: html.replace(/<a [^>]*>|<\/a>/g, '') });
        const badge = !meta.accordion && meta.brands[html] ? logo(meta.brands[html]) : '';
        return `<h${depth} id="${id}">${badge}<a href="#${id}">${html}</a></h${depth}>\n`;
      },
      link({ href, tokens }) {
        let out = href;
        const local = href.match(/^(?![a-z]+:)([^#]*\.md)?(?:#(.+))?$/);
        if (local) {
          const [, path, hash] = local;
          const target = path ? posix.join(posix.dirname(name), path.slice(0, -3)) : name;
          links.push({ target, hash });
          out = (path ? url(target) : '') + (hash ? `#${hash}` : '');
        }
        return `<a href="${esc(out)}">${this.parser.parseInline(tokens)}</a>`;
      },
      table(token) {
        const cell = (c, tag) => `<${tag}>${this.parser.parseInline(c.tokens)}</${tag}>`;
        const head = token.header.some((c) => c.text) ? `<thead><tr>${token.header.map((c) => cell(c, 'th')).join('')}</tr></thead>` : '';
        const body = token.rows.map((r) => `<tr>${r.map((c) => cell(c, 'td')).join('')}</tr>`).join('');
        return `<div class="scroll"><table>${head}<tbody>${body}</tbody></table></div>`;
      },
    },
  });
  // "::: tabs" blocks hold alternatives ("== Label"), shown one at a time.
  // A "::::" block may contain "::" + ":" blocks, and its choices can be linked to as #label.
  const groups = [];
  const collect = (text, colons) => text.replace(new RegExp(`^${colons} tabs\\n([\\s\\S]*?)\\n${colons}$`, 'gm'), (_, body) => {
    const parts = body.split(/^== (.+)$/m).slice(1);
    const items = [];
    const linkable = colons === '::::';
    for (let i = 0; i < parts.length; i += 2) {
      items.push([parts[i], marked.parse(parts[i + 1])]);
      if (linkable) anchors.add(slug(parts[i]));
    }
    groups.push({ items, linkable });
    return `<!--tabs ${groups.length - 1}-->`;
  });
  const source = collect(collect(md, ':::'), '::::');
  const expand = (text) => text.replace(/<!--tabs (\d+)-->/g, (_, n) => expand(tabs(groups[n])));
  // Heading HTML escapes "&"; front matter does not.
  const brand = (heading) => meta.brands[heading.replace(/&amp;/g, '&')];
  let html = expand(marked.parse(source));
  if (meta.accordion) {
    html = html.replace(/<h3 id="([^"]+)"><a href="#[^"]+">(.*?)<\/a><\/h3>\n([\s\S]*?)(?=<h[23] |$)/g, (_, id, question, answer) => drop('question', `${brand(question) ? mark(brand(question), question) : ''}<span>${question}</span>`, answer, false, id));
  }
  return { name, md, html, anchors, links, description: describe(meta.description, md), icon: meta.icon, toc: meta.accordion ? toc.filter((t) => t.depth === 2) : toc, related: meta.related, refs: meta.refs, title: md.match(/^# (.+)$/m)[1] };
}

// The text search engines and link previews show: the front matter's, or the first plain paragraph.
function describe(own, md) {
  const line = own || md.split('\n').find((l) => /^[A-Z]/.test(l)) || md.match(/^# (.+)$/m)[1];
  const text = line.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[`*]/g, '');
  return text.length <= 160 ? text : `${text.slice(0, 157).replace(/\s+\S*$/, '')}…`;
}

const sidebar = (nav, byName, current) =>
  nav
    .map((category) => {
      const items = category.pages
        .filter((n) => byName[n])
        .map((n) => `<li><a href="${url(n)}"${n === current ? ' aria-current="page"' : ''}>${n === 'index' || byName[n].title === category.title ? 'Overview' : byName[n].title}</a></li>`);
      return drop('category', `${icon('cat', category.icon)}<span>${category.title}</span>`, `<ul>${items.join('')}</ul>`, category.pages.includes(current));
    })
    .join('');

const tocList = (page) => `<ul>${page.toc.map((t) => `<li class="d${t.depth}"><a href="#${t.id}">${t.html}</a></li>`).join('')}</ul>`;

const categoryGrid = (nav, byName) =>
  `<div class="grid">${nav
    .map((c) => {
      const items = c.pages.filter((n) => n !== 'index' && byName[n]).map((n) => `<li><a href="${url(n)}">${byName[n].title}</a></li>`);
      return `<section>${icon('cat', c.icon)}<h2>${c.title}</h2><p>${c.about}</p><ul>${items.join('')}</ul></section>`;
    })
    .join('')}</div>`;

function articleEnd(page, byName) {
  const related = page.related
    .filter((n) => byName[n])
    .map((n) => `<li><a href="${url(n)}">${byName[n].title}</a></li>`)
    .join('');
  const refs = page.refs
    .map(([label, href]) => `<li><a href="${esc(href)}" rel="noopener">${label}</a></li>`)
    .join('');
  if (!related && !refs) return '';
  return `<div class="more">${related ? `<section><h2>Related articles</h2><ul>${related}</ul></section>` : ''}${refs ? `<section><h2>References</h2><ul>${refs}</ul></section>` : ''}</div>`;
}

// The links between VaultScope's sites. The local preview points at the two dev servers.
const dev = Boolean(process.env.DOCS_DEV);
const sites = [
  ['Docs', dev ? 'http://localhost:4000' : 'https://docs.vaultscope.de'],
  ['Knowledgebase', dev ? 'http://localhost:4001' : 'https://kb.vaultscope.de'],
  ['Website', 'https://vaultscope.de'],
];
const siteLinks = `<div class="sites">${sites.map(([label, href]) => `<a href="${href}"${label === SITE.brand ? ' aria-current="true"' : ''}>${label}</a>`).join('')}</div>`;

const search = icon('i-search', '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>');

// Structured data: the site on the home page, otherwise the article and its breadcrumbs.
function structured(page, category, address, image, modified) {
  const publisher = { '@type': 'Organization', name: 'VaultScope', url: 'https://vaultscope.de' };
  const data = page.name === 'index'
    ? { '@type': 'WebSite', name: SITE.name, url: address, publisher }
    : {
        '@graph': [
          { '@type': 'TechArticle', headline: page.title, description: page.description, url: address, image, dateModified: modified, inLanguage: 'en', publisher },
          { '@type': 'BreadcrumbList', itemListElement: [
            { '@type': 'ListItem', position: 1, name: SITE.name, item: `${SITE.url}/` },
            { '@type': 'ListItem', position: 2, name: category.title, item: SITE.url + url(category.pages.find((n) => n !== 'index')) },
            { '@type': 'ListItem', position: 3, name: page.title, item: address },
          ] },
        ],
      };
  return JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c');
}

export function renderPage({ page, prev, next, byName, nav, modified }) {
  const home = page.name === 'index';
  const category = nav.find((c) => c.pages.includes(page.name));
  const address = SITE.url + url(page.name);
  const image = `${SITE.url}/og/${page.name}.png`;
  const fullTitle = home ? SITE.name : `${page.title} | ${SITE.name}`;
  const description = page.description;
  const hasToc = !home && page.toc.length > 1;
  let body = page.html + (home ? categoryGrid(nav, byName) : '');
  // On narrow screens the contents list sits under the title.
  if (hasToc) body = body.replace('</h1>', `</h1>${drop('toc-inline', '<span>In this article</span>', tocList(page))}`);
  const pager = (p, label) => (p ? `<a href="${url(p.name)}"><small>${label}</small>${p.title}</a>` : '<span></span>');

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${address}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta property="og:type" content="${home ? 'website' : 'article'}">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:locale" content="en_US">
<meta property="og:title" content="${esc(home ? SITE.name : page.title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${address}">
<meta property="og:image" content="${image}">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(fullTitle)}">
${home ? '' : `<meta property="article:modified_time" content="${modified}">\n`}<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#3A01A9">
<link rel="icon" href="/icon-48.png" type="image/png" sizes="48x48">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<script type="application/ld+json">${structured(page, category, address, image, modified)}</script>
<script>document.documentElement.dataset.theme = localStorage.getItem('vs-theme') || 'dark';</script>
<link rel="stylesheet" href="/styles.css">
<script src="/docs.js" defer></script>
<script type="speculationrules">{"prefetch":[{"where":{"href_matches":"/*"},"eagerness":"moderate"}]}</script>
</head>
<body${home ? ' class="home"' : ''}>
<a class="skip" href="#content">Skip to content</a>
<header>
  <a class="brand" href="/"><i aria-hidden="true"></i>VaultScope <span>${SITE.brand}</span></a>
  <div class="search">
    ${search}<input id="q" type="search" placeholder="Search"  aria-label="${SITE.search}" autocomplete="off"><kbd>/</kbd>
    <ul id="results"></ul>
  </div>
  ${siteLinks}
  <button type="button" id="theme" aria-label="Switch between light and dark">${icon('sun', '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"/>')}${icon('moon', '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>')}</button>
  <a class="out" href="https://vaultscope.de/dashboard">Dashboard</a>
  <button type="button" id="menu" aria-expanded="false" aria-controls="nav" aria-label="Menu">${icon('bars', '<path d="M4 7h16M4 12h16M4 17h16"/>')}</button>
</header>
<nav id="nav" aria-label="${SITE.nav}">${siteLinks}${sidebar(nav, byName, page.name)}</nav>
<script>${restore}</script>
<div class="layout${hasToc ? ' has-toc' : ''}">
<main id="content">
<p class="crumbs">${home ? '' : category.title}</p>
<article>
${body}
</article>
${home ? '' : articleEnd(page, byName)}
<div class="pager">${pager(prev, 'Previous')}${next ? pager(next, 'Next') : ''}</div>
<footer><a href="https://vaultscope.de/legal/imprint">Imprint</a> <a href="https://vaultscope.de/legal/privacy">Privacy</a></footer>
</main>
${hasToc ? `<aside aria-label="In this article"><p>In this article</p><div class="rail">${tocList(page)}<span class="marker"></span></div></aside>` : ''}
</div>
</body>
</html>
`;
}
