# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal portfolio site built with VitePress (Vue 3-based static site generator) using a fully custom theme (no default VitePress layout).

## Commands

- `npm run dev` — start dev server
- `npm run build` — production build
- `npm run preview` — preview production build locally

## Architecture

- **`docs/`** — VitePress content root; pages are `.md` files processed as Vue SFCs
- **`docs/.vitepress/config.mts`** — VitePress + Vite configuration
- **`docs/.vitepress/theme/`** — Custom theme (overrides default VitePress theme entirely)
  - `index.ts` — theme entry; exports the Layout component
  - `Layout.vue` — root layout that renders `<Content />` on a blank canvas

## Key Dependencies

- **@govtechsg/sgds-web-component** — Singapore Government Design System web components (custom elements prefixed `sgds-`)
- **GSAP** — animation library
- **Vue 3** — used within VitePress for components and interactivity

## Preferences

- Use SGDS (`@govtechsg/sgds-web-component`) as the preferred UI library.

## Notes

- Custom elements starting with `sgds-` are registered via Vue's `isCustomElement` compiler option in config — no additional registration needed.
- SGDS web components are bundled for SSR via `vite.ssr.noExternal` to avoid hydration issues.
- The theme is fully custom — there is no VitePress default nav, sidebar, or footer.
