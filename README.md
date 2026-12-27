# developer-portfolio-v2

Minimal personal site with a short introduction and contact links.
React 19 · Vite 8 · Tailwind 4 · react-router 8 · TypeScript.

## Running it

```bash
pnpm install
pnpm dev        # http://localhost:5173
pnpm build      # typecheck + production build into dist/
pnpm typecheck
```

## Layout

```
src/data/site.ts      name, role, bio, and contact links
src/data/harness.ts   text and links of the /harness page
src/data/notes.ts     reads the notes from content/notes
src/components/       shared page layout and the terminal drawing
src/pages/            home, harness, notes and not-found pages
src/routes.tsx        route table
```

## Writing a note

One Markdown file per note in `content/notes/`. The filename is the address: `context.md` opens at `/notes/context`.

```md
---
title: The whole idea, as one sentence
date: 2026-12-23
tags: Claude Code, tokens
---

The body. Link to another note with [its idea](/notes/plan-first).

> One line that stands out: the hint.
```

Files in `content/notes/drafts/` show with `pnpm dev` and `pnpm vite build --mode drafts`. `pnpm build` leaves them out.
Move a file up one folder to publish it.
