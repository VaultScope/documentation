# Contributing

Thank you for helping. **This repository accepts article contributions only**: new articles, corrections and clearer explanations in `content/`. Changes to the generator, design, build or repository settings are made by VaultScope, and pull requests for them are closed. If you found a bug in the site itself, open an issue or write to opensource@vaultscope.de.

By contributing you agree to section 4 of the [licence](LICENSE).

## Before you write

- For a new article, open an [article request](https://github.com/VaultScope/documentation/issues/new/choose) first, so that nobody writes the same thing twice.
- Write only what you have checked yourself on VaultScope, or that the vendor's documentation states. Link the source under `ref:`.
- Never include passwords, API keys, tokens, IP addresses of players or customers, or other personal data, also not in examples or screenshots.
- Do not copy text from other sites.

## Add or change an article

1. Fork the repository and create a branch.
2. Install and start the preview (Node.js 22 or newer):

   ```bash
   npm ci
   npm run dev
   ```

   Open http://localhost:4000.
3. Edit or add a Markdown file in `content/<group>/`.
4. A new file must also be listed in `src/nav.mjs`. That is the only file outside `content/` you may change.
5. Run `npm run build`. It must finish without reporting problems.
6. Open a pull request and fill in the template.

## Article format

```markdown
---
related: group/other-article
ref: Vendor documentation | https://example.com/docs
---

# Title that names the task

One sentence saying what the reader will achieve. It becomes the search engine description.

## First step

...
```

| Front matter | Meaning |
|---|---|
| `related:` | Other articles, as `group/name`, separated by commas |
| `ref:` | An external source, `Label \| https://...`. Repeatable |
| `description:` | Replaces the search engine description |
| `icon:` | Product logo next to the title, see `src/brands.mjs` |
| `accordion: yes` | `###` headings become collapsible questions |

`::: tabs` with `== Label` lines shows alternatives, such as Windows and Linux commands, one at a time. Close the block with `:::`.

## Style

- Simple English, short sentences, "you" for the reader.
- Sentence case in headings.
- Numbered lists for steps, tables for settings.
- Name buttons and menus exactly as they appear, in **bold**.
- Say when a step deletes or overwrites data.
- Link other articles with relative paths, for example `[backups](../general/backups.md)`.

## Review

VaultScope reviews every pull request and may edit, shorten or decline it.
