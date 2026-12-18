# Repository instructions

## Project

This repository contains Diego do Carmo Silva's personal portfolio.

- Framework: Next.js App Router with TypeScript.
- Styling: Tailwind CSS.
- Content: kept in `src/data/`.
- Languages: Portuguese (`pt`) and English (`en`) through `src/context/LanguageContext.tsx`.
- Theme: dark by default, with a user preference persisted in `localStorage`.
- Deployment: static export for GitHub Pages via `output: "export"` and the workflow in `.github/workflows/deploy.yml`.

## Working conventions

- Preserve the static-export architecture. Do not add API routes, Server Actions, SSR-dependent features, or Node.js runtime services.
- Keep page data in `src/data/`; avoid duplicating interface copy or localized content inside components.
- Keep the App Router entry point in `src/app/`.
- Reuse existing Tailwind/retro card patterns and avoid introducing a separate styling system.
- Preserve keyboard navigation, visible focus states, semantic headings and descriptive labels.
- Keep mobile layouts usable at 360px–390px widths and verify desktop layouts do not introduce overflow.
- Repository and portfolio copy may be Portuguese or English according to `src/data/i18n.ts`; published article titles should remain in their original language.
- Before editing Next.js behavior or upgrading dependencies, consult the relevant documentation under `node_modules/next/dist/docs/` for the installed Next.js version.

## Validation

Run the smallest relevant checks, then the full checks for broader changes:

```powershell
npm run lint
npm run build
```

For static-export changes, verify that `out/`, `out/CNAME` and `out/.nojekyll` are generated when applicable.

## GitHub Pages

- Do not add a `basePath`; the custom domain is `diegocs.dev`.
- Keep `public/CNAME` and `public/.nojekyll` in the repository.
- `next.config.mjs` must keep static export and unoptimized images.
- The deployment workflow must publish `./out`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes - APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
