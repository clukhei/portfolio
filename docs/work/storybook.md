---
layout: blog
title: Storybook
description: Interactive component documentation and testing environment for the SGDS web component library.
category: Documentation
image: /images/storybook.png
prevTitle: Code library
prevLink: /work/code-library
nextTitle: Software testing
nextLink: /work/software-testing
---

<div class="sgds:flex sgds:items-center sgds:gap-xs sgds:mb-layout-sm">
  <sgds-link tone="neutral"><a href="https://webcomponent.designsystem.tech.gov.sg/" target="_blank">View the Storybook</a></sgds-link>
</div>

## The problem

I learnt this the hard way in the first year building a React component library. Every time I added a prop or changed a default, I had to manually update Storybook documentation — prop tables, descriptions, type annotations. The backtracking was constant. Definitions would drift from the source code within weeks, and I would not notice until a developer reported that the docs were wrong.

For a library used across government agencies, inaccurate documentation erodes trust. If a developer cannot trust the prop table, they inspect the source code directly, which defeats the purpose of having documentation at all.

## The discovery: write once at the source

Researching other component libraries, I kept noticing JSDoc annotations in the source code. I did not initially know what they were for, but that turned out to be the answer.

The approach is simple: API definitions live directly in the source code as JSDoc annotations on each property, method, event, slot, and CSS custom property. A custom elements manifest analyser consolidates these annotations into a structured JSON manifest, which Storybook then consumes to generate prop tables, event documentation, and slot descriptions automatically.

The developer experience improvement was immediate. There is no separate documentation pass. When a developer adds a new property with its JSDoc, the documentation updates on the next build. When they rename a property, the old documentation disappears. The source code is the single source of truth.

## Docs mode versus canvas mode

I explored both documentation approaches. Canvas mode gives users an interactive playground to manipulate component props in real time. Docs mode provides space to explain component usage in context — when to use which variant, how to compose components together, and what accessibility considerations apply.

I went primarily with docs mode because a design system needs more than a prop playground. Developers need to understand the intent behind design decisions, not just the available options. I kept canvas mode for basic stories so users can still explore components interactively.

## Template architecture

The story architecture uses a template-based concatenation pattern. A `basic.js` file exports a reusable `Template` function and default args. Additional story variants reuse that template with different args rather than creating entirely new render functions. A build script concatenates these files into the final story modules.

This keeps simple variations — a fluid button, an outlined badge — as one-line overrides rather than duplicated templates. It also means every story variant is visually consistent, because they all share the same underlying render logic.
