<template>
  <section id="skills" ref="panelRef" class="skills-panel sgds:flex sgds:items-start">
    <div class="sgds-container skills-inner">
      <div class="skills-card">
        <h2 class="sgds:text-heading-xl sgds:font-bold sgds:leading-xl sgds:tracking-tight sgds:mb-xl">Skills</h2>
        <div class="sgds-grid">
          <div class="sgds-col-4 sgds-col-lg-4">
            <p class="sgds:text-overline-md sgds:font-semibold sgds:uppercase sgds:tracking-wide sgds:mb-sm">Languages &amp; Core</p>
            <div class="sgds:flex sgds:gap-xs" style="flex-wrap: wrap;">
              <sgds-badge variant="neutral">HTML</sgds-badge>
              <sgds-badge variant="neutral">CSS</sgds-badge>
              <sgds-badge variant="neutral">JavaScript</sgds-badge>
              <sgds-badge variant="neutral">TypeScript</sgds-badge>
              <sgds-badge variant="neutral">Sass</sgds-badge>
            </div>
          </div>

          <div class="sgds-col-4 sgds-col-lg-4">
            <p class="sgds:text-overline-md sgds:font-semibold sgds:uppercase sgds:tracking-wide sgds:mb-sm">Frameworks</p>
            <div class="sgds:flex sgds:gap-xs" style="flex-wrap: wrap;">
              <sgds-badge variant="neutral">Lit</sgds-badge>
              <sgds-badge variant="neutral">Web Components</sgds-badge>
              <sgds-badge variant="neutral">React</sgds-badge>
              <sgds-badge variant="neutral">Vue</sgds-badge>
              <sgds-badge variant="neutral">Angular</sgds-badge>
              <sgds-badge variant="neutral">Next.js</sgds-badge>
              <sgds-badge variant="neutral">Nuxt</sgds-badge>
            </div>
          </div>

          <div class="sgds-col-4 sgds-col-lg-4">
            <p class="sgds:text-overline-md sgds:font-semibold sgds:uppercase sgds:tracking-wide sgds:mb-sm">Design Systems</p>
            <div class="sgds:flex sgds:gap-xs" style="flex-wrap: wrap;">
              <sgds-badge variant="neutral">Design Tokens</sgds-badge>
              <sgds-badge variant="neutral">Tailwind CSS</sgds-badge>
              <sgds-badge variant="neutral">API Design</sgds-badge>
              <sgds-badge variant="neutral">Migration Strategy</sgds-badge>
            </div>
          </div>

          <div class="sgds-col-4 sgds-col-lg-4">
            <p class="sgds:text-overline-md sgds:font-semibold sgds:uppercase sgds:tracking-wide sgds:mb-sm">Testing</p>
            <div class="sgds:flex sgds:gap-xs" style="flex-wrap: wrap;">
              <sgds-badge variant="neutral">Unit Testing</sgds-badge>
              <sgds-badge variant="neutral">Visual Regression</sgds-badge>
              <sgds-badge variant="neutral">Accessibility</sgds-badge>
              <sgds-badge variant="neutral">E2E</sgds-badge>
              <sgds-badge variant="neutral">Chromatic</sgds-badge>
              <sgds-badge variant="neutral">Playwright</sgds-badge>
            </div>
          </div>

          <div class="sgds-col-4 sgds-col-lg-4">
            <p class="sgds:text-overline-md sgds:font-semibold sgds:uppercase sgds:tracking-wide sgds:mb-sm">Web Performance</p>
            <div class="sgds:flex sgds:gap-xs" style="flex-wrap: wrap;">
              <sgds-badge variant="neutral">SSR</sgds-badge>
              <sgds-badge variant="neutral">Declarative Shadow DOM</sgds-badge>
              <sgds-badge variant="neutral">CLS Optimisation</sgds-badge>
              <sgds-badge variant="neutral">Tree Shaking</sgds-badge>
              <sgds-badge variant="neutral">Bundle Analysis</sgds-badge>
            </div>
          </div>

          <div class="sgds-col-4 sgds-col-lg-4">
            <p class="sgds:text-overline-md sgds:font-semibold sgds:uppercase sgds:tracking-wide sgds:mb-sm">AI &amp; Agentic</p>
            <div class="sgds:flex sgds:gap-xs" style="flex-wrap: wrap;">
              <sgds-badge variant="neutral">Agent Skills Architecture</sgds-badge>
              <sgds-badge variant="neutral">Claude Code</sgds-badge>
              <sgds-badge variant="neutral">AI-assisted Prototyping</sgds-badge>
            </div>
          </div>

          <div class="sgds-col-4 sgds-col-lg-4">
            <p class="sgds:text-overline-md sgds:font-semibold sgds:uppercase sgds:tracking-wide sgds:mb-sm">Tooling &amp; DevOps</p>
            <div class="sgds:flex sgds:gap-xs" style="flex-wrap: wrap;">
              <sgds-badge variant="neutral">Rolldown</sgds-badge>
              <sgds-badge variant="neutral">Vite</sgds-badge>
              <sgds-badge variant="neutral">Storybook</sgds-badge>
              <sgds-badge variant="neutral">CI/CD</sgds-badge>
              <sgds-badge variant="neutral">npm Publishing</sgds-badge>
            </div>
          </div>

          <div class="sgds-col-4 sgds-col-lg-4">
            <p class="sgds:text-overline-md sgds:font-semibold sgds:uppercase sgds:tracking-wide sgds:mb-sm">Design</p>
            <div class="sgds:flex sgds:gap-xs" style="flex-wrap: wrap;">
              <sgds-badge variant="neutral">Figma</sgds-badge>
              <sgds-badge variant="neutral">User Research</sgds-badge>
              <sgds-badge variant="neutral">Naming Conventions</sgds-badge>
              <sgds-badge variant="neutral">ADRs</sgds-badge>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from "vue";
import gsap from "gsap";

const panelRef = ref(null);

onMounted(() => {
  if (panelRef.value) {
    const groups = panelRef.value.querySelectorAll(".sgds-grid > div");
    const heading = panelRef.value.querySelector("h2");

    gsap.set(heading, { opacity: 0, y: 30 });
    gsap.set(groups, { opacity: 0, y: 20 });

    const wrapper = document.querySelector(".hs-wrapper");
    if (wrapper) {
      let revealed = false;
      const checkReveal = () => {
        if (revealed) return;
        const rect = panelRef.value.getBoundingClientRect();
        if (rect.left < window.innerWidth * 0.5) {
          revealed = true;
          gsap.to(heading, { opacity: 1, y: 0, duration: 0.6, ease: "power1.out" });
          gsap.to(groups, { opacity: 1, y: 0, duration: 0.5, ease: "power1.out", stagger: 0.06, delay: 0.2 });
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
.skills-panel {
  position: relative;
  height: 100%;
  overflow: hidden;
  overflow-y: auto;
  scrollbar-width: none;
}

.skills-panel::-webkit-scrollbar {
  display: none;
}

.skills-inner {
  height: 100%;
  align-items: flex-start;
  padding-top: 100px;
  padding-bottom: 100px;
}

.skills-card {
  background: rgba(255, 255, 255, 0.55);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  padding: 48px;
  border-radius: 16px;
}

@media screen and (max-width: 767px) {
  .skills-inner {
    padding-top: 100px;
  }

  .skills-card {
    padding: 24px;
  }
}
</style>
