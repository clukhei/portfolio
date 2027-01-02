<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { useRouter, withBase } from "vitepress";
import gsap from "gsap";
import { transitionState } from "./transition";

const router = useRouter();
const panelRef = ref(null);
const cardsRef = ref(null);
const activeIndex = ref(0);
let scrollingByButton = false;

const works = [
  { title: "AI-native design system", badge: "Artificial Intelligence", description: "Building agent skills that teach AI how to use a design system — from one monolithic skill to a modular architecture serving designers and developers.", image: "/images/ai-native-design-system.jpg", href: "/work/ai-native-design-system" },
  { title: "Open source maintainer", badge: "Components", description: "Maintaining a 46-component web component library with design tokens, Tailwind integration, and framework wrappers for React, Vue, and Angular.", image: "/images/code-library.png", href: "/work/code-library" },
  { title: "Storybook", badge: "Documentation", description: "Interactive component documentation and testing environment for the SGDS web component library.", image: "/images/storybook.png", href: "/work/storybook" },
  { title: "Software testing", badge: "Quality Assurance", description: "Visual regression, accessibility audits, and unit testing for web components.", image: "/images/testing.jpg", href: "/work/software-testing" },
  { title: "SSR and web performance", badge: "Web Performance", description: "Solving CLS, hydration mismatches, and framework compatibility for web components in production SSR environments.", image: "/images/code-library.png", href: "/work/ssr-web-performance" },
  { title: "API design and DX", badge: "Developer Experience", description: "Naming conventions, breaking change strategy, and security-driven API decisions for a 46-component design system.", image: "/images/code-library.png", href: "/work/api-design" },
  { title: "T. brucei Cell Movement", badge: "Creative Exploration", description: "Visualising and analysing Trypanosoma brucei cell motility patterns using the Pretext data processing library.", image: "/images/tbrucei-cell-movement.png", href: "/work/tbrucei-cell-movement" },
];

function handleCardClick(event, href) {
  event.preventDefault();
  event.stopPropagation();

  const card = event.currentTarget;
  const title = card.querySelector('[slot="title"]');

  if (title) {
    const titleRect = title.getBoundingClientRect();
    transitionState.cardTitleRect = { top: titleRect.top, left: titleRect.left, width: titleRect.width, height: titleRect.height };
    transitionState.title = title.textContent || "";
  }

  transitionState.active = true;
  router.go(withBase(href));
}

function onCardsScroll() {
  if (!cardsRef.value || scrollingByButton) return;

  const cards = cardsRef.value.querySelectorAll(".work-card");
  const containerTop = cardsRef.value.getBoundingClientRect().top;
  const containerHeight = cardsRef.value.clientHeight;
  const center = containerTop + containerHeight / 2;

  let closest = 0;
  let closestDist = Infinity;

  cards.forEach((card, i) => {
    const rect = card.getBoundingClientRect();
    const cardCenter = rect.top + rect.height / 2;
    const dist = Math.abs(cardCenter - center);
    if (dist < closestDist) {
      closestDist = dist;
      closest = i;
    }
  });

  activeIndex.value = closest;
}

function isPanelSettled() {
  if (!panelRef.value) return false;
  const rect = panelRef.value.getBoundingClientRect();
  // Panel is settled when its left edge is within 2px of viewport left
  return Math.abs(rect.left) < 2;
}

function onPanelWheel(e) {
  if (!isPanelSettled() || !cardsRef.value) return;

  const el = cardsRef.value;
  const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 2;
  const atTop = el.scrollTop <= 0;
  const scrollingDown = e.deltaY > 0;
  const scrollingUp = e.deltaY < 0;

  // At boundaries — let it bubble to horizontal scroll
  if ((scrollingDown && atBottom) || (scrollingUp && atTop)) {
    return;
  }

  // Consume scroll and feed it to the cards
  e.preventDefault();
  e.stopPropagation();
  el.scrollTop += e.deltaY;
}

function scrollCards(direction) {
  if (!cardsRef.value) return;
  const cards = cardsRef.value.querySelectorAll(".work-card");
  const nextIndex = direction === 'down'
    ? Math.min(activeIndex.value + 1, works.length - 1)
    : Math.max(activeIndex.value - 1, 0);
  activeIndex.value = nextIndex;
  scrollingByButton = true;
  const card = cards[nextIndex];
  if (!card) return;
  const containerRect = cardsRef.value.getBoundingClientRect();
  const cardRect = card.getBoundingClientRect();
  const targetScroll = cardsRef.value.scrollTop + (cardRect.top - containerRect.top);
  cardsRef.value.scrollTo({ top: targetScroll, behavior: "smooth" });
  setTimeout(() => { scrollingByButton = false; }, 500);
}

let observer = null;

onMounted(() => {
  cardsRef.value?.addEventListener("scroll", onCardsScroll, { passive: true });

  // Animate cards in when panel scrolls into view
  if (panelRef.value) {
    const cards = panelRef.value.querySelectorAll(".work-card");
    gsap.set(cards, { opacity: 0, y: 40 });

    const revealCards = () => {
      gsap.to(cards, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power1.out",
        stagger: 0.08,
      });
    };

    // Listen for horizontal scroll — trigger when panel left edge is near viewport
    const wrapper = document.querySelector(".hs-wrapper");
    if (wrapper) {
      let revealed = false;
      const checkReveal = () => {
        if (revealed) return;
        const rect = panelRef.value.getBoundingClientRect();
        if (rect.left < window.innerWidth * 0.5) {
          revealed = true;
          revealCards();
          wrapper.removeEventListener("scroll", checkReveal);
        }
      };
      wrapper.addEventListener("scroll", checkReveal, { passive: true });
      checkReveal();
    }
  }
});

onUnmounted(() => {
  cardsRef.value?.removeEventListener("scroll", onCardsScroll);
});
</script>

<template>
  <section id="work" ref="panelRef" class="work-panel sgds:flex sgds:items-center" @wheel="onPanelWheel">
    <div class="sgds-container sgds:flex sgds:items-center work-inner">
      <!-- Left: heading + dynamic description -->
      <div class="work-left">
        <h2 class="sgds:text-heading-xl sgds:font-bold sgds:leading-xl sgds:tracking-tight sgds:mb-xl" >Work</h2>
        <sgds-badge variant="neutral" class="sgds:mb-md">{{ works[activeIndex].badge }}</sgds-badge>
        <p class="sgds:text-heading-md sgds:font-semibold sgds:tracking-tight sgds:mb-sm">{{ works[activeIndex].title }}</p>
        <p class="sgds:text-body-lg sgds:leading-lg description-text">{{ works[activeIndex].description }}</p>
        <div class="work-controls">
          <sgds-link class="read-more-link" tone="neutral"><a :href="withBase(works[activeIndex].href)" @click.prevent="handleCardClick($event, works[activeIndex].href)">Read more</a></sgds-link>
          <div class="work-pagination">
            <sgds-icon-button variant="ghost" tone="neutral" name="chevron-left" ariaLabel="Previous project" @click="scrollCards('up')"></sgds-icon-button>
            <span class="work-counter sgds:text-caption-md sgds:leading-2-xs sgds:font-subtitle">{{ activeIndex + 1 }} / {{ works.length }}</span>
            <sgds-icon-button variant="ghost" tone="neutral" name="chevron-right" ariaLabel="Next project" @click="scrollCards('down')"></sgds-icon-button>
          </div>
        </div>
      </div>

      <!-- Right: scrollable typographic cards -->
      <div ref="cardsRef" class="work-right" @wheel="onPanelWheel">
        <div class="cards-list">
          <sgds-link
            v-for="(work, i) in works"
            :key="i"
            class="work-card"
            tone="neutral"
            :active="i === activeIndex"
            @click.capture.prevent.stop="handleCardClick($event, work.href)"
          >
            <a :href="withBase(work.href)" @click.prevent><span class="sgds:text-display-md sgds:font-bold sgds:tracking-tighter sgds:leading-2-xl">{{ work.title }}</span></a>
          </sgds-link>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.work-panel {
  position: relative;
  height: 100%;
  overflow: hidden !important;
}

.work-inner {
  height: 100%;
  gap: 48px;
  align-items: flex-start;
  padding-top: 200px;
}

.work-left {
  width: 50%;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  background: rgba(255, 255, 255, 0.55);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  padding: 48px;
  padding-bottom: 100px;
  border-radius: 16px;
}

.description-text {
  transition: opacity 0.3s ease;
}

.work-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: absolute;
  bottom: 48px;
  left: 48px;
  right: 48px;
}

.read-more-link {
  display: none;
}

.work-pagination {
  display: flex;
  align-items: center;
  gap: 8px;
}

.work-counter {
  min-width: 40px;
  text-align: center;
}

.work-right {
  width: 50%;
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  scrollbar-width: none;
}

.work-right::-webkit-scrollbar {
  display: none;
}

.cards-list {
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding-bottom: 50vh;
}

.cards-list .work-card {
  flex-shrink: 0;
  display: block;
}

@media screen and (max-width: 767px) {
  .work-inner {
    flex-direction: column;
    gap: 32px;
  }

  .work-left, .work-right {
    width: 100% !important;
    height: auto;
  }

  .work-left {
    padding: 24px;
    padding-bottom: 72px;
  }

  .work-controls {
    bottom: 24px;
    left: 24px;
    right: 24px;
  }

  .read-more-link {
    display: block;
  }

  .work-right {
    display: none;
  }
}
</style>
