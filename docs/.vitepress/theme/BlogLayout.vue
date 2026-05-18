<script setup>
import { useData, useRouter, withBase } from "vitepress";
import { ref, onMounted, nextTick } from "vue";
import gsap from "gsap";
import { transitionState } from "./transition";

const { frontmatter } = useData();
const router = useRouter();

function handleNavClick(event, href) {
  event.preventDefault();
  transitionState.direction = "nav";
  transitionState.active = false;
  transitionState.cardImageRect = null;
  router.go(withBase(href));
}

const heroRef = ref(null);
const categoryRef = ref(null);
const titleRef = ref(null);
const descRef = ref(null);
const contentRef = ref(null);
const overlayRef = ref(null);
const pageRef = ref(null);
const isAnimating = ref(false);

onMounted(async () => {
  // Handle nav link transition (simple fade in)
  if (transitionState.direction) {
    transitionState.direction = null;
    window.scrollTo(0, 0);
    await nextTick();
    const pageEl = pageRef.value;
    if (pageEl) {
      gsap.fromTo(
        pageEl,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }
      );
    }
    return;
  }

  if (!transitionState.active) return;

  isAnimating.value = true;
  window.scrollTo(0, 0);
  await nextTick();

  const heroEl = heroRef.value;
  const categoryEl = categoryRef.value;
  const titleEl = titleRef.value;
  const descEl = descRef.value;
  const contentEl = contentRef.value;
  const overlayEl = overlayRef.value;

  if (!heroEl || !transitionState.cardImageRect) {
    isAnimating.value = false;
    transitionState.active = false;
    return;
  }

  // Force layout recalculation after scroll
  heroEl.offsetHeight;
  const heroRect = heroEl.getBoundingClientRect();
  const startRect = transitionState.cardImageRect;

  // Create image clone for the animation
  const imgClone = document.createElement("img");
  imgClone.src = transitionState.image;
  imgClone.style.cssText = `
    position: fixed;
    top: ${startRect.top}px;
    left: ${startRect.left}px;
    width: ${startRect.width}px;
    height: ${startRect.height}px;
    object-fit: cover;
    object-position: top;
    z-index: 9999;
    border-radius: 8px;
    pointer-events: none;
  `;
  document.body.appendChild(imgClone);

  // Hide actual hero during animation
  heroEl.style.opacity = "0";
  if (contentEl) contentEl.style.opacity = "0";

  // Hide text elements
  if (categoryEl) categoryEl.style.opacity = "0";
  if (titleEl) titleEl.style.opacity = "0";
  if (descEl) descEl.style.opacity = "0";
  if (overlayEl) overlayEl.style.opacity = "0";

  const tl = gsap.timeline({
    onComplete: () => {
      imgClone.remove();
      isAnimating.value = false;
      transitionState.active = false;
    },
  });

  // Animate image from card position to hero position
  tl.to(imgClone, {
    top: heroRect.top + 24,
    left: heroRect.left,
    width: heroRect.width,
    height: heroRect.height,
    borderRadius: "8px",
    duration: 0.7,
    ease: "power2.inOut",
  });

  // Reveal hero behind the clone (same image, so invisible swap)
  tl.set(heroEl, { opacity: 1 }, "-=0.05");

  // Crossfade: fade out clone while overlay fades in simultaneously
  tl.to(imgClone, { opacity: 0, duration: 0.4, ease: "power2.inOut" }, "-=0.05");
  tl.fromTo(
    overlayEl,
    { opacity: 0 },
    {
      opacity: 1,
      duration: 0.4,
      ease: "power2.inOut",
    },
    "<"
  );

  // Animate text elements in
  tl.fromTo(
    categoryEl,
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" },
    "-=0.15"
  );

  tl.fromTo(
    titleEl,
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" },
    "-=0.25"
  );

  tl.fromTo(
    descEl,
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" },
    "-=0.25"
  );

  // Fade in content below hero
  tl.fromTo(
    contentEl,
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
    "-=0.2"
  );
});
</script>

<template>
  <section ref="pageRef" class="sgds:bg-default sgds:py-layout-lg">
    <div class="sgds-container">
      <!-- Breadcrumb -->
      <sgds-breadcrumb>
        <sgds-breadcrumb-item><a :href="withBase('/')">Home</a></sgds-breadcrumb-item>
        <sgds-breadcrumb-item><a :href="withBase('/') + '#work'">Work</a></sgds-breadcrumb-item>
        <sgds-breadcrumb-item isActive>{{ frontmatter.title }}</sgds-breadcrumb-item>
      </sgds-breadcrumb>

      <!-- Header with background image -->
      <section
        ref="heroRef"
        class="sgds:flex sgds:items-end sgds:min-h-[400px] sgds:mt-layout-sm sgds:mb-layout-md sgds:rounded-md sgds:overflow-hidden"
        :style="frontmatter.image ? `position: relative; background-image: url(${withBase(frontmatter.image)}); background-size: cover; background-position: top;` : ''"
      >
        <div v-if="frontmatter.image" ref="overlayRef" class="sgds:bg-overlay" style="position: absolute; inset: 0;"></div>

        <div class="sgds:py-layout-md sgds:px-layout-sm" style="position: relative; z-index: 1;">
          <div class="sgds:max-w-text">
            <div ref="categoryRef" class="sgds:text-overline-md sgds:font-semibold sgds:leading-2-xs sgds:tracking-wide sgds:uppercase sgds:text-fixed-light sgds:mb-xs">
              {{ frontmatter.category }}
            </div>
            <h1 ref="titleRef" class="sgds:text-heading-xl sgds:font-bold sgds:leading-xl sgds:tracking-tight sgds:text-fixed-light">
              {{ frontmatter.title }}
            </h1>
            <p ref="descRef" class="sgds:text-body-lg sgds:leading-md sgds:tracking-normal sgds:text-fixed-light sgds:mb-0">
              {{ frontmatter.description }}
            </p>
          </div>
        </div>
      </section>

      <!-- Content -->
      <div ref="contentRef" class="sgds:max-w-text">
        <Content />
      </div>

      <!-- Navigation links -->
      <div class="sgds:mt-layout-md sgds:flex sgds:items-center sgds:justify-between">
        <span v-if="frontmatter.prevTitle" class="nav-link" @click="handleNavClick($event, frontmatter.prevLink)">← {{ frontmatter.prevTitle }}</span>
        <span v-else></span>
        <span v-if="frontmatter.nextTitle" class="nav-link" @click="handleNavClick($event, frontmatter.nextLink)">{{ frontmatter.nextTitle }} →</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.nav-link {
  cursor: pointer;
  color: var(--sgds-body-default);
  text-decoration: underline;
  text-underline-offset: 2px;
}
.nav-link:hover {
  opacity: 0.7;
}
</style>
