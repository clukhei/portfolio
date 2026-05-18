<script setup>
import { useData, useRouter, useRoute, withBase } from "vitepress";
import { ref, onMounted } from "vue";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import BlogLayout from "./BlogLayout.vue";

gsap.registerPlugin(ScrollToPlugin);

const { frontmatter } = useData();
const router = useRouter();
const route = useRoute();
const navRef = ref(null);

onMounted(() => {
  if (navRef.value) {
    gsap.fromTo(
      navRef.value,
      { x: "-100%" },
      { x: "0%", duration: 0.8, ease: "power3.out" }
    );
  }
});

function handleNavClick(href) {
  const hash = href.split("#")[1];
  const basePath = withBase("/");

  // If already on the home page, just scroll
  if (hash && window.location.pathname === basePath) {
    const target = document.getElementById(hash);
    if (target) {
      gsap.to(window, { scrollTo: { y: target, offsetY: 60 }, duration: 0.8, ease: "power2.inOut" });
      return;
    }
  }

  // Navigate to home
  router.go(basePath);

  // Scroll to hash after navigation
  if (hash) {
    setTimeout(() => {
      const target = document.getElementById(hash);
      if (target) {
        gsap.to(window, { scrollTo: { y: target, offsetY: 60 }, duration: 0.8, ease: "power2.inOut" });
      }
    }, 200);
  }
}
</script>

<template>
  <div ref="navRef" class="sgds:h-[48px] sgds:flex sgds:items-center sgds:justify-end sgds:px-component-md sgds:bg-fixed-dark">
    <div class="sgds:flex sgds:gap-md nav-links">
      <span @click="handleNavClick('/')">Home</span>
      <span @click="handleNavClick('/#work')">Work</span>
      <span @click="handleNavClick('/#contact')">Contact</span>
    </div>
  </div>
  <BlogLayout v-if="frontmatter.layout === 'blog'" :key="route.path" />
  <Content v-else />
</template>

<style>
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap");

.nav-links span {
  cursor: pointer;
  color: var(--sgds-fixed-light);
  font-size: var(--sgds-font-size-link-md);
}
.nav-links span:hover {
  opacity: 0.7;
}
</style>
