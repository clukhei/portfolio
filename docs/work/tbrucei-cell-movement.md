---
layout: blog
title: T. brucei parasite cell movement with Pretext library
description: Visualising and analysing Trypanosoma brucei cell motility patterns using the Pretext data processing library.
category: Creative Exploration
image: /images/tbrucei-cell-movement.png
prevTitle: API design and developer experience
prevLink: /work/api-design
---

<div class="sgds:flex sgds:items-center sgds:gap-xs sgds:mb-layout-sm">
  <sgds-link tone="neutral"><a href="https://clukhei.github.io/trypansoma-brucei/" target="_blank">View the project</a></sgds-link>
</div>

## Introduction

When Cheng Lou released <a href="https://github.com/chenglou/pretext" target="_blank">Pretext</a>, a solution to a decade-long browser problem, I wanted to understand it hands-on. Coming from a research lab working on T. brucei, I was curious what would happen if both worlds collided. I coloured the parasite the way we stained them in the lab: GFP green for the cell membrane, DAPI blue for the nucleus and kinetoplast, and mCherry red for the flagellum. The flagellar motion follows the mathematical formula from published research papers, animating the parasite as it moves across text that repositions itself in response.
