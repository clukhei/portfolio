<template>
  <div class="hero-panel sgds:flex sgds:items-center">
    <div class="sgds-container sgds:flex sgds:items-center hero-inner">
      <!-- Left side: name + title -->
      <div ref="leftRef" class="hero-left">
        <div ref="nameRef" class="name-block">
          <h1 class="landing-name sgds:font-bold sgds:tracking-tighter"><span ref="nameTextRef" class="name-reveal">Chong Lu Khei</span></h1>
          <div ref="titleRowRef" class="title-row">
            <span ref="titleTextRef" class="title-reveal"><RotatingTitle /></span>
          </div>
        </div>
      </div>

      <!-- Right side: about (hidden initially) -->
      <div ref="rightRef" class="hero-right" style="opacity: 0;">
        <div class="about-content">
          <h2 ref="taglineRef" class="sgds:text-heading-xl sgds:font-bold sgds:leading-xl sgds:tracking-tight sgds:mb-xl" style="opacity: 0;">
            About
          </h2>
          <p ref="bodyRef" class="sgds:text-body-lg sgds:leading-lg" style="opacity: 0;">
            I started in a molecular cell biology lab, genetically engineering genomes and studying cell autophagy — then taught myself to code and never looked back. I am a self-taught engineer with 5 years experience translating design systems into software libraries, designing APIs, naming conventions, and migration paths that scale across government agencies. I build frontend web optimisations and testing guardrails — visual regression, accessibility, unit, and end-to-end — for stable releases. Most recently, agentic development has expanded my audience beyond developers to designers, product managers, and non-technical stakeholders, all of whom now build with the system directly.
          </p>
        </div>
      </div>
    </div>

    <a class="hero-credit" href="https://unsplash.com/@flfrnd?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash" target="_blank" rel="noopener">Photo by FlyD on Unsplash</a>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import gsap from "gsap";

const leftRef = ref(null);
const rightRef = ref(null);
const nameRef = ref(null);
const nameTextRef = ref(null);
const titleRowRef = ref(null);
const titleTextRef = ref(null);
const taglineRef = ref(null);
const bodyRef = ref(null);

onMounted(() => {
  const hasHash = !!window.location.hash;

  // If URL has a hash, skip animation and show final state
  if (hasHash) {
    gsap.set(leftRef.value, { width: "50%", justifyContent: "flex-start" });
    gsap.set(rightRef.value, { width: "50%", opacity: 1 });
    gsap.set(nameTextRef.value, { fontSize: "clamp(44px, 5vw, 64px)" });
    gsap.set(taglineRef.value, { opacity: 1 });
    gsap.set(bodyRef.value, { opacity: 1 });
    window.dispatchEvent(new Event("nav-reveal"));
    return;
  }

  gsap.set(leftRef.value, { width: "100%", justifyContent: "center" });
  gsap.set(rightRef.value, { width: "0%", opacity: 0 });

  // Lock horizontal scroll until animation completes
  const wrapper = document.querySelector(".hs-wrapper");
  if (wrapper) {
    wrapper.style.overflow = "hidden";
    wrapper.dataset.scrollLocked = "true";
  }

  const gsapEnter = "power1.out";
  const gsapStandard = "power1.inOut";

  const master = gsap.timeline({
    delay: 1,
    onComplete: () => {
      if (wrapper) {
        wrapper.style.overflow = "";
        wrapper.dataset.scrollLocked = "false";
      }
    },
  });

  // Phase 1: Name + title reveal upward from baseline (same time)
  gsap.set(titleTextRef.value, { yPercent: 100 });

  master.fromTo(nameTextRef.value,
    { yPercent: 100 },
    { yPercent: 0, duration: 0.8, ease: gsapEnter }
  );
  master.fromTo(titleTextRef.value,
    { yPercent: 100 },
    { yPercent: 0, duration: 0.8, ease: gsapEnter },
    "<"
  );

  // Snake bar sweeps (same time as name)
  master.set(titleRowRef.value, { color: "var(--sgds-fixed-light)" }, "<");
  master.fromTo(titleRowRef.value,
    { backgroundSize: "0% 100%", backgroundPosition: "right" },
    { backgroundSize: "100% 100%", duration: 0.6, ease: gsapStandard }, "<"
  );
  master.to(titleRowRef.value, {
    backgroundSize: "0% 100%",
    backgroundPosition: "left",
    duration: 0.6,
    ease: gsapStandard,
  });
  master.to(titleRowRef.value, {
    color: "var(--sgds-body-default)",
    duration: 0.5,
    ease: gsapEnter,
  }, "-=0.4");

  // Phase 2: Name drifts left, panel opens
  master.to(leftRef.value, {
    width: "50%",
    justifyContent: "flex-start",
    duration: 1.4,
    ease: gsapEnter,
    delay: 0.15,
  });
  master.to(nameTextRef.value, {
    fontSize: "clamp(44px, 5vw, 64px)",
    duration: 1.4,
    ease: gsapEnter,
  }, "<");
  master.to(rightRef.value, {
    width: "50%",
    opacity: 1,
    duration: 1.4,
    ease: gsapEnter,
  }, "<");

  // Phase 3: About content slides in from right, staggered
  master.fromTo(taglineRef.value,
    { opacity: 0, x: 40 },
    { opacity: 1, x: 0, duration: 1, ease: gsapEnter },
    "-=0.6"
  );
  master.fromTo(bodyRef.value,
    { opacity: 0, x: 40 },
    { opacity: 1, x: 0, duration: 1, ease: gsapEnter },
    "-=0.8"
  );

  // Reveal nav after About finishes
  master.call(() => window.dispatchEvent(new Event("nav-reveal")));
});
</script>

<style scoped>
.hero-panel {
  position: relative;
  height: 100%;
  overflow: hidden;
}

.hero-inner {
  height: 100%;
  align-items: center;
}

.hero-left {
  display: flex;
  align-items: center;
  height: 100%;
  flex-shrink: 0;
}

.name-block {
  width: 100%;
}

.hero-right {
  display: flex;
  align-items: flex-start;
  height: 100%;
  overflow: hidden;
  flex-shrink: 0;
  margin-top: 200px;
}

.about-content {
  max-width: 560px;
  background: rgba(255, 255, 255, 0.55);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  padding: 48px;
  border-radius: 16px;
}

.landing-name {
  font-size: clamp(64px, 10vw, 125px);
  line-height: 1.2;
  white-space: nowrap;
  overflow: hidden;
  padding-bottom: 0.05em;
}

.name-reveal,
.title-reveal {
  display: block;
  will-change: transform;
}

.title-row {
  display: inline-block;
  overflow: hidden;
  background-image: linear-gradient(
    oklch(from var(--sgds-primary-default) l c h / 0.85),
    oklch(from var(--sgds-primary-default) l c h / 0.85)
  );
  background-repeat: no-repeat;
  background-size: 0% 100%;
  color: var(--sgds-fixed-light);
  padding: 4px 16px;
  line-height: 1.4;
}

.title-row :deep(*) {
  color: inherit !important;
}

.hero-credit {
  position: absolute;
  bottom: 12px;
  right: 16px;
  font-size: 11px;
  opacity: 0.3;
  z-index: 1;
  color: var(--sgds-body-default);
}

@media screen and (max-width: 767px) {
  .hero-inner {
    flex-direction: column;
    justify-content: center;
    gap: 32px;
  }

  .hero-left, .hero-right {
    width: 100% !important;
    height: auto;
    justify-content: center !important;
  }

  .hero-left {
    display: flex;
    align-items: center;
    justify-content: center !important;
    min-height: 60vh;
  }

  .name-block {
    text-align: center;
  }

  .title-row {
    margin: 0 auto;
  }

  .landing-name {
    font-size: 48px !important;
    white-space: normal;
  }

  .about-content {
    padding: 24px;
  }
}
</style>
