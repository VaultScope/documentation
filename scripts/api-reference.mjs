// Writes content/api/reference*.md from the public OpenAPI spec, so the endpoint reference cannot drift by hand.
// Refresh the spec, then run `npm run api-reference`:
//   curl -s https://api.vaultscope.de/api/openapi/storefront.json -o scripts/openapi-storefront.json
import { readFileSync, writeFileSync } from 'node:fs';

const spec = JSON.parse(readFileSync(new URL('./openapi-storefront.json', import.meta.url), 'utf8'));
const BASE = 'https://api.vaultscope.de/api/storefront';
const schemas = spec.components.schemas;

// [file, title, intro, paths that belong to it]
const GROUPS = [
  ['account', 'Key and account', 'The calling key, your profile and activity.', /^\/(api-keys|profile|activity)/],
  ['catalog', 'Catalog', 'Products, apps, games and public content. Nothing here changes your account.', /^\/(catalog|config|options|ocd\/apps|ocd\/games|blog|partners|ps|dedicated\/products\/\{id\}\/options)/],
  ['services', 'Services', 'List, rename, power, reinstall, cancel and delete services.', /^\/services/],
  ['ocd', 'OCD apps', 'Instances, variables, logs, databases, groups, servers and export.', /^\/ocd\/(instances|groups|nodes|parse-compose|migrat|export)/],
  ['domains', 'Domains', 'Web addresses for your apps and the Domain Add-On.', /^\/ocd\/domains/],
  ['orders', 'Orders and billing', 'Place orders, price them, and read or pay invoices.', /^\/(orders|billing|invoices|dedicated)/],
  ['support', 'Support tickets', 'Open and answer tickets and upload attachments.', /^\/tickets/],
];

// Plain-language summaries. The key is "METHOD /path"; every operation in the spec needs one.
const ABOUT = {
  'GET /api-keys/self': 'The calling key: its permissions, channels and expiry. Use it to test a key.',
  'GET /api-keys': 'Your API keys, without their secrets.',
  'GET /profile': 'Your profile.',
  'GET /profile/billing-emails': 'The extra addresses that receive invoices.',
  'GET /profile/passkeys': 'Your passkeys.',
  'GET /activity': 'The activity log.',
  'GET /catalog': 'Orderable products and their prices.',
  'GET /config': 'Public settings, such as the tax rule.',
  'GET /options': 'Operating system images and order form fields.',
  'GET /ocd/apps': 'The OCD app catalog.',
  'GET /ocd/apps/{slug}': 'One app with its variables and minimum plan.',
  'GET /ocd/games': 'Game server types and their minimum specs.',
  'GET /blog': 'Blog posts.',
  'GET /blog/tags': 'Blog tags.',
  'GET /blog/{slug}': 'One blog post.',
  'GET /partners/{slug}': 'A partner and its offer.',
  'GET /ps/{slug}': 'A partner offer by its short link.',
  'GET /dedicated/products/{id}/options': 'The hardware options of a dedicated product.',
  'POST /dedicated/products/{id}/quote': 'Price a dedicated configuration without ordering it.',
  'GET /services': 'All your services.',
  'GET /services/{id}': 'One service.',
  'PATCH /services/{id}': 'Rename a service.',
  'DELETE /services/{id}': 'Delete a service immediately. This cannot be undone.',
  'GET /services/{id}/ports': 'The ports of a game server or OCD app.',
  'POST /services/{id}/start': 'Start a service. The action is queued.',
  'POST /services/{id}/stop': 'Stop a service gracefully. The action is queued.',
  'POST /services/{id}/restart': 'Restart a service. The action is queued.',
  'POST /services/{id}/kill': 'Force a service to stop. Unsaved data can be lost.',
  'POST /services/{id}/reinstall': 'Reinstall the operating system of a running dedicated server. Erases all data.',
  'POST /services/{id}/cancel': 'Cancel a service. Suspended services cannot be cancelled this way.',
  'POST /services/{id}/uncancel': 'Revoke a cancellation at period end.',
  'PUT /ocd/instances/{id}/env': 'Replace the environment variables of an app. They apply after a restart.',
  'GET /ocd/instances/{id}/logs': 'Recent container logs.',
  'GET /ocd/instances/{id}/pelican': 'Panel server details, panel link and port allocations.',
  'GET /ocd/instances/{id}/version': 'The installed version and whether a newer one is available.',
  'POST /ocd/instances/{id}/update': 'Update to the latest version. Files in data/ and public/ are kept.',
  'POST /ocd/instances/{id}/reinstall': 'Reinstall the app container.',
  'POST /ocd/instances/{id}/assign-group': 'Move an app into a group, or out of one with null.',
  'GET /ocd/instances/{id}/databases': 'The databases of an app.',
  'POST /ocd/instances/{id}/databases': 'Create a database.',
  'DELETE /ocd/instances/{id}/databases/{db_id}': 'Delete a database and its data.',
  'GET /ocd/groups': 'Your groups and the services in them.',
  'POST /ocd/groups': 'Create a group.',
  'PUT /ocd/groups/{id}': 'Change a group.',
  'DELETE /ocd/groups/{id}': 'Delete a group.',
  'POST /ocd/groups/{id}/action': 'Start, stop or restart every service in a group.',
  'GET /ocd/nodes': 'The servers you registered.',
  'POST /ocd/nodes': 'Register a server of your own.',
  'DELETE /ocd/nodes/{id}': 'Remove a registered server.',
  'POST /ocd/nodes/{id}/verify': 'Check a server. Not available yet; returns 400.',
  'POST /ocd/parse-compose': 'Check a Docker Compose file before ordering.',
  'POST /ocd/migrate': 'Create a portable export bundle.',
  'GET /ocd/migrations': 'Your exports.',
  'GET /ocd/migrations/{id}': 'One export and its bundle.',
  'GET /ocd/export': 'Download the export bundle.',
  'GET /ocd/domains': 'Your domains and the Domain Add-On status.',
  'POST /ocd/domains': 'Add a domain to an app.',
  'DELETE /ocd/domains/{domain_id}': 'Remove a domain.',
  'POST /ocd/domains/{domain_id}/verify': 'Check the DNS records and activate the domain.',
  'POST /ocd/domains/{domain_id}/primary': 'Make a domain the primary address of its app.',
  'POST /ocd/domains/addon': 'Activate the Domain Add-On.',
  'DELETE /ocd/domains/addon': 'Cancel the Domain Add-On.',
  'POST /ocd/domains/addon/payment-intent': 'Start the add-on payment. The card is confirmed in the browser.',
  'POST /orders': 'Place an order. A paid order returns 402 with a checkout link (see Orders through the API).',
  'POST /orders/coupon-preview': 'Check a promo code and see the price with it. Reserves nothing.',
  'GET /billing': 'Balance and billing overview.',
  'GET /invoices': 'Your invoices.',
  'GET /invoices/{id}/pdf': 'One invoice as a PDF.',
  'POST /invoices/{id}/create-payment-intent': 'Start paying an open invoice. The card is confirmed in the browser with Stripe.',
  'POST /invoices/{id}/pay': 'Submit a payment already confirmed in Stripe. Marks the invoice paid.',
  'GET /tickets': 'Your tickets.',
  'GET /tickets/{id}': 'A ticket with its messages.',
  'POST /tickets': 'Open a ticket.',
  'POST /tickets/{id}/messages': 'Reply to a ticket.',
  'POST /tickets/{id}/attachments': 'Upload an image to a ticket.',
};

// What a field means or accepts, where the spec only gives its type. "Schema.field" wins over "field".
const FIELDS = {
  product_id: 'From GET /catalog',
  billing_cycle: '`monthly`, `quarterly`, `semiannually`, `annually` or `triennially`, if the product offers it',
  promo_code: 'Promo code',
  config: 'Product-specific. OCD: `app_slug`, `env`, `ocd_group_id`',
  config_options: 'Option ID to quantity, for dedicated servers',
  hostname: 'Hostname for the new service',
  order_notes: 'Note for our team',
  partner_slug: 'Applies a partner campaign',
  payment_intent_id: 'A Stripe PaymentIntent confirmed in the browser',
  'StorefrontPlaceOrder.payment_intent_id': 'Refused for API keys',
  domain: 'Subdomain prefix, or the full custom domain',
  domain_type: '`vaultscope_subdomain` or `custom_domain`',
  service_id: 'The app the domain belongs to',
  target_port: 'Container port; detected if omitted',
  set_as_primary_hostname: 'Also make it the primary address',
  'CreateGroupPayload.name': '1 to 80 characters',
  'CreateTargetNodePayload.name': '1 to 80 characters',
  'RenameServicePayload.name': '1 to 64 characters',
  'GroupActionPayload.action': '`start`, `stop` or `restart`',
  group_id: 'Group ID, or `null` to remove',
  database: 'Letters, digits and underscores, up to 48',
  remote: 'Who may connect: `%` (default), an IP address, CIDR or hostname',
  env: 'Variable name to value, at most 64. Replaces the whole set',
  accept_risks: 'Confirms an update that carries a warning',
  destination_type: '`export_bundle` (the only one available)',
  scope: '`app`, `group` or `stack` (everything)',
  include_volumes: 'Include volume handling in the bundle',
  mode: '`period_end` ends at the end of the paid period; `immediate` deletes now',
  reason: 'Why you cancel',
  feedback: 'Free text',
  os: '`ubuntu-22.04`, `ubuntu-24.04`, `debian-11`, `debian-12`, `centos-stream-9`, `almalinux-9`, `rockylinux-9`, `fedora-39` or `fedora-40`',
  subject: 'Ticket subject',
  content: 'Message text',
  category: '`support` for technical and billing questions, `abuse` or `dmca`',
  priority: '`low`, `normal`, `high` or `critical`',
  related_service_id: 'The affected service',
  file: 'PNG, JPEG or WebP image, up to 10 MB',
  yaml: 'The Compose file as text',
};
const SKIP_FIELDS = new Set(['attribution', 'attachments']);

const resolve = (s = {}) => (s.$ref ? schemas[s.$ref.split('/').pop()] : s.oneOf ? resolve(s.oneOf.find((o) => o.type !== 'null')) : s);
const typeName = (s) => {
  const r = resolve(s);
  const type = [r.type].flat().find((t) => t && t !== 'null') ?? 'object';
  if (r.enum) return 'string';
  if (type === 'array') return `${typeName(r.items)}[]`;
  return r.format === 'uuid' ? 'UUID' : r.format === 'binary' ? 'file' : type;
};
/** A made-up value of the right shape. */
function sample(s, key = '', depth = 0) {
  const r = resolve(s);
  const type = [r.type].flat().find((t) => t && t !== 'null');
  if (r.enum) return r.enum[0];
  if (type === 'array') return depth > 2 ? [] : [sample(r.items, key, depth + 1)];
  if (r.properties) return depth > 2 ? {} : Object.fromEntries(Object.entries(r.properties).filter(([k]) => !SKIP_FIELDS.has(k)).map(([k, v]) => [k, sample(v, k, depth + 1)]));
  if (type === 'integer' || type === 'number') return 1;
  if (type === 'boolean') return true;
  if (type === 'string') {
    if (r.format === 'uuid') return '0192f3a1-…';
    if (r.format === 'date-time') return '2026-12-01T09:00:00Z';
    if (/price|amount|total|cost|fee|balance/.test(key)) return '5.99';
    return '…';
  }
  return {};
}

const REQUEST_SAMPLE = {
  StorefrontPlaceOrder: { product_id: 'PRODUCT_ID', billing_cycle: 'monthly', config: { app_slug: 'uptime-kuma', env: {} } },
  PreviewCouponPayload: { product_id: 'PRODUCT_ID', promo_code: 'WELCOME10' },
  DedicatedQuoteRequest: { billing_cycle: 'monthly', config_options: {} },
  PayInvoicePayload: { payment_intent_id: 'pi_…' },
  CreateOcdDomainPayload: { service_id: 'SERVICE_ID', domain: 'cloud.example.com', domain_type: 'custom_domain' },
  ActivateDomainAddonPayload: { payment_intent_id: 'pi_…' },
  VerifyOcdDomainPayload: { set_as_primary_hostname: true },
  CreateGroupPayload: { name: 'blog', service_ids: ['SERVICE_ID'] },
  UpdateGroupPayload: { name: 'blog' },
  GroupActionPayload: { action: 'restart' },
  AssignGroupPayload: { group_id: 'GROUP_ID' },
  CreateInstanceDatabasePayload: { database: 'appdb' },
  UpdateInstanceEnvPayload: { env: { TZ: 'Europe/Berlin' } },
  UpdateInstancePayload: { accept_risks: false },
  StartMigrationPayload: { destination_type: 'export_bundle', scope: 'app', service_ids: ['SERVICE_ID'] },
  CreateTargetNodePayload: { name: 'my-server', host_ip: '203.0.113.10' },
  ParseCustomComposeRequest: { yaml: 'services:\n  web:\n    image: nginx:1.27\n' },
  RenameServicePayload: { name: 'Production blog' },
  CancelServicePayload: { mode: 'period_end' },
  ReinstallPayload: { os: 'debian-12' },
  StorefrontCreateTicketPayload: { category: 'support', priority: 'normal', subject: 'App returns 502', content: 'Since 09:00 UTC …', related_service_id: 'SERVICE_ID' },
  AddMessagePayload: { content: 'Here are the logs …' },
};

const placeholder = { '{id}': 'ID', '{db_id}': 'DATABASE_ID', '{domain_id}': 'DOMAIN_ID', '{slug}': 'SLUG' };
const curlPath = (path) => path.replace(/\{\w+\}/g, (m) => placeholder[m]);
const cell = (s) => String(s).replace(/\|/g, '\\|').replace(/\n/g, ' ');
const table = (head, rows) => `| ${head.join(' | ')} |\n|${head.map(() => '---').join('|')}|\n${rows.map((r) => `| ${r.map(cell).join(' | ')} |`).join('\n')}\n`;
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9 -]/g, '').trim().replace(/ +/g, '-');
const permText = (p) => (p === 'none' ? 'none, no key needed' : p === 'any key' ? 'any key' : p.split(' | ').map((x) => `\`${x}\``).join(' or '));

const operations = Object.entries(spec.paths).flatMap(([full, item]) =>
  ['get', 'post', 'put', 'patch', 'delete'].filter((m) => item[m]).map((m) => ({ method: m.toUpperCase(), path: full.replace('/api/storefront', ''), op: item[m] })));

function section({ method, path, op }) {
  const name = `${method} ${path}`;
  if (!ABOUT[name]) throw new Error(`Add a summary for "${name}" in scripts/api-reference.mjs`);
  const perm = op['x-required-permission'];
  const [contentType, media] = Object.entries(op.requestBody?.content ?? {})[0] ?? [];
  const schemaName = media?.schema.$ref?.split('/').pop();
  const multipart = contentType === 'multipart/form-data';
  const headers = [];
  if (perm !== 'none') headers.push(['`Authorization`', '`Bearer vs_live_…`', 'yes']);
  if (contentType === 'application/json') headers.push(['`Content-Type`', '`application/json`', 'yes']);
  if (multipart) headers.push(['`Content-Type`', '`multipart/form-data; boundary=…` (set by your client)', 'yes']);
  headers.push(['`Accept`', path.endsWith('/pdf') ? '`application/pdf`' : '`application/json`', 'no']);

  let out = `## ${name}\n\n${ABOUT[name]}\n\nPermission: ${permText(perm)}.\n\n**Headers**\n\n${table(['Header', 'Value', 'Required'], headers)}`;
  const params = op.parameters ?? [];
  if (params.length) out += `\n**Parameters**\n\n${table(['Name', 'In', 'Type', 'Required'], params.map((p) => [`\`${p.name}\``, p.in, typeName(p.schema), p.required ? 'yes' : 'no']))}`;
  if (schemaName) {
    const body = schemas[schemaName];
    const rows = Object.entries(body.properties ?? {}).filter(([k]) => !SKIP_FIELDS.has(k)).map(([k, v]) =>
      [`\`${k}\``, typeName(v), body.required?.includes(k) ? 'yes' : 'no', FIELDS[`${schemaName}.${k}`] ?? FIELDS[k] ?? '']);
    out += `\n**${multipart ? 'Form fields' : 'Body'}**\n\n${table(['Field', 'Type', 'Required', 'Notes'], rows)}`;
  }

  const curl = [`curl -s${method === 'GET' ? '' : ` -X ${method}`} "${BASE}${curlPath(path)}"`];
  if (perm !== 'none') curl.push('-H "Authorization: Bearer $VAULTSCOPE_API_KEY"');
  if (path.endsWith('/pdf')) curl.push('-H "Accept: application/pdf"', '-o invoice.pdf');
  if (multipart) curl.push('-F "file=@screenshot.png"');
  if (contentType === 'application/json') {
    if (!REQUEST_SAMPLE[schemaName]) throw new Error(`Add a request sample for ${schemaName}`);
    curl.push('-H "Content-Type: application/json"', `-d '${JSON.stringify(REQUEST_SAMPLE[schemaName])}'`);
  }
  out += `\n**Request**\n\n\`\`\`bash\n${curl.join(' \\\n  ')}\n\`\`\`\n`;

  const [status, response] = Object.entries(op.responses).find(([code]) => code.startsWith('2')) ?? ['200', {}];
  const schema = response.content?.['application/json']?.schema;
  if (path.endsWith('/pdf')) out += `\n**Response** \`${status}\`: the PDF file, with \`Content-Type: application/pdf\` and \`Content-Disposition: inline; filename="invoice-NUMBER.pdf"\`.\n`;
  else if (schema && (schema.$ref || schema.items?.$ref || schema.properties)) out += `\n**Response** \`${status}\` (example values)\n\n\`\`\`json\n${JSON.stringify(sample(schema), null, 2)}\n\`\`\`\n`;
  else out += `\n**Response** \`${status}\`: JSON.\n`;

  const errors = Object.entries(op.responses).filter(([code]) => code >= '400' && code !== '401').map(([code]) => `\`${code}\``);
  if (errors.length) out += `\nCan also return ${errors.join(', ')}; see [errors](errors.md#status-codes).\n`;
  return out;
}

const NOTE = '<!-- Generated by scripts/api-reference.mjs. Edit the script, not this file. -->';
const used = new Set();
const pages = GROUPS.map(([file, title, intro, match]) => {
  const mine = operations.filter((o) => !used.has(o) && match.test(o.path));
  mine.forEach((o) => used.add(o));
  mine.sort((a, b) => a.path.localeCompare(b.path));
  writeFileSync(new URL(`../content/api/reference-${file}.md`, import.meta.url),
    `---\nrelated: api/reference, api/keys, api/errors\nref: OpenAPI specification | https://api.vaultscope.de/api/openapi/storefront.json\n---\n\n${NOTE}\n\n# ${title} endpoints\n\n${intro} Paths are relative to \`${BASE}\`.\n\n${mine.map(section).join('\n')}`);
  return { file, title, mine };
});
const left = operations.filter((o) => !used.has(o));
if (left.length) throw new Error(`No group for ${left.map((o) => o.path).join(', ')}`);

const index = pages.map(({ file, title, mine }) => `## ${title}\n\n${table(['Endpoint', 'Permission', 'Description'],
  mine.map((o) => [`[\`${o.method} ${o.path}\`](reference-${file}.md#${slug(`${o.method} ${o.path}`)})`, permText(o.op['x-required-permission']), ABOUT[`${o.method} ${o.path}`]]))}`).join('\n');

writeFileSync(new URL('../content/api/reference.md', import.meta.url), `---
related: api/keys, api/errors, api/tutorials
ref: OpenAPI specification | https://api.vaultscope.de/api/openapi/storefront.json
---

${NOTE}

# Endpoint reference

All ${operations.length} endpoints an API key can call. Each links to its headers, parameters, body and response. Paths are relative to \`${BASE}\`. The same information is machine-readable in the [OpenAPI specification](https://api.vaultscope.de/api/openapi/storefront.json), which you can import into Postman, Insomnia or a client generator.

## Request headers

| Header | When | Value |
|---|---|---|
| \`Authorization\` | Every call except the public catalog | \`Bearer vs_live_…\` |
| \`Content-Type\` | \`POST\`, \`PUT\` and \`PATCH\` with a body | \`application/json\`; \`multipart/form-data\` for uploads |
| \`Accept\` | Optional | \`application/json\`; \`application/pdf\` for invoice PDFs |

API keys need no CSRF token and no cookies. There is no idempotency header.

## Response headers

| Header | Value |
|---|---|
| \`Content-Type\` | \`application/json\`, or \`application/pdf\` for invoice PDFs |
| \`Content-Disposition\` | Only on invoice PDFs: the file name |
| \`Cache-Control\` | \`no-store\`: do not cache responses |

No rate limit or \`Retry-After\` headers are sent. On \`429\`, back off yourself; see [retries](errors.md#retries).

${index}
## Browser login only

These refuse API keys with \`403\`: creating and revoking keys, all profile changes, service credentials, IPMI and console sessions, database password resets, checkout links and starting order payments.
`);
console.log(`${operations.length} endpoints on ${pages.length} pages: ${pages.map((p) => `${p.file} ${p.mine.length}`).join(', ')}`);
