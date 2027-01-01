<template>
  <section id="contact" ref="panelRef" class="contact-panel sgds:flex sgds:items-center">
    <div class="sgds-container sgds:flex contact-inner">
      <div class="contact-left">
        <h2 ref="headingRef" class="sgds:text-heading-xl sgds:font-bold sgds:leading-xl sgds:tracking-tight sgds:mb-xl" style="opacity: 0;">Contact</h2>
        <div ref="linksRef" class="sgds:flex sgds:gap-xl sgds:items-center" style="opacity: 0;">
          <sgds-link tone="neutral"><a href="https://www.linkedin.com/in/lu-khei-chong-709544b6" target="_blank" rel="noopener" style="display: inline-flex; align-items: center; gap: 8px;"><sgds-icon name="linkedin" size="xl" style="pointer-events: none;"></sgds-icon> LinkedIn</a></sgds-link>
          <sgds-link tone="neutral"><a href="https://medium.com/@clukhei" target="_blank" rel="noopener" style="display: inline-flex; align-items: center; gap: 8px;"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" style="pointer-events: none;"><path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z"/></svg> Medium</a></sgds-link>
        </div>
      </div>
      <div class="contact-right"></div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import gsap from "gsap";

const panelRef = ref(null);
const headingRef = ref(null);
const linksRef = ref(null);
let observer = null;

onMounted(() => {
  if (panelRef.value) {
    observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio > 0.3) {
        gsap.to(headingRef.value, { opacity: 1, y: 0, duration: 0.6, ease: "power1.out" });
        gsap.fromTo(linksRef.value,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power1.out", delay: 0.2 }
        );
        observer.disconnect();
      }
    }, { threshold: [0.3] });
    observer.observe(panelRef.value);
  }
});

onUnmounted(() => {
  if (observer) observer.disconnect();
});
</script>

<style scoped>
.contact-panel {
  position: relative;
  height: 100%;
  overflow: hidden;
}

.contact-inner {
  height: 100%;
  gap: 48px;
  align-items: flex-start;
  padding-top: 200px;
}

.contact-left {
  width: 50%;
  flex-shrink: 0;
  background: rgba(255, 255, 255, 0.75);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  padding: 48px;
  border-radius: 16px;
}

.contact-right {
  width: 50%;
}

@media screen and (max-width: 767px) {
  .contact-inner {
    flex-direction: column;
    gap: 32px;
  }

  .contact-left {
    width: 100%;
    padding: 24px;
  }

  .contact-right {
    width: 100%;
  }
}
</style>
