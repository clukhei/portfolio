<template>
  <section id="articles" ref="panelRef" class="articles-panel sgds:flex sgds:items-center">
    <div class="sgds-container sgds:flex articles-inner">
      <!-- Left: heading + list -->
      <div class="articles-left">
        <h2 class="sgds:text-heading-xl sgds:font-bold sgds:leading-xl sgds:tracking-tight sgds:mb-xl">Articles</h2>
        <sgds-description-list-group stacked>
          <sgds-description-list class="article-item">
            Design Systems
            <span slot="data"><sgds-link><a href="https://www.designsystemscollective.com/demo-dont-make-me-learn-the-design-system-5b2a29f6dd47" target="_blank" rel="noopener">Don't make me learn the design system</a></sgds-link></span>
          </sgds-description-list>
          <sgds-description-list class="article-item">
            AI &amp; Design Systems
            <span slot="data"><sgds-link><a href="https://medium.com/design-systems-collective/ai-makes-creation-easy-but-not-responsibility-from-a-design-system-engineer-perspective-5960e4180971" target="_blank" rel="noopener">AI makes creation easy, but not responsibility</a></sgds-link></span>
          </sgds-description-list>
          <sgds-description-list class="article-item">
            React &amp; Tooling
            <span slot="data"><sgds-link><a href="https://medium.com/govtechsingapore/how-to-support-subpath-imports-using-react-rollup-typescript-1d3d331f821b" target="_blank" rel="noopener">How to support subpath imports using React, Rollup &amp; TypeScript</a></sgds-link></span>
          </sgds-description-list>
          <sgds-description-list class="article-item">
            Web Performance
            <span slot="data"><sgds-link><a href="https://designsystem.tech.gov.sg/stories/how-sgds-achieved-zero-layout-shift-with-ssr" target="_blank" rel="noopener">How SGDS achieved zero layout shift with SSR</a></sgds-link></span>
          </sgds-description-list>
          <sgds-description-list class="article-item">
            Accessibility
            <span slot="data"><sgds-link><a href="https://designsystem.tech.gov.sg/stories/accessibility-from-an-engineering-perspective" target="_blank" rel="noopener">Accessibility from an engineering perspective</a></sgds-link></span>
          </sgds-description-list>
        </sgds-description-list-group>
      </div>

      <!-- Right: empty -->
      <div class="articles-right"></div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import gsap from "gsap";

const panelRef = ref(null);
let observer = null;

onMounted(() => {
  if (panelRef.value) {
    const items = panelRef.value.querySelectorAll(".article-item");
    const heading = panelRef.value.querySelector("h2");

    gsap.set(heading, { opacity: 0, y: 30 });
    gsap.set(items, { opacity: 0, y: 30 });

    // Use scroll position check like CardsBlock
    const wrapper = document.querySelector(".hs-wrapper");
    if (wrapper) {
      let revealed = false;
      const checkReveal = () => {
        if (revealed) return;
        const rect = panelRef.value.getBoundingClientRect();
        if (rect.left < window.innerWidth * 0.5) {
          revealed = true;
          gsap.to(heading, {
            opacity: 1, y: 0,
            duration: 0.6, ease: "power1.out",
          });
          gsap.to(items, {
            opacity: 1, y: 0,
            duration: 0.6, ease: "power1.out",
            stagger: 0.1,
            delay: 0.2,
          });
          wrapper.removeEventListener("scroll", checkReveal);
        }
      };
      wrapper.addEventListener("scroll", checkReveal, { passive: true });
    }
  }
});

onUnmounted(() => {
  if (observer) observer.disconnect();
});
</script>

<style scoped>
.articles-panel {
  position: relative;
  height: 100%;
  overflow: hidden;
}

.articles-inner {
  height: 100%;
  gap: 48px;
  align-items: flex-start;
  padding-top: 200px;
}

.articles-left {
  width: 50%;
  flex-shrink: 0;
  background: rgba(255, 255, 255, 0.75);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  padding: 48px;
  border-radius: 16px;
}

.articles-right {
  width: 50%;
}

@media screen and (max-width: 767px) {
  .articles-inner {
    flex-direction: column;
    gap: 32px;
  }

  .articles-left {
    width: 100%;
    padding: 24px;
  }

  .articles-right {
    width: 100%;
  }
}

.articles-left sgds-description-list {
  --sgds-description-list-data-max-width: 100%;
}

.articles-left sgds-description-list::part(data),
.articles-left :deep(span[slot="data"]) {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  display: block;
}
</style>
