<template>
  <div class="sgds:text-overline-md sgds:font-semibold sgds:leading-2-xs sgds:tracking-wide sgds:uppercase sgds:flex sgds:items-center sgds:justify-center">
    <span ref="wrapperRef" class="rotating-wrapper">
      <span ref="wordsRef" class="rotating-words">
        <span class="rotating-word">Design</span>
        <span class="rotating-word">UX</span>
      </span>
    </span>
    <span ref="systemRef" class="system-word">&nbsp;System</span>
    <span>&nbsp;Engineer</span>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import gsap from "gsap";

const wordsRef = ref(null);
const wrapperRef = ref(null);
const systemRef = ref(null);

onMounted(() => {
  const words = wordsRef.value.querySelectorAll(".rotating-word");
  const wordHeight = words[0].offsetHeight;
  const designWidth = words[0].offsetWidth;
  const uxWidth = words[1].offsetWidth;
  const systemWidth = systemRef.value.offsetWidth;

  gsap.set(wrapperRef.value, { width: designWidth });
  gsap.set(wordsRef.value, { y: 0 });
  gsap.set(systemRef.value, { width: 0, overflow: "hidden", opacity: 0 });

  const tl = gsap.timeline({ repeat: -1 });

  // 1. Rotate up to UX + shrink wrapper width
  tl.to(wordsRef.value, {
    y: -wordHeight,
    duration: 0.6,
    ease: "power2.inOut",
    delay: 2,
  }, "toUX");
  tl.to(wrapperRef.value, {
    width: uxWidth,
    duration: 0.6,
    ease: "power2.inOut",
  }, "toUX");

  // 2. Rotate back to Design + expand wrapper width
  tl.to(wordsRef.value, {
    y: 0,
    duration: 0.6,
    ease: "power2.inOut",
    delay: 2,
  }, "toDesign");
  tl.to(wrapperRef.value, {
    width: designWidth,
    duration: 0.6,
    ease: "power2.inOut",
  }, "toDesign");

  // 3. "System" expands in, pushing Design to the left
  tl.to(systemRef.value, {
    width: systemWidth,
    opacity: 1,
    duration: 0.6,
    ease: "power2.inOut",
    delay: 2,
  }, "showSystem");

  // 4. Collapse "System" back
  tl.to(systemRef.value, {
    width: 0,
    opacity: 0,
    duration: 0.6,
    ease: "power2.inOut",
    delay: 2,
  }, "hideSystem");
});
</script>

<style scoped>
.rotating-wrapper {
  display: inline-block;
  overflow: hidden;
  height: 20px;
  vertical-align: bottom;
}

.rotating-words {
  display: flex;
  flex-direction: column;
}

.rotating-word {
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  white-space: nowrap;
}

.system-word {
  display: inline-block;
  white-space: nowrap;
}
</style>
