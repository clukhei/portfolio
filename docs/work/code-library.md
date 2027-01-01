---
layout: blog
title: Code library
description: Centralised code repository powering reusable components across government digital services.
category: Components
image: /images/code-library.png
prevTitle: Architecting agent skills in an ambiguous domain
prevLink: /work/empower-designers
nextTitle: Storybook
nextLink: /work/storybook
---

<div class="sgds:flex sgds:items-center sgds:gap-xs sgds:mb-layout-sm">
  <img src="../assets/github.svg" alt="GitHub" width="16" height="16" />
  <sgds-link tone="neutral"><a href="https://github.com/GovTechSG/sgds-web-component" target="_blank">View repository</a></sgds-link>
</div>

## The problem

Teams across Singapore government agencies run different tech stacks — React, Vue, Angular, and plain HTML. I initially built a React component library, but that proved unsustainable. Supporting multiple frameworks meant drift between each stack, duplicated maintenance, and no single source of truth.

There was also a CSS specificity problem. React library components rendered in the light DOM, which made it trivial for developers to override and break component styles with a single line of CSS. For a design system serving dozens of agencies, that meant inconsistent experiences across government services.

## The decision: web components

Web components solved both issues. Shadow DOM enforced strict internal CSS that developers could not accidentally override, and the platform-native custom element API meant one library could serve every framework.

But web components alone were not enough. The library needed a design token architecture that threaded through every layer: primitive tokens at the root, semantic mappings for day and night themes, and a utility class layer for rapid prototyping. Each component embeds these tokens directly, so a change at the token level propagates consistently across all 46 components.

## Tailwind integration

In early 2026, I received recurring requests from developers who wanted to use design tokens without writing custom CSS. The gap was clear: our tokens were powerful but locked behind `var(--sgds-*)` syntax that required knowledge of the token naming scheme.

I mapped every semantic token to Tailwind v4 utility classes under an `sgds:` prefix — `sgds:bg-default`, `sgds:text-body-default`, `sgds:gap-md` — giving developers the token-based consistency of the design system with the speed of utility-first CSS. The mapping is generated from the same token source, so it cannot drift from the components.

## Multi-bundle build strategy

The build outputs multiple formats to serve different consumption patterns: ESM with preserved modules for tree-shaking (import only the components you need), UMD bundles for CDN usage, and separate React wrapper builds with an opt-in SSR path. A Rolldown-based pipeline handles all of this, with bundle visualisation to catch size regressions early.

## The AI effect

AI has closed the knowledge gap in web components. Developers unfamiliar with the custom elements API can now be productive immediately. It also unlocked a new workflow for designers: their prototype output is a single HTML file using SGDS components and utility classes, which can be passed directly to developers for integration without a framework setup step.
