<template>
  <div ref="wrapperRef" class="hs-wrapper">
    <div ref="trackRef" class="hs-track">
      <slot />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";

const wrapperRef = ref(null);
const trackRef = ref(null);
const isMobile = ref(false);
const locked = ref(false);

function checkMobile() {
  isMobile.value = window.innerWidth < 768;
}

function getSnappedPanel() {
  // Find which panel is currently snapped (left edge near 0)
  if (!trackRef.value) return null;
  const panels = trackRef.value.children;
  for (const panel of panels) {
    const rect = panel.getBoundingClientRect();
    if (Math.abs(rect.left) < 5) return panel;
  }
  return null;
}

function onWheel(e) {
  if (isMobile.value) return;
  if (wrapperRef.value?.dataset.scrollLocked === "true") { e.preventDefault(); return; }

  const snappedPanel = getSnappedPanel();

  // Check if the snapped panel has a scrollable card list
  if (snappedPanel) {
    const scrollable = snappedPanel.querySelector(".work-right");
    if (scrollable) {
      const atBottom = scrollable.scrollTop + scrollable.clientHeight >= scrollable.scrollHeight - 2;
      const atTop = scrollable.scrollTop <= 0;
      const scrollingDown = e.deltaY > 0;
      const scrollingUp = e.deltaY < 0;

      // Panel is settled — lock horizontal and scroll cards instead
      if (!(scrollingDown && atBottom) && !(scrollingUp && atTop)) {
        e.preventDefault();
        scrollable.scrollTop += e.deltaY;
        return;
      }
    }
  }

  // Default: horizontal scroll (both vertical and horizontal wheel input)
  e.preventDefault();
  wrapperRef.value.scrollLeft += e.deltaY + e.deltaX;
}

onMounted(() => {
  checkMobile();
  window.addEventListener("resize", checkMobile);
  wrapperRef.value?.addEventListener("wheel", onWheel, { passive: false });
});

onUnmounted(() => {
  window.removeEventListener("resize", checkMobile);
  wrapperRef.value?.removeEventListener("wheel", onWheel);
});
</script>

<style scoped>
/* ── Desktop: horizontal scroll ── */
.hs-wrapper {
  width: 100vw;
  height: 100vh;
  overflow-x: auto;
  overflow-y: hidden;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
}

.hs-wrapper::-webkit-scrollbar {
  display: none;
}

.hs-track {
  display: flex;
  flex-wrap: nowrap;
  height: 100vh;
  background-repeat: no-repeat;
  background-position: 50vw center;
  background-size: 400vw 100%;
}

.hs-track > :deep(*) {
  flex: 0 0 100vw;
  width: 100vw;
  height: 100vh;
  overflow-y: auto;
  background: transparent;
  scrollbar-width: none;
}

.hs-track > :deep(*)::-webkit-scrollbar {
  display: none;
}

/* ── Mobile: vertical scroll ── */
@media screen and (max-width: 767px) {
  .hs-wrapper {
    height: auto;
    overflow-x: hidden;
    overflow-y: auto;
  }

  .hs-track {
    flex-direction: column;
    height: auto;
    background: none;
  }

  .hs-track > :deep(*) {
    flex: none;
    width: 100vw;
    height: auto;
    min-height: 100vh;
  }
}
</style>
