<script setup>
import { useRouter, withBase } from "vitepress";
import { transitionState } from "./transition";

const router = useRouter();

function handleCardClick(event, href) {
  event.preventDefault();
  event.stopPropagation();

  const card = event.currentTarget;
  const img = card.querySelector('img[slot="image"]');
  const title = card.querySelector('span[slot="title"]');
  const description = card.querySelector('span[slot="description"]');
  const badge = card.querySelector("sgds-badge");

  if (img) {
    const imgRect = img.getBoundingClientRect();
    transitionState.cardImageRect = {
      top: imgRect.top,
      left: imgRect.left,
      width: imgRect.width,
      height: imgRect.height,
    };
    transitionState.image = img.src;
  }

  if (title) {
    const titleRect = title.getBoundingClientRect();
    transitionState.cardTitleRect = {
      top: titleRect.top,
      left: titleRect.left,
      width: titleRect.width,
      height: titleRect.height,
    };
    transitionState.title = title.textContent || "";
  }

  if (description) {
    const descRect = description.getBoundingClientRect();
    transitionState.cardDescRect = {
      top: descRect.top,
      left: descRect.left,
      width: descRect.width,
      height: descRect.height,
    };
    transitionState.description = description.textContent || "";
  }

  if (badge) {
    const badgeRect = badge.getBoundingClientRect();
    transitionState.cardCategoryRect = {
      top: badgeRect.top,
      left: badgeRect.left,
      width: badgeRect.width,
      height: badgeRect.height,
    };
    transitionState.category = badge.textContent || "";
  }

  transitionState.active = true;
  router.go(withBase(href));
}
</script>

<template>
  <section class="sgds:bg-default sgds:py-layout-md">
    <div class="sgds-container">
      <h2 id="work" class="sgds:text-heading-xl sgds:font-bold sgds:leading-xl sgds:tracking-tight sgds:text-heading-default sgds:mb-layout-sm">Work</h2>
      <!-- Design Systems -->
      <h3 class="sgds:text-heading-lg sgds:font-bold sgds:leading-lg sgds:tracking-tight sgds:text-heading-default sgds:mb-xl">Design Systems</h3>
      <div class="sgds-grid sgds:items-stretch sgds:mb-layout-md">
        <div class="sgds-col-4 sgds-col-md-4 sgds-col-lg-4 sgds:flex sgds:flex-col">
          <sgds-image-card stretchedLink hideBorder noPadding class="sgds:h-full" @click.capture.prevent.stop="handleCardClick($event, '/work/ai-native-design-system')">
            <img slot="image" alt="Building AI-native design system" :src="withBase('/images/ai-native-design-system.jpg')" style="height: 225px; object-fit: cover;" />
            <sgds-badge slot="image-badge" variant="neutral">Artificial Intelligence</sgds-badge>
            <span slot="title">Building AI-native design system</span>
            <span slot="description">Exploring how AI can augment design system workflows, from component generation to automated accessibility checks.</span>
            <sgds-link slot="footer"><a href="/work/ai-native-design-system">View details <sgds-icon name="arrow-right"></sgds-icon></a></sgds-link>
          </sgds-image-card>
        </div>

        <div class="sgds-col-4 sgds-col-md-4 sgds-col-lg-4 sgds:flex sgds:flex-col">
          <sgds-image-card stretchedLink hideBorder noPadding class="sgds:h-full" @click.capture.prevent.stop="handleCardClick($event, '/work/empower-designers')">
            <img slot="image" alt="Empower designers to ship code" :src="withBase('/images/design-system-portal.png')" style="height: 225px; object-fit: cover;" />
            <sgds-badge slot="image-badge" variant="neutral">Designer Experience</sgds-badge>
            <span slot="title">Empower designers to ship code</span>
            <span slot="description">Central hub for design guidelines, tokens, and component usage documentation for Singapore government digital services.</span>
            <sgds-link slot="footer"><a href="/work/empower-designers">View details <sgds-icon name="arrow-right"></sgds-icon></a></sgds-link>
          </sgds-image-card>
        </div>

        <div class="sgds-col-4 sgds-col-md-4 sgds-col-lg-4 sgds:flex sgds:flex-col">
          <sgds-image-card stretchedLink hideBorder noPadding class="sgds:h-full" @click.capture.prevent.stop="handleCardClick($event, '/work/code-library')">
            <img slot="image" alt="Code Library" :src="withBase('/images/code-library.png')" style="height: 225px; object-fit: cover;" />
            <sgds-badge slot="image-badge" variant="neutral">Components</sgds-badge>
            <span slot="title">Code Library</span>
            <span slot="description">Centralised code repository powering reusable components across government digital services.</span>
            <sgds-link slot="footer"><a href="/work/code-library">View details <sgds-icon name="arrow-right"></sgds-icon></a></sgds-link>
          </sgds-image-card>
        </div>

        <div class="sgds-col-4 sgds-col-md-4 sgds-col-lg-4 sgds:flex sgds:flex-col">
          <sgds-image-card stretchedLink hideBorder noPadding class="sgds:h-full" @click.capture.prevent.stop="handleCardClick($event, '/work/storybook')">
            <img slot="image" alt="Storybook" :src="withBase('/images/storybook.png')" style="height: 225px; object-fit: cover;" />
            <sgds-badge slot="image-badge" variant="neutral">Documentation</sgds-badge>
            <span slot="title">Storybook</span>
            <span slot="description">Interactive component documentation and testing environment for the SGDS web component library.</span>
            <sgds-link slot="footer"><a href="/work/storybook">View details <sgds-icon name="arrow-right"></sgds-icon></a></sgds-link>
          </sgds-image-card>
        </div>

        <div class="sgds-col-4 sgds-col-md-4 sgds-col-lg-4 sgds:flex sgds:flex-col">
          <sgds-image-card stretchedLink hideBorder noPadding class="sgds:h-full" @click.capture.prevent.stop="handleCardClick($event, '/work/software-testing')">
            <img slot="image" alt="Software testing" :src="withBase('/images/testing.jpg')" style="height: 225px; object-fit: cover;" />
            <sgds-badge slot="image-badge" variant="neutral">Quality Assurance</sgds-badge>
            <span slot="title">Software testing</span>
            <span slot="description">Visual regression, accessibility audits, and unit testing for web components.</span>
            <sgds-link slot="footer"><a href="/work/software-testing">View details <sgds-icon name="arrow-right"></sgds-icon></a></sgds-link>
          </sgds-image-card>
        </div>
      </div>

      <!-- Creative Exploration -->
      <h3 class="sgds:text-heading-lg sgds:font-bold sgds:leading-lg sgds:tracking-tight sgds:text-heading-default sgds:mb-xl">Creative Exploration</h3>
      <div class="sgds-grid sgds:items-stretch">
        <div class="sgds-col-4 sgds-col-md-4 sgds-col-lg-4 sgds:flex sgds:flex-col">
          <sgds-image-card stretchedLink hideBorder noPadding class="sgds:h-full" @click.capture.prevent.stop="handleCardClick($event, '/work/tbrucei-cell-movement')">
            <img slot="image" alt="T. brucei parasite cell movement" :src="withBase('/images/tbrucei-cell-movement.png')" style="height: 225px; object-fit: cover;" />
            <sgds-badge slot="image-badge" variant="neutral">Creative Exploration</sgds-badge>
            <span slot="title">T. brucei Parasite Cell Movement with Pretext Library</span>
            <span slot="description">Visualising and analysing Trypanosoma brucei cell motility patterns using the Pretext data processing library.</span>
            <sgds-link slot="footer"><a href="/work/tbrucei-cell-movement">View details <sgds-icon name="arrow-right"></sgds-icon></a></sgds-link>
          </sgds-image-card>
        </div>
      </div>
    </div>
  </section>

  <section class="sgds:bg-default sgds:py-layout-md">
    <div class="sgds-container">
      <h2 id="contact" class="sgds:text-heading-xl sgds:font-bold sgds:leading-xl sgds:tracking-tight sgds:text-heading-default sgds:mb-xl">Contact</h2>
      <div class="sgds:flex sgds:gap-md sgds:items-center">
        <sgds-link tone="neutral"><a href="https://www.linkedin.com/in/lu-khei-chong-709544b6" rel="noopener" style="display: inline-flex;"><sgds-icon name="linkedin" size="xl" style="pointer-events: none;"></sgds-icon></a></sgds-link>
        <sgds-link tone="neutral"><a href="https://medium.com/@clukhei" rel="noopener" style="display: inline-flex;"><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="currentColor" style="pointer-events: none;"><path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z"/></svg></a></sgds-link>
      </div>
    </div>
  </section>
</template>
