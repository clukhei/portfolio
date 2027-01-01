---
layout: blog
title: API design and developer experience
description: Naming conventions, breaking change strategy, and security-driven API decisions for a 46-component design system.
category: Developer Experience
image: /images/code-library.png
prevTitle: Server-side rendering and web performance
prevLink: /work/ssr-web-performance
nextTitle: T. brucei parasite cell movement with Pretext library
nextLink: /work/tbrucei-cell-movement
---

<div class="sgds:flex sgds:items-center sgds:gap-xs sgds:mb-layout-sm">
  <img src="../assets/github.svg" alt="GitHub" width="16" height="16" />
  <sgds-link tone="neutral"><a href="https://github.com/GovTechSG/sgds-web-component/tree/master/contributing/architecture-decision-record" target="_blank">View architecture decision records</a></sgds-link>
</div>

## The problem

A design system is an API. Every property name, event, slot, and CSS custom property is a public contract. Get a name wrong and you either live with it forever or break every consumer when you fix it. With 46 components used across government agencies, the cost of an inconsistent or insecure API decision compounds fast.

I do not design visual interfaces for this library. I design the developer-facing API — how components are named, how they communicate, how they handle breaking changes, and how they stay secure. Each decision is documented as an Architecture Decision Record (ADR) so future contributors understand the reasoning, not just the outcome.

## Naming conventions as design decisions

Naming may seem trivial, but inconsistent naming is the most common source of developer frustration with component libraries. I worked with our designer to establish strict conventions:

- **Events** use an `sgds-` prefix for public events (`sgds-change`, `sgds-show`) and `i-sgds-` for internal events that should not be used by consumers. The prefix makes it immediately clear which events are part of the stable API.
- **Boolean properties** default to `false` and use `is`, `has`, or `can` prefixes — never negative names like `isNotEnabled`. This avoids double negatives in templates (`!isNotEnabled`).
- **CSS custom properties** follow a strict hierarchy: `--componentname-subcomponentname-element-state-property`. This tells developers exactly what they are overriding without reading the source.
- **Slots** use concise, kebab-case names without the component prefix — `header` not `accordion-header` — because the component context is already provided by the parent element.

These conventions are documented in a code conventions file that every contributor follows, enforced through code review.

## Security-driven API deprecation

A security scan in September 2026 identified that components rendering internal `<a>` elements from `href` properties were vulnerable to `javascript:` URL XSS. I mitigated this immediately with a `sanitizeHref()` utility, but the deeper problem was structural: components that own the `<a>` element create a persistent XSS surface.

I audited every component and found two patterns in the codebase. Some components (like `sgds-link` and `sgds-breadcrumb-item`) already used a safer pattern where the consumer provides the `<a>` via a slot. Others (like `sgds-button` and `sgds-footer`) owned the `<a>` internally.

The decision was to progressively deprecate component-owned `href` properties and migrate to consumer-slotted anchors. This shifts the XSS responsibility to the consumer's framework — React 19 and Angular block `javascript:` URLs automatically, and consumers using plain HTML are explicitly handling their own markup. The migration uses semantic versioning: deprecation warnings in one minor version, removal in the next major version. No surprise breakage.

## Breaking changes without breaking trust

The library has gone through two major version migrations (v1→v2, v2→v3). Each migration guide documents every breaking change with specific before/after code examples, mapping tables for renamed CSS properties, and the rationale behind each removal.

The principle is progressive deprecation: deprecated APIs continue to work with console warnings for at least one minor version cycle, giving consumers time to migrate. The migration guides are not changelogs — they explain what to change, how to change it, and why the change was made.

## Change events: aligning with platform behaviour

An early design decision that paid dividends: form component `sgds-change` events only fire from user interactions, never from programmatic property changes. This aligns with how native `<input>` elements behave and prevents infinite update loops when two-way binding frameworks (Vue's `v-model`, Angular's `[(ngModel)]`) set a value that triggers a change event that sets the value again.

This decision was documented as an ADR after I observed the loop in a Vue integration. The fix was simple in hindsight, but the ADR ensures every future form component follows the same rule without rediscovering the problem.

## What this work teaches

API design for a component library is a form of UX design — the users are developers, the interface is code, and the consequences of poor design are compounding maintenance burden and eroded trust. The skills are the same: empathy for the user, consistency across the system, and a clear migration path when change is necessary.
