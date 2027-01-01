---
layout: blog
title: Server-side rendering and web performance
description: Solving CLS, hydration mismatches, and framework compatibility for web components in production SSR environments.
category: Web Performance
image: /images/code-library.png
prevTitle: Software testing
prevLink: /work/software-testing
nextTitle: API design and developer experience
nextLink: /work/api-design
---

<div class="sgds:flex sgds:items-center sgds:gap-xs sgds:mb-layout-sm">
  <sgds-link tone="neutral"><a href="https://designsystem.tech.gov.sg/stories/how-sgds-achieved-zero-layout-shift-with-ssr" target="_blank">Read the full article</a></sgds-link>
</div>

## The problem

SGDS web components caused a Cumulative Layout Shift of 0.23 in Next.js applications — a severe score that meant visible layout jumps on every page load. The browser would render empty custom element shells, then Lit would upgrade them with shadow DOM, causing content to snap into place. For government services where trust and professionalism matter, a janky first load was unacceptable.

The existing solution from the Lit team (`@lit-labs/nextjs`) required consumers to add a webpack plugin that monkey-patched `React.createElement` globally. It only worked with webpack (not Turbopack), was experimental, and forced every consumer to modify their build config.

## The investigation

I started by understanding the root cause: Declarative Shadow DOM (DSD) is the web platform feature that lets shadow DOM render on the server. When a web component's shadow DOM is serialised as DSD in the initial HTML response, the browser can paint it immediately — no JavaScript upgrade step, no layout shift.

The challenge was making this work automatically for consumers. I explored several approaches:

**Conditional exports (tried, rejected):** I initially used Node.js conditional exports to automatically route server-side imports to SSR-aware wrappers. This worked technically, but it forced ALL Node.js consumers into SSR — including those running tests, CI scripts, or intentionally using CSR-only mode. SSR should be an intentional choice, not an implicit side-effect of the runtime environment.

**Baked-in SSR (tried, rejected):** Embedding SSR initialisation directly in the React wrappers meant every consumer paid the cost. CI environments would crash when SSR peer dependencies were missing. Test runners that do not need DSD would fail unexpectedly.

## The solution: opt-in SSR plugin

I built `withSgdsNextSSR()`, a one-line Next.js config plugin that makes SSR opt-in:

```js
// next.config.mjs
import { withSgdsNextSSR } from '@govtechsg/sgds-web-component/react/ssr';
export default withSgdsNextSSR({ reactStrictMode: true });
```

Under the hood, the plugin adds resolve aliases that redirect `react` imports to `react-ssr` wrappers at build time. The SSR wrappers import an `_ssr-init` module that patches React's JSX functions for DSD rendering. Without the plugin, the standard wrappers load — no SSR overhead, no extra dependencies.

Getting the aliasing right required handling webpack and Turbopack differently. Webpack uses prefix matching by default, so an alias for `react` would catch `react/ssr` and mangle it. The fix was a `$` suffix for exact barrel matching. Turbopack performs exact matching by default, so it worked without the suffix.

## Hydration debugging

The hardest bugs were hydration mismatches — cases where the server-rendered HTML structure differed from the client's first render. The most insidious case was responsive navigation components.

Components like `sgds-mainnav-dropdown` used JavaScript (`window.innerWidth`) to switch between completely different mobile and desktop templates. On the server, `window` does not exist. I tried every guard pattern — `typeof window`, `isServer`, `try/catch` — and each one produced wrong defaults that caused hydration mismatch on the client.

The key insight: **any approach that uses JavaScript to choose between different template structures is fundamentally incompatible with SSR**, because the server cannot know the viewport width. I rewrote responsive components to use a single template with CSS media queries for visual switching. JavaScript breakpoint detection remained only for behavioural differences like click handler dispatching, never for template selection.

## CSP nonce injection

Government services often use Content Security Policies that block inline styles without a nonce. Lit's SSR renderer injects inline `<style>` tags inside shadow DOM, which CSP blocks by default.

I patched Lit's `LitElementRenderer.renderShadow()` to inject a configurable nonce into every SSR-rendered style tag. The implementation uses a bare `require()` in a raw JavaScript file — necessary because ESM dynamic imports are asynchronous, but the renderer is synchronous. I also submitted an upstream proposal to the Lit team to support this natively.

## The outcome

CLS dropped from 0.23 to 0. The SSR path is opt-in, the peer dependencies are optional, and the existing CSR consumers are unaffected. The solution works with both webpack and Turbopack, and it handles CSP nonces for government security requirements.
