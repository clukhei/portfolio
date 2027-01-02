<template>
  <section id="articles" ref="panelRef" class="articles-panel sgds:flex sgds:items-center">
    <div class="sgds-container articles-inner">
      <div class="sgds-grid">
      <!-- Left: Articles -->
      <div class="sgds-col-4 sgds-col-sm-8 sgds-col-lg-8 articles-left">
        <h2 class="sgds:text-heading-xl sgds:font-bold sgds:leading-xl sgds:tracking-tight sgds:mb-xl">Articles</h2>
        <sgds-description-list-group stacked>
          <sgds-description-list class="article-item">
            Design Systems
            <span slot="data"><sgds-link><a href="https://www.designsystemscollective.com/demo-dont-make-me-learn-the-design-system-5b2a29f6dd47">Don't make me learn the design system</a></sgds-link></span>
          </sgds-description-list>
          <sgds-description-list class="article-item">
            AI &amp; Design Systems
            <span slot="data"><sgds-link><a href="https://medium.com/design-systems-collective/ai-makes-creation-easy-but-not-responsibility-from-a-design-system-engineer-perspective-5960e4180971">AI makes creation easy, but not responsibility</a></sgds-link></span>
          </sgds-description-list>
          <sgds-description-list class="article-item">
            React &amp; Tooling
            <span slot="data"><sgds-link><a href="https://medium.com/govtechsingapore/how-to-support-subpath-imports-using-react-rollup-typescript-1d3d331f821b">How to support subpath imports using React, Rollup &amp; TypeScript</a></sgds-link></span>
          </sgds-description-list>
          <sgds-description-list class="article-item">
            Web Performance
            <span slot="data"><sgds-link><a href="https://designsystem.tech.gov.sg/stories/how-sgds-achieved-zero-layout-shift-with-ssr">How SGDS achieved zero layout shift with SSR</a></sgds-link></span>
          </sgds-description-list>
          <sgds-description-list class="article-item">
            Accessibility
            <span slot="data"><sgds-link><a href="https://designsystem.tech.gov.sg/stories/accessibility-from-an-engineering-perspective">Accessibility from an engineering perspective</a></sgds-link></span>
          </sgds-description-list>
        </sgds-description-list-group>
      </div>

      <!-- Right: Contact -->
      <div id="contact" class="sgds-col-4 sgds-col-sm-8 sgds-col-lg-4 articles-right">
        <h2 ref="contactHeadingRef" class="sgds:text-heading-xl sgds:font-bold sgds:leading-xl sgds:tracking-tight sgds:mb-xl">Contact</h2>
        <div ref="contactLinksRef" class="sgds:flex sgds:flex-col sgds:gap-md">
          <sgds-link tone="neutral"><a href="https://www.linkedin.com/in/lu-khei-chong-709544b6">LinkedIn</a></sgds-link>
          <sgds-link tone="neutral"><a href="https://medium.com/@clukhei">Medium</a></sgds-link>
        </div>
      </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import gsap from "gsap";

const panelRef = ref(null);
const contactHeadingRef = ref(null);
const contactLinksRef = ref(null);

onMounted(() => {
  if (panelRef.value) {
    const items = panelRef.value.querySelectorAll(".article-item");
    const heading = panelRef.value.querySelector(".articles-left h2");

    gsap.set(heading, { opacity: 0, y: 30 });
    gsap.set(items, { opacity: 0, y: 30 });
    gsap.set(contactHeadingRef.value, { opacity: 0, y: 30 });
    gsap.set(contactLinksRef.value, { opacity: 0, y: 20 });

    const wrapper = document.querySelector(".hs-wrapper");
    if (wrapper) {
      let revealed = false;
      const checkReveal = () => {
        if (revealed) return;
        const rect = panelRef.value.getBoundingClientRect();
        if (rect.left < window.innerWidth * 0.5) {
          revealed = true;
          // Articles animations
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
          // Contact animations
          gsap.to(contactHeadingRef.value, {
            opacity: 1, y: 0,
            duration: 0.6, ease: "power1.out",
            delay: 0.3,
          });
          gsap.to(contactLinksRef.value,
            { opacity: 1, y: 0, duration: 0.6, ease: "power1.out", delay: 0.5 }
          );
          wrapper.removeEventListener("scroll", checkReveal);
        }
      };
      wrapper.addEventListener("scroll", checkReveal, { passive: true });
      checkReveal();
    }
  }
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
  padding-top: 200px;
}

.articles-left,
.articles-right {
  background: rgba(255, 255, 255, 0.55);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  padding: 48px;
  border-radius: 16px;
}

@media screen and (max-width: 767px) {
  .articles-panel {
    height: auto;
    overflow: visible;
  }

  .articles-inner {
    height: auto;
    padding-top: 100px;
    padding-bottom: 100px;
  }

  .articles-left,
  .articles-right {
    padding: 24px;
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

@media screen and (max-width: 767px) {
  .articles-left sgds-description-list::part(data),
  .articles-left :deep(span[slot="data"]) {
    white-space: normal;
    overflow: visible;
    text-overflow: unset;
  }
}
</style>
