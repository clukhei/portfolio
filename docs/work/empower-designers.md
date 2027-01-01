---
layout: blog
title: Architecting agent skills in an ambiguous domain
description: Structuring AI agent knowledge for a design system in under three months — from one monolithic skill to a modular architecture serving designers and developers.
category: AI Architecture
image: /images/design-system-portal.png
prevTitle: Building AI-native design system
prevLink: /work/ai-native-design-system
nextTitle: Code library
nextLink: /work/code-library
---

<div class="sgds:flex sgds:items-center sgds:gap-xs sgds:mb-layout-sm">
  <img src="../assets/github.svg" alt="GitHub" width="16" height="16" />
  <sgds-link tone="neutral"><a href="https://github.com/GovTechSG/sgds-web-component/tree/master/skills" target="_blank">View skills</a></sgds-link>
</div>

## The problem

In early March 2026, I started building agent skills for the Singapore Government Design System. There was no precedent for this. No other design system had structured its knowledge for AI consumption. The question was not just what to teach the agent, but how to structure the knowledge so it could be reliably retrieved, composed, and applied.

I had no AI background. I did not know what a "skill" should contain, how granular it should be, or how to organise dozens of interconnected topics — components, utilities, tokens, layout patterns, theming — into something an agent could navigate.

## Why skills were necessary

Unlike industry UI libraries such as Material UI or Shadcn, SGDS has a very small share of training data. When you ask an AI agent to build a form with Material UI, it already knows the components, the props, and the patterns from the volume of public code it was trained on. Ask it to build a form with SGDS, and it hallucinates — inventing prop names that do not exist, using Bootstrap class conventions from the previous version, or mixing in patterns from other design systems entirely.

That was the key realisation: **the limiting factor was not the design system's capability — it was the information the agent had about SGDS.** The components, tokens, and patterns were all there. The agent simply did not know about them. Once I reframed the problem from "how do we make AI smarter" to "how do we give AI the right context," the path forward was clear.

Skills compensated for this knowledge gap. By providing explicit context about the design system — its components, tokens, naming conventions, and composition patterns — I gave agents the information they could not have learned from training data alone.

## Why skills over MCP

The organisation had not approved MCP (Model Context Protocol) servers for security reasons, which ruled out tool-based integrations like Figma MCP. But there was a deeper reason to choose skills: they are agent-agnostic. Skills are plain markdown files hosted in a Git repository. Any AI agent that can read files — Claude Code, Cursor, Copilot, or a future tool that does not exist yet — can consume them without custom integration. There is no server to maintain, no API to authenticate against, and no vendor lock-in. The same skill files work across every agent and every team, regardless of which tool they adopt.

## Phase 1: one big skill (March 2026)

I started with the simplest approach: put everything in one place. The initial skill was a single large markdown file covering setup, components, utilities, and patterns. It worked for simple queries, but the agent struggled with complex tasks. Too much context meant the agent would hallucinate details from one component into another, or miss relevant information buried deep in the file.

Within the first week, I was already refactoring — rearranging file structures, reducing bloat, and splitting content into separate concerns. The commit history from that period tells the story: `rearrange skills to root folder`, `reduce bloat`, `refine setup skills`, all within days of each other.

## Phase 2: one skill per component (April 2026)

The pendulum swung the other way. I tried maximum granularity — a separate skill for every component. `sgds-components-button`, `sgds-components-accordion`, each with its own API tables, HTML snippets, and usage guides. At one point, I had individual markdown files for 40+ components, each containing full prop tables, event lists, slot documentation, and inline code examples.

This was too granular. The agent now had precise information for each component, but lost the ability to compose. A developer asking "build me a form with inputs, checkboxes, and a submit button" required the agent to stitch together three separate skills with no shared context about how form components interact. The skills were accurate in isolation but useless in combination.

## Phase 3: the consolidation insight (late April 2026)

The breakthrough came when I ran evaluations — structured tests comparing skill performance with and without certain content. I discovered that the agent did not need API tables or prop-level documentation in the skills at all. That information was already in the source code (via JSDoc) and the custom elements manifest. Duplicating it in skills just created drift and noise.

What the agent actually needed was usage guidance: when to use which component, how components compose together, and what patterns to follow. I stripped out all API docs and HTML snippets from the component references in a single commit, keeping only the guidance content. The skills got smaller but more effective.

## Phase 4: domain-driven architecture (May 2026)

I landed on a structure that mirrors how developers and designers actually think about a design system — not by individual component, but by domain:

- **sgds-workflow** — the entry point. Maps all other skills and determines which path to take.
- **sgds-getting-started** — setup: fonts, CSS imports, component registration, app layout
- **sgds-components** — all 46 components in one skill, with per-component reference files for depth
- **sgds-utilities** — foundational styles: grid, spacing, colours, typography
- **sgds-forms** — cross-cutting: validation, constraint API, FormData
- **sgds-theming** — visual customisation: brand colours, day/night mode, density
- **sgds-blocks, sgds-patterns, sgds-templates** — increasing levels of composition, from UI fragments to full page layouts
- **sgds-writing** — content style guide for UI copy
- **sgds-data-visualisation** — charts and dashboards with ECharts

The naming convention was deliberate. Every skill uses the `sgds-` prefix for discoverability. Each has a routing SKILL.md that decides whether to handle the request directly or delegate to a reference file. Reference files provide depth without bloating the routing layer.

## What I learned about structuring knowledge for AI

The hardest part was not writing the content — it was deciding the boundaries. Too coarse and the agent drowns in irrelevant context. Too fine and it cannot compose. The right granularity mirrors the mental model of the user, not the structure of the codebase.

Three principles emerged:

1. **Do not duplicate what the code already knows.** API docs belong in JSDoc, not in skills. Skills should teach intent and composition.
2. **Structure by task, not by artifact.** Developers think "I need a form" not "I need sgds-input + sgds-checkbox + sgds-button". Skills should match that mental model.
3. **AI is probabilistic — make what you can deterministic.** You cannot expect the same prompt to produce the same output 100% of the time. Areas that can be deterministic — scripts, templates, blocks — should be. The agent produces more reliable output when given a concrete HTML block to copy and adapt than when asked to reason about layout from first principles.

A broader takeaway: humans are still the brain, the source of inspiration and direction. AI is a tool. Things do not magically work the way we want unless someone is behind it to direct it. The more variety of blocks, templates, and patterns you give it, the wider the categories of application the agents can cover.

The <a href="https://v3.designsystem.tech.gov.sg/" target="_blank">design system portal site</a> was built entirely by a designer using these skills — the strongest validation that the architecture works.
