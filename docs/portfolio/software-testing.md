---
layout: blog
title: Software testing
description: Visual regression, accessibility audits, and unit testing for web components.
category: Testing
image: /images/testing.jpg
prevTitle: Storybook
prevLink: /portfolio/storybook
nextTitle: T. brucei parasite cell movement with Pretext library
nextLink: /portfolio/tbrucei-cell-movement
---

## The why

From day one as a new joiner, testing was my biggest non-negotiable. A component library was expected to have over 40 components, and there will come a time when a developer forgets and asks "who wrote this code?" Delete it, and something breaks. I needed the confidence to maintain 40 components and not create legacy code from day one when I had the chance.

## Unit testing

I started with component unit testing. It covered the logic layer and gave me confidence that each component behaved as defined. As adoption grew, feature requests came in. Unit tests caught logic regressions, but CSS changes causing visual shifts could not be detected.

## Visual regression with Chromatic

I introduced Chromatic in end 2025. As a Storybook user, it was the most natural choice. It captures visual snapshots of every component state and flags any pixel-level change before it reaches production. It was a life saver: 12.5 hours of manual review saved.

## Accessibility testing

Since early May 2026, I have covered accessibility testing with chai-a11y-axe-core to ensure our components are fully accessible.
