# Prabhat Kumar — Developer Portfolio

A fast, zero-framework personal portfolio built with **semantic HTML5, modern CSS3, and Vanilla JavaScript** featuring an Obsidian Bento layout, Linear-style border-tracing spotlight glow, interactive project case studies, a `Ctrl+K` command palette, and environment-based link/key injection for static hosting.

## Features

- **Zero-Framework Speed:** Pure HTML5, CSS3, and Vanilla JS with no runtime dependencies.
- **Bento Grid & Border Spotlight:** Responsive dark/light theme (`localStorage`), interactive `prabhat.config.ts` / `activity.log` widget, and real-time IST clock.
- **Project Showcase & Case Studies:** Category filtering (`All`, `AI / ML & GenAI`, `Full-Stack`, `Frontend / JS`), custom SaaS UI previews, and native `<dialog>` case-study modals.
- **Recruiter Command Palette (`Ctrl+K` / `Cmd+K`):** Keyboard-navigable quick jump and actions.
- **Environment Variable Support:** `.env` locally and hosting environment variables on Vercel/Netlify via `node build.mjs` (`.env` and generated `js/env.js` are gitignored).

## Local Development

1. Copy `.env.example` to `.env` and fill in your URLs / Web3Forms key:
   ```bash
   cp .env.example .env
   ```
2. Generate `js/env.js`:
   ```bash
   node build.mjs
   ```
3. Serve the directory with any static file server:
   ```bash
   python -m http.server 4173
   ```

## Deploying (Vercel / Netlify / Cloudflare Pages)

- **Build Command:** `npm run build` (runs `node build.mjs`)
- **Output Directory:** `.`
- **Environment Variables:** Add the keys from `.env.example` in your hosting dashboard.
