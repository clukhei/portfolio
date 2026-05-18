---
layout: blog
title: Code library
description: Centralised code repository powering reusable components across government digital services.
category: Components
image: /images/code-library.png
prevTitle: Empower designers to ship code
prevLink: /portfolio/empower-designers
nextTitle: Storybook
nextLink: /portfolio/storybook
---

## What it is

The code library is built on web components with design tokens (semantic and primitive) embedded directly in each component. These tokens also power the Tailwind CSS class output, giving teams a single source of truth from component internals to utility classes.

## The why

The problem started with teams running different tech stacks. I initially built a React library, but that proved unsustainable in the long run. Supporting multiple frameworks meant drift between each stack and too much maintenance overhead.

There was also the problem of developers overriding styles. Because the React library rendered in the light DOM, CSS specificity made it easy for anyone to break component styles.

I found web components. Shadow DOM meant strict internal CSS that developers cannot easily override. It also meant framework-agnostic delivery: one library, every stack.

## Tailwind support

Tailwind integration came earlier this year to improve developer experience. I also received recurring requests for a way to apply design tokens without writing custom CSS. The utility layer solved both.

## The AI effect

Thanks to AI, the knowledge gap in web components among most developers has closed to near zero. It also made prototyping for designers fast. No framework setup is needed. Their prototype output can be a single HTML file, passed directly to developers for integration by the AI.
