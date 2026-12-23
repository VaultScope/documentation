const $ = (selector) => document.querySelector(selector);

// Dropdowns (sidebar categories, FAQ answers, contents on small screens).
const STORE = 'vs-docs-open';
const saved = new Set(JSON.parse(localStorage.getItem(STORE) || '[]'));

function setOpen(drop, open) {
  drop.classList.toggle('open', open);
  drop.firstElementChild.setAttribute('aria-expanded', String(open));
}

for (const drop of document.querySelectorAll('.drop')) {
  const label = drop.classList.contains('category') ? drop.firstElementChild.textContent : null;
  drop.firstElementChild.addEventListener('click', () => {
    const open = !drop.classList.contains('open');
    setOpen(drop, open);
    if (!label) return;
    if (open) saved.add(label);
    else saved.delete(label);
    localStorage.setItem(STORE, JSON.stringify([...saved]));
  });
}
// Animate only after the saved state is in place.
requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add('ready')));

// A link to a collapsed answer opens it.
function openTarget() {
  const target = document.getElementById(location.hash.slice(1));
  if (target?.classList.contains('drop')) setOpen(target, true);
}
addEventListener('hashchange', openTarget);
openTarget();

// Light or dark, starting dark like vaultscope.de.
const theme = $('#theme');
theme.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  localStorage.setItem('vs-theme', next);
});

// Keep the sidebar where it was on the next page.
addEventListener('pagehide', () => sessionStorage.setItem('vs-docs-scroll', $('#nav').scrollTop));

// Menu on small screens.
const menu = $('#menu');
const nav = $('#nav');
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});

// Highlight the current section in "In this article".
const tocLinks = [...document.querySelectorAll('aside a')];
const headings = tocLinks.map((a) => document.getElementById(a.hash.slice(1)));
const marker = $('aside .marker');
function spy() {
  let current = 0;
  headings.forEach((h, i) => {
    if (h && h.getBoundingClientRect().top < 120) current = i;
  });
  if (innerHeight + scrollY >= document.body.scrollHeight - 4) current = headings.length - 1;
  tocLinks.forEach((a, i) => a.classList.toggle('active', i === current));
  const a = tocLinks[current];
  marker.style.height = `${a.offsetHeight}px`;
  marker.style.translate = `0 ${a.offsetTop}px`;
}
if (tocLinks.length) {
  addEventListener('scroll', spy, { passive: true });
  spy();
}

// Search.
const input = $('#q');
const list = $('#results');
let index;

async function search() {
  const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
  list.classList.toggle('show', words.length > 0);
  if (!words.length) return;
  index ??= fetch('/search.json').then((r) => r.json());
  const score = (e) => words.filter((w) => e.title.toLowerCase().includes(w)).length;
  const hits = (await index)
    .filter((e) => words.every((w) => e.text.includes(w) || e.title.toLowerCase().includes(w)))
    .sort((a, b) => score(b) - score(a))
    .slice(0, 8);
  list.replaceChildren(
    ...(hits.length ? hits : [{ title: 'No results. Try a shorter word.' }]).map((hit) => {
      const li = document.createElement('li');
      const el = document.createElement(hit.url ? 'a' : 'span');
      if (hit.url) el.href = hit.url;
      el.textContent = hit.title;
      li.append(el);
      return li;
    }),
  );
}

input.addEventListener('input', search);
input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') list.querySelector('a')?.click();
  if (e.key === 'Escape') list.classList.remove('show');
});
document.addEventListener('keydown', (e) => {
  if (e.key === '/' && document.activeElement !== input) {
    e.preventDefault();
    input.focus();
  }
});
document.addEventListener('click', (e) => {
  if (!e.target.closest('.search') || e.target.closest('a')) list.classList.remove('show');
});

// Tabs: one alternative at a time, with a sliding marker. The choice is remembered.
const TAB = 'vs-docs-tabs';
const chosen = JSON.parse(localStorage.getItem(TAB) || '[]');
const placeAll = () => groups.forEach((g) => g.place());
const groups = [...document.querySelectorAll('.tabs')].map((root) => {
  const buttons = [...root.querySelectorAll(':scope > .tablist > [role="tab"]')];
  const panels = [...root.querySelectorAll(':scope > .tabpanel')];
  const pill = root.querySelector(':scope > .tablist > .pill');
  let current = 0;
  const place = () => {
    pill.style.width = `${buttons[current].offsetWidth}px`;
    pill.style.height = `${buttons[current].offsetHeight}px`;
    pill.style.translate = `${buttons[current].offsetLeft}px ${buttons[current].offsetTop}px`;
  };
  const select = (i) => {
    current = i;
    buttons.forEach((b, n) => {
      b.setAttribute('aria-selected', String(n === i));
      b.tabIndex = n === i ? 0 : -1;
    });
    panels.forEach((p, n) => p.classList.toggle('active', n === i));
    place();
  };
  const choose = (label) => {
    const i = buttons.findIndex((b) => b.textContent === label);
    if (i >= 0) select(i);
  };
  buttons.forEach((button, i) => {
    button.addEventListener('click', () => {
      // Latest choice last, so an assistant and an operating system are both remembered.
      const known = chosen.indexOf(button.textContent);
      if (known >= 0) chosen.splice(known, 1);
      chosen.push(button.textContent);
      localStorage.setItem(TAB, JSON.stringify(chosen));
      // Every group with the same choice follows; keep this one where it is on screen.
      const top = root.getBoundingClientRect().top;
      select(i);
      groups.forEach((g) => g.root !== root && g.choose(button.textContent));
      placeAll();
      scrollBy(0, root.getBoundingClientRect().top - top);
    });
    button.addEventListener('keydown', (e) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!step) return;
      const next = buttons[(i + step + buttons.length) % buttons.length];
      next.focus();
      next.click();
    });
  });
  root.classList.add('enhanced');
  select(0);
  return { root, choose, place, buttons, select };
});
groups.forEach((g) => chosen.forEach(g.choose));

// "#codex" opens that choice.
function openTab() {
  for (const g of groups) {
    const i = g.buttons.findIndex((b) => b.dataset.anchor === location.hash.slice(1));
    if (i < 0) continue;
    g.select(i);
    g.root.scrollIntoView();
  }
  placeAll();
}
addEventListener('hashchange', openTab);
openTab();
document.fonts.ready.then(placeAll);
addEventListener('resize', placeAll);

// Copy buttons on code blocks.
for (const pre of document.querySelectorAll('pre')) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'copy';
  button.textContent = 'Copy';
  button.setAttribute('aria-label', 'Copy code');
  button.addEventListener('click', async () => {
    await navigator.clipboard.writeText(pre.querySelector('code').textContent);
    button.textContent = 'Copied';
    setTimeout(() => (button.textContent = 'Copy'), 1500);
  });
  const wrap = document.createElement('div');
  wrap.className = 'code';
  pre.replaceWith(wrap);
  wrap.append(pre, button);
}
