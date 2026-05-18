---
layout: blog
title: Storybook
description: Interactive component documentation and testing environment for the SGDS web component library.
category: Components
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

I learnt this the hard way in the first year building a React component library. I was tired of writing documentation in Storybook, backtracking to define every prop, and going back and forth with docs to make sure each definition was accurate. There had to be a better way.

## The discovery

Researching other repositories, I kept noticing JSDoc annotations scattered through the source code. I did not know what they were for, but that turned out to be the answer. The approach writes once at the point of creation: API definitions live directly in the source code as JSDoc annotations. A custom manifest analyser then consolidates everything into a single source of truth, which Storybook pulls from to generate API documentation automatically. The developer experience improvement was immediate. Definitions are captured where the work happens, so there is no backtracking, no separate documentation pass, no drift between code and docs.

## Docs mode and canvas mode

I explored both docs mode and canvas mode. I went primarily with docs mode because it gave a proper space to explain component usage in words. I kept canvas mode for the basic stories, so users can play around with components interactively.
