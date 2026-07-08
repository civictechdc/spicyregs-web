# spicyregs-web

Landing page for **SpicyRegs** — an open-source Civic Tech DC project for searching,
analyzing, and understanding federal regulatory dockets and public comments — and its
build event, **Civic Hack DC: Part 2 — Making public comments count** (September 12, 2026).

Built with [Astro](https://astro.build). It's a static marketing site that ships **zero
JavaScript**: every call-to-action is a `mailto:` link and section scrolling is pure CSS.

## Develop

```sh
npm install
npm run dev      # local dev server at http://localhost:4321/spicyregs-web/
npm run build    # static build to ./dist
npm run preview  # serve the built ./dist
```

> The site is configured with `base: '/spicyregs-web'` for GitHub Pages, so
> local URLs are served under `/spicyregs-web/`.

## Deploy

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds with the
official [`withastro/action`](https://github.com/withastro/action) and publishes
to **GitHub Pages** → https://civictechdc.github.io/spicyregs-web/

Pages source must be set to **GitHub Actions** (Settings → Pages).

If a custom domain is added later, set `site` to that domain and change `base`
back to `'/'` in `astro.config.mjs`.

## Structure

```
src/
  consts.ts              # event date, contact email, mail-subject links
  styles/tokens.css      # SpicyRegs design tokens (color, type, spacing, effects, base)
  layouts/Layout.astro   # <head>, fonts, global page + responsive styles
  components/
    Button.astro         # primary/secondary/ghost/danger · sm/md/lg · fullWidth
    Badge.astro          # status/label pill
    Icon.astro           # inlined Lucide stroke icons (no CDN)
    Nav / Hero / WhyItMatters / WhatIsSpicyRegs /
    Hackathon / ProductOwners / GetInvolved / Footer
  pages/index.astro      # composes the sections
public/
  favicon.svg
```

## Design system

Colors, typography, spacing, and effects come from the SpicyRegs design system and live in
`src/styles/tokens.css`. `Button`, `Badge`, and `Icon` reproduce the corresponding design
system primitives as native Astro components.

## Notes for production

- **Fonts** load from Google Fonts (Libre Franklin + IBM Plex Mono) with full system
  fallback stacks. For CDN-blocked networks (common on gov networks), self-host them as
  woff2 `@font-face` and update the `@import` at the top of `src/styles/tokens.css`.
- **Icons** use a curated inlined subset of [Lucide](https://lucide.dev); add glyphs to the
  `PATHS` map in `Icon.astro`.
- Event date, contact email, and CTA subjects are centralized in `src/consts.ts`.
