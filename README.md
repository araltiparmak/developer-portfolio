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
src/components/       shared page layout and the terminal drawing
src/pages/            home, harness and not-found pages
src/routes.tsx        route table
```
