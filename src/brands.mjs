// Product logos, drawn in the text colour. Without one we show the first letter.
// Simple Icons covers most; LobeHub and Devicon have the ones it does not carry.
import { readFileSync } from 'node:fs';
import * as simple from 'simple-icons';

const logos = Object.fromEntries(Object.values(simple).map((i) => [i.slug, i.path]));

// Catalog IDs whose logo goes by another name.
export const CATALOG_LOGOS = {
  nodejs: 'nodedotjs', java: 'openjdk', luvit: 'lua', postgres: 'postgresql', 'uptime-kuma': 'uptimekuma',
  'docker-container': 'docker', 'game-fivem': 'fivem', 'game-minecraft-curseforge': 'curseforge', 'game-minecraft-modrinth': 'modrinth',
};
// Labels that get a logo wherever they are a tab.
export const TAB_LOGOS = {
  curl: 'curl', JavaScript: 'javascript', Python: 'python', PowerShell: 'powershell', rclone: 'rclone',
  'Windows PowerShell': 'windows', 'macOS and Linux': ['apple', 'linux'],
  'Claude Code': 'claude', 'Claude Desktop': 'claude', Codex: 'codex', Antigravity: 'antigravity', 'Gemini CLI': 'googlegemini', Cursor: 'cursor', 'VS Code': 'vscode', 'Other clients': 'modelcontextprotocol',
};

const svg = (viewBox, body) => `<svg class="logo" viewBox="${viewBox}" aria-hidden="true" fill="currentColor" fill-rule="evenodd">${body}</svg>`;

const FILES = {
  codex: '@lobehub/icons-static-svg/icons/codex.svg',
  antigravity: '@lobehub/icons-static-svg/icons/antigravity.svg',
  windows: 'devicon/icons/windows11/windows11-original.svg',
  vscode: 'devicon/icons/vscode/vscode-plain.svg',
  powershell: 'devicon/icons/powershell/powershell-plain.svg',
};
const fromFile = Object.fromEntries(Object.entries(FILES).map(([slug, path]) => {
  const source = readFileSync(new URL(`../node_modules/${path}`, import.meta.url), 'utf8');
  const body = source.slice(source.indexOf('>', source.indexOf('<svg')) + 1, source.lastIndexOf('</svg>'));
  return [slug, svg(source.match(/viewBox="([^"]+)"/)[1], body.replace(/<title>.*?<\/title>| fill="(?!none)[^"]*"/g, ''))];
}));

export const logo = (slug) => fromFile[slug] ?? (logos[slug] ? svg('0 0 24 24', `<path d="${logos[slug]}"/>`) : '');
export const mark = (slug, name) => logo(slug) || `<span class="logo letter" aria-hidden="true">${name.replace(/^Minecraft: /, '')[0]}</span>`;
