// Pages generated from the public catalog. `npm run catalog` refreshes the snapshot in catalog.json.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { CATALOG_LOGOS } from './brands.mjs';

const API = 'https://api.vaultscope.de/api/storefront';
const SNAPSHOT = fileURLToPath(new URL('./catalog.json', import.meta.url));

const cell = (v) => String(v ?? '').replace(/\|/g, '\\|').replace(/</g, '&lt;').replace(/\s+/g, ' ').trim();
const table = (head, rows) => [`| ${head.join(' | ')} |`, `|${head.map(() => '---').join('|')}|`, ...rows.map((r) => `| ${r.map(cell).join(' | ')} |`)].join('\n');
const eur = (p) => `€${Number(p).toFixed(2)}`;
const gb = (mb) => (mb < 1024 ? `${mb} MB` : `${mb / 1024} GB`);
const page = (related, refs, body, items) => {
  const brands = (items ?? []).map((i) => `brand: ${i.name} = ${CATALOG_LOGOS[i.slug] ?? i.slug}\n`).join('');
  return `---\nrelated: ${related}\n${refs.map((r) => `ref: ${r}\n`).join('')}${items ? `accordion: yes\n${brands}` : ''}---\n\n${body}\n`;
};
const license = (id) => (id === 'LicenseRef-Proprietary' ? "Proprietary, under the publisher's terms" : id);

function settings(item) {
  if (!item.env_schema?.length) return 'No settings are needed to install it.';
  const rows = item.env_schema.map((e) => [
    e.label ?? e.key,
    `\`${e.key}\``,
    e.options ? e.options.join(', ') : e.default ? `\`${e.default}\`` : '',
    [e.required && 'Required.', e.secret && 'Secret.', e.help].filter(Boolean).join(' '),
  ]);
  // Leave out columns that are empty for every setting.
  const used = [0, 1, 2, 3].filter((i) => rows.some((r) => r[i]));
  const pick = (row) => used.map((i) => row[i]);
  return table(pick(['Setting', 'Variable', 'Default or choices', 'Notes']), rows.map(pick));
}

const entry = (item) => `### ${item.name}

${item.description}

${table(['', ''], [
  ['Minimum', `${Number(item.min_cpu_cores)} vCPU, ${gb(item.min_ram_mb)} RAM, ${item.min_disk_gb} GB disk`],
  ['Port', item.default_port],
  ['Licence', license(item.spdx_license)],
  ...(item.deployable ? [] : [['Availability', 'Not available to order yet']]),
])}

${settings(item)}
`;

const byName = (a, b) => a.name.localeCompare(b.name);

export function generatedPages() {
  const { date, apps, games, products } = JSON.parse(readFileSync(SNAPSHOT, 'utf8'));

  const categories = [...new Set(apps.map((a) => a.category))].sort();
  const appPage = `# App catalog

All ${apps.length} apps you can deploy with One-Click Deploy, with what each one needs. Open an app for its details.

${categories.map((c) => `## ${c}\n\n${apps.filter((a) => a.category === c).sort(byName).map(entry).join('\n')}`).join('\n')}`;

  const minecraft = games.filter((g) => g.name.startsWith('Minecraft'));
  const others = games.filter((g) => !minecraft.includes(g));
  const gamePage = `# Game catalog

Every game server you can run, with its requirements and settings. Open a game for its details.

## Minecraft

${minecraft.sort(byName).map(entry).join('\n')}
## Other games

${others.sort(byName).map(entry).join('\n')}`;

  const group = (category) => products.filter((p) => p.category === category && !p.hidden).sort((a, b) => a.price - b.price);
  const plansPage = `# Plans and prices

Monthly prices as of ${date}. The price shown at checkout is the one that applies.

## One-Click Deploy

${table(['Plan', 'vCPU', 'RAM', 'Disk', 'Per month'], group('odp').map((p) => [p.name, p.specs.cpu_cores, p.specs.ram, p.specs.disk, eur(p.price)]))}

## Game servers

${table(['Plan', 'vCPU', 'Disk', 'Backups', 'Per month'], group('gameserver').map((p) => [p.name, p.specs.cpu_cores, p.specs.disk, p.specs.backups, eur(p.price)]))}

## SFTP storage

${table(['Plan', 'Storage', 'Protocols', 'Trial', 'Per month'], group('Storage').map((p) => [p.name, p.specs.storage, p.specs.protocols, p.trial_days ? `${p.trial_days} days` : '', eur(p.price)]))}

## Dedicated servers

${table(['CPU', 'RAM', 'Disk', 'Location', 'Per month'], group('dedicated').map((p) => [p.specs.gpu ? `${p.specs.cpu} with ${p.specs.gpu}` : p.specs.cpu, p.specs.ram, p.specs.disk, p.specs.location, eur(p.price)]))}

Dedicated hardware depends on stock, and options such as more RAM or disks change the price.`;

  return {
    'getting-started/plans': page('getting-started/ordering, account/billing', ['Order in the dashboard | https://vaultscope.de/dashboard/new'], plansPage),
    'ocd/catalog': page('ocd/first-app, ocd/overview, getting-started/plans', ['Deploy an app | https://vaultscope.de/dashboard/new?category=odp'], appPage, apps),
    'game-servers/games': page('game-servers/game-servers, ocd/panel, getting-started/plans', ['Game server plans | https://vaultscope.de/infrastructure/gameservers'], gamePage, games),
  };
}

// `node src/catalog.mjs` downloads a new snapshot.
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const get = async (path) => {
    const res = await fetch(`${API}/${path}`);
    if (!res.ok) throw new Error(`${path}: ${res.status}`);
    return res.json();
  };
  const [apps, games, products] = await Promise.all(['ocd/apps', 'ocd/games', 'catalog'].map(get));
  const keep = (o, keys) => Object.fromEntries(keys.map((k) => [k, o[k]]));
  const item = (a) => keep(a, ['slug', 'name', 'category', 'description', 'default_port', 'spdx_license', 'min_cpu_cores', 'min_ram_mb', 'min_disk_gb', 'deployable', 'env_schema']);
  writeFileSync(SNAPSHOT, `${JSON.stringify({ date: new Date().toISOString().slice(0, 10), apps: apps.map(item), games: games.map(item), products: products.map((p) => keep(p, ['name', 'category', 'price', 'trial_days', 'hidden', 'specs'])) }, null, 1)}\n`);
  console.log(`Saved ${apps.length} apps, ${games.length} games, ${products.length} products.`);
}
