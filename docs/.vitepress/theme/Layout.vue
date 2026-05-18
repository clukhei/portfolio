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

function handleNavClick(event, href) {
  event.preventDefault();
  const hash = href.split("#")[1];
  const isHome = href.startsWith("/") && !href.startsWith("/portfolio");

  // If already on the home page, just scroll
  if (hash && (window.location.pathname === "/" || window.location.pathname === "/portfolio/")) {
    const target = document.getElementById(hash);
    if (target) {
      gsap.to(window, { scrollTo: { y: target, offsetY: 60 }, duration: 0.8, ease: "power2.inOut" });
      return;
    }
  }

  // If navigating to home
  if (href === "/") {
    router.go(withBase(href));
    return;
  }

  // Navigate first, then scroll after
  router.go(withBase(href.split("#")[0]));
  if (hash) {
    setTimeout(() => {
      const target = document.getElementById(hash);
      if (target) {
        gsap.to(window, { scrollTo: { y: target, offsetY: 60 }, duration: 0.8, ease: "power2.inOut" });
      }
    }, 100);
  }
}
</script>

<template>
  <div ref="navRef" class="sgds:h-[48px] sgds:flex sgds:items-center sgds:justify-end sgds:px-component-md sgds:bg-fixed-dark">
    <div class="sgds:flex sgds:gap-md">
      <sgds-link tone="fixed-light"><a href="/" @click.prevent="handleNavClick($event, '/')">Home</a></sgds-link>
      <sgds-link tone="fixed-light"><a href="/#work" @click.prevent="handleNavClick($event, '/#work')">Work</a></sgds-link>
      <sgds-link tone="fixed-light"><a href="/#contact" @click.prevent="handleNavClick($event, '/#contact')">Contact</a></sgds-link>
    </div>
  </div>
  <BlogLayout v-if="frontmatter.layout === 'blog'" :key="route.path" />
  <Content v-else />
</template>

<style>
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap");
</style>
