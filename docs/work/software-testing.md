---
layout: blog
title: Software testing
description: Visual regression, accessibility audits, and unit testing for web components.
category: Quality Assurance
image: /images/testing.jpg
prevTitle: Storybook
prevLink: /work/storybook
nextTitle: Server-side rendering and web performance
nextLink: /work/ssr-web-performance
---

## The problem

From day one as a new joiner, testing was my biggest non-negotiable. The component library was expected to grow to over 40 components, and I knew from experience that untested code becomes legacy code fast. Without a testing strategy, every new feature would erode confidence in the existing ones. The question was not whether to test, but what kind of testing gave the most confidence per hour invested.

## Unit testing: test outcomes, not internals

I started with component unit testing using `@open-wc/testing`. An early mistake was testing class internals — checking that a property was set after a method call. The tests passed but were brittle and broke on every refactor. I shifted to testing DOM outcomes: given these attributes, assert the rendered HTML. This made the tests resilient to internal restructuring while still catching regressions.

Each component's test file covers attribute reflection, event emission, slot projection, accessibility attributes, and keyboard interaction. The tests run in real browsers (Chromium, Firefox) via Playwright, not jsdom, because Shadow DOM behaviour differs between simulated and real environments.

## Visual regression with Chromatic

Unit tests caught logic regressions, but CSS changes causing visual shifts went undetected. A padding change on one component could break the visual rhythm of a page, and no assertion would catch it.

I introduced Chromatic at the end of 2025. As a Storybook user, it was the most natural choice. It captures visual snapshots of every component state across every story and flags pixel-level differences before they reach production. The CI pipeline runs Chromatic on every pull request to master, and the diff review replaces what would otherwise be manual visual inspection. The measured impact: 12.5 hours of manual review saved per release cycle.

## Accessibility testing: zero tolerance

Since early May 2026, every component is tested against WCAG using an automated accessibility scanner. I set up 53 dedicated test pages — one per component — each exercising the component in its common configurations. The scanner runs in CI on every pull request with strict thresholds: zero tolerance on must-fix violations.

This catches issues like missing ARIA attributes, incorrect roles, and colour contrast failures before they ship. The scanner generates detailed reports with remediation links, so the fix is usually straightforward once a violation is flagged.

I wrote about the broader approach to accessibility engineering in <a href="https://designsystem.tech.gov.sg/stories/accessibility-from-an-engineering-perspective" target="_blank">Accessibility from an engineering perspective</a>.

## Cross-framework E2E testing

A web component library that works in isolation but breaks in frameworks is not a web component library. The E2E suite uses Playwright to test every component across seven integration targets: Next.js (both webpack and Turbopack), Nuxt, React, Vue, and Angular — each in development and production modes.

This catches framework-specific issues like SSR hydration mismatches, event binding differences, and build-time module resolution problems that unit tests cannot surface.

## What testing gives me

The layered strategy — unit tests for logic, Chromatic for visual fidelity, accessibility scans for compliance, and E2E for framework integration — means I can maintain 46 components, accept contributions, and ship releases with confidence. When something breaks, the failing layer tells me exactly what kind of breakage occurred and where to look.
