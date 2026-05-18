<template>
  <div ref="nameRef" class="sgds:min-h-screen sgds:flex sgds:items-center sgds:justify-center" style="opacity: 0;">
    <div class="sgds-container sgds:text-center">
      <h1 class="landing-name sgds:font-bold sgds:tracking-tighter">Chong Lu Khei</h1>
      <div ref="titleRowRef" class="title-row">
        <RotatingTitle />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import gsap from "gsap";

const nameRef = ref(null);
const titleRowRef = ref(null);

onMounted(() => {
  gsap.to(nameRef.value, {
    opacity: 1,
    duration: 1.2,
    ease: "power2.out",
  });

  // Start with white text (invisible on white background)
  gsap.set(titleRowRef.value, { color: "var(--sgds-fixed-light)" });

  // Snake-like background: grows from right, then shrinks from right
  const tl = gsap.timeline({ delay: 0 });

  // Background grows from right to left (text is white on red = visible)
  tl.fromTo(
    titleRowRef.value,
    { backgroundSize: "0% 100%", backgroundPosition: "right" },
    { backgroundSize: "100% 100%", duration: 0.8, ease: "power3.out" }
  );

  // Background shrinks (tail follows to left)
  tl.to(titleRowRef.value, {
    backgroundSize: "0% 100%",
    backgroundPosition: "left",
    duration: 0.8,
    ease: "power3.out",
  });

  // Text transitions to black as bar leaves
  tl.to(titleRowRef.value, {
    color: "var(--sgds-body-default)",
    duration: 0.4,
    ease: "power2.out",
  }, "-=0.6");
});
</script>

<style scoped>
.landing-name {
  font-size: 88px;
  line-height: 1.2;
}

@media screen and (min-width: 1024px) {
  .landing-name {
    font-size: 115px;
  }
}

@media screen and (min-width: 1440px) {
  .landing-name {
    font-size: 125px;
  }
}

.title-row {
  position: relative;
  width: 100vw;
  height: 48px;
  margin-left: calc(-50vw + 50%);
  display: flex;
  align-items: center;
  justify-content: center;
  background-image: linear-gradient(oklch(from var(--sgds-danger-surface-default) l c h / 0.8), oklch(from var(--sgds-danger-surface-default) l c h / 0.8));
  background-repeat: no-repeat;
  background-size: 0% 100%;
  color: var(--sgds-fixed-light);
}

.title-row :deep(*) {
  color: inherit !important;
}
</style>
