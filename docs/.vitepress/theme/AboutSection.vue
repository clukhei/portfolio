<template>
  <section ref="sectionRef" class="sgds:flex sgds:items-center sgds:py-layout-md">
    <div class="sgds-container">
      <div class="sgds:max-w-text">
        <p ref="taglineRef" class="sgds:text-heading-md sgds:font-semibold sgds:tracking-tight sgds:mb-md" style="opacity: 0;">
          Previously in a wet lab. Now in design systems.
        </p>
        <p ref="bodyRef" class="sgds:text-body-lg sgds:leading-lg" style="opacity: 0;">
          I used to modify the genomes of parasitic cells. Now I build the component library and design token infrastructure behind Singapore's government digital services — 46 web components, server-side rendering, automated accessibility testing, and AI agent skills that let designers ship production code.
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const sectionRef = ref(null);
const taglineRef = ref(null);
const bodyRef = ref(null);

onMounted(() => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: sectionRef.value,
      start: "top 80%",
      once: true,
    },
  });

  tl.to(taglineRef.value, {
    opacity: 1,
    y: 0,
    duration: 0.6,
    ease: "power2.out",
  });

  tl.fromTo(
    bodyRef.value,
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
    "-=0.3"
  );
});
</script>
