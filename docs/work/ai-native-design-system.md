---
layout: blog
title: Building AI-native design system
description: Exploring how AI can augment design system workflows, from component generation to automated accessibility checks.
category: Artificial Intelligence
image: /images/ai-native-design-system.jpg
nextTitle: Architecting agent skills in an ambiguous domain
nextLink: /work/empower-designers
---

<div class="sgds:flex sgds:items-center sgds:gap-xs sgds:mb-layout-sm">
  <img src="../assets/github.svg" alt="GitHub" width="16" height="16" />
  <sgds-link tone="neutral"><a href="https://github.com/GovTechSG/sgds-web-component/tree/master/skills" target="_blank">View skills</a></sgds-link>
</div>

## The why

Our department had a designer crunch. The question was whether AI could help designers prototype faster and more accurately within our design system — and I volunteered to find out. I came in with little AI knowledge. But a meeting I stumbled into changed everything, introducing me to agent skills and setting the direction for everything that followed.

The idea was straightforward: take everything in the design system and transform it into something an AI agent could actually use. Foundations, colours, spacing, design tokens, component APIs, CSS class tokens, usage patterns — all of it. The goal was simple. Cut the time designers and developers spend learning the system, so they can spend it building.

## The how

I started with component APIs and CSS tokens, providing markdown files on foundations and component specs. Our system designer stepped in to fill out the usage guides. The results were functional but visually flat. Layout was inconsistent, visual hierarchy was weak, and spacing felt arbitrary. Something was missing. The insight came when I noticed the agent performed best with templates and blocks, deterministic HTML structures it could copy reliably rather than reason about from scratch. That became the turning point. Blocks, patterns, and full-page templates were the most reliable path to accurate output. I built them, hosted them on GitHub, and pointed the agents directly at the source.

## The outcome

Using agent skills was a good move, especially when Figma MCP was not permitted for security reasons. New ways of working are now possible:

- Designers can prototype designs that follow the design system, replacing manual drag and drop. No need to ponder which spacings to use.
- Developers need not go back and forth with documentation and can integrate smoothly with agentic workflows.

The true testament: the portal site of the design system was delivered by designers.

