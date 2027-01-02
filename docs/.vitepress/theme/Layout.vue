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
const bgColsRef = ref(null);

const bgUrl = `url('${withBase('/images/hero-histology.jpg')}')`;

onMounted(() => {
  // Animate background columns entrance
  if (bgColsRef.value) {
    const downCols = bgColsRef.value.querySelectorAll('.bg-col-down');
    const upCols = bgColsRef.value.querySelectorAll('.bg-col-up');

    // Slide columns in at full opacity
    gsap.fromTo(downCols,
      { yPercent: -100, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 1, ease: "power1.out", stagger: 0.1 }
    );
    gsap.fromTo(upCols,
      { yPercent: 100, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 1, ease: "power1.out", stagger: 0.1 }
    );

    // Dim down when About appears (~3.5s after page load)
    const allColsFade = bgColsRef.value.querySelectorAll('.bg-col');
    gsap.to(allColsFade, {
      opacity: 0.45,
      duration: 1.5,
      ease: "power1.out",
      delay: 3.5,
    });

    // Microscope pan — animate backgroundPosition to scan across the image at current zoom
    const allCols = bgColsRef.value.querySelectorAll('.bg-col');
    allCols.forEach((col, i) => {
      const style = col.style;
      const startPos = style.backgroundPosition || '50% 50%';
      const [startX, startY] = startPos.split(' ').map(v => parseInt(v));

      // Each column pans in a different direction within image bounds
      const routes = [
        { x: [startX, startX + 1, startX, startX - 1, startX], y: [startY, startY + 1, startY - 0.5, startY + 0.5, startY] },
        { x: [startX, startX - 1, startX + 0.5, startX - 0.5, startX], y: [startY, startY - 1, startY + 1, startY - 0.5, startY] },
        { x: [startX, startX + 0.5, startX - 1, startX + 0.5, startX], y: [startY, startY + 1, startY + 0.5, startY - 0.5, startY] },
        { x: [startX, startX - 0.5, startX + 1, startX - 1, startX], y: [startY, startY - 1, startY + 0.5, startY + 1, startY] },
      ];

      const route = routes[i] || routes[0];
      const dur = 80 + i * 20;

      // Use a timeline to keyframe through multiple positions
      const tl = gsap.timeline({ repeat: -1, delay: 1.5 });
      for (let k = 1; k < route.x.length; k++) {
        // Clamp values to 0-100 range
        const cx = Math.max(0, Math.min(100, route.x[k]));
        const cy = Math.max(0, Math.min(100, route.y[k]));
        tl.to(col, {
          backgroundPosition: `${cx}% ${cy}%`,
          duration: dur / route.x.length,
          ease: "sine.inOut",
        });
      }
    });
  }

  if (navRef.value) {
    gsap.set(navRef.value, { opacity: 0, y: -20 });
    window.addEventListener("nav-reveal", () => {
      gsap.to(navRef.value, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" });
    }, { once: true });
  }

  // GitHub Pages SPA redirect: restore path from query string
  const queryRedirect = window.location.search.match(/^\?\/(.+)$/);
  if (queryRedirect) {
    const restored = '/' + queryRedirect[1].replace(/~and~/g, '&');
    window.history.replaceState(null, '', withBase(restored) + window.location.hash);
    router.go(withBase(restored));
    return;
  }

  // Handle hash on initial load / direct URL
  const hash = window.location.hash?.slice(1);
  if (hash) {
    const target = document.getElementById(hash);
    if (target) {
      setTimeout(() => {
        if (window.innerWidth < 768) {
          target.scrollIntoView();
        } else {
          const wrapper = document.querySelector(".hs-wrapper");
          if (wrapper) {
            const panelLeft = target.closest(".hs-track > *")?.offsetLeft || 0;
            wrapper.scrollLeft = panelLeft;
          }
        }
      }, 100);
    }
  }
});

function isMobile() {
  return window.innerWidth < 768;
}

function scrollToTarget(hash) {
  const wrapper = document.querySelector(".hs-wrapper");
  const target = hash ? document.getElementById(hash) : null;

  if (isMobile()) {
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  } else {
    if (wrapper && target) {
      const panelLeft = target.closest(".hs-track > *")?.offsetLeft || 0;
      gsap.to(wrapper, { scrollLeft: panelLeft, duration: 0.8, ease: "power1.inOut" });
    } else if (wrapper) {
      gsap.to(wrapper, { scrollLeft: 0, duration: 0.8, ease: "power1.inOut" });
    }
  }
}

function handleNavClick(href) {
  const hash = href.split("#")[1];
  const basePath = withBase("/");
  const isHome = window.location.pathname === basePath;

  if (isHome) {
    scrollToTarget(hash);
    return;
  }

  router.go(basePath);

  if (hash) {
    setTimeout(() => scrollToTarget(hash), 200);
  }
}
</script>

<template>
  <div v-show="frontmatter.layout !== 'blog'" ref="bgColsRef" class="bg-columns">
    <div class="bg-col bg-col-down" :style="{ backgroundImage: bgUrl, backgroundPosition: '45% 55%', backgroundSize: '3500%' }"></div>
    <div class="bg-col bg-col-up" :style="{ backgroundImage: bgUrl, backgroundPosition: '30% 40%', backgroundSize: '2500%' }"></div>
    <div class="bg-col bg-col-down" :style="{ backgroundImage: bgUrl, backgroundPosition: '10% 20%', backgroundSize: '800%' }"></div>
    <div class="bg-col bg-col-up" :style="{ backgroundImage: bgUrl, backgroundPosition: '50% 50%', backgroundSize: 'auto 130%' }"></div>
  </div>

  <div class="nav-wrapper">
    <nav ref="navRef" class="site-nav">
      <span class="nav-link sgds:text-label-md sgds:font-semibold sgds:leading-xs" @click="handleNavClick('/')">About</span>
      <span class="nav-link sgds:text-label-md sgds:font-semibold sgds:leading-xs" @click="handleNavClick('/#work')">Work</span>
      <span class="nav-link sgds:text-label-md sgds:font-semibold sgds:leading-xs" @click="handleNavClick('/#skills')">Skills</span>
      <span class="nav-link sgds:text-label-md sgds:font-semibold sgds:leading-xs" @click="handleNavClick('/#articles')">Articles & Contact</span>
    </nav>
  </div>
  <BlogLayout v-if="frontmatter.layout === 'blog'" :key="route.path" :class="'blog-page'" />
  <Content v-else />
</template>

<style>
/* ── Fixed background: 4 columns, same image, different crops ── */
.bg-columns {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;

  height: 100vh;
  z-index: 0;
  display: flex;
  pointer-events: none;
}

.bg-col {
  flex: 1;
  height: 100%;
  background-repeat: no-repeat;
  opacity: 0;
  -webkit-mask-image: linear-gradient(
    to right,
    transparent 0%,
    black 15%,
    black 85%,
    transparent 100%
  );
  mask-image: linear-gradient(
    to right,
    transparent 0%,
    black 15%,
    black 85%,
    transparent 100%
  );
}

/* First column: only fade right edge */
.bg-col:first-child {
  -webkit-mask-image: linear-gradient(to right, black 0%, black 85%, transparent 100%);
  mask-image: linear-gradient(to right, black 0%, black 85%, transparent 100%);
}

/* Last column: only fade left edge */
.bg-col:last-child {
  -webkit-mask-image: linear-gradient(to right, transparent 0%, black 15%, black 100%);
  mask-image: linear-gradient(to right, transparent 0%, black 15%, black 100%);
}

/* ── Nav ── */
.nav-wrapper {
  position: fixed;
  top: 16px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 10;
  width: calc(100% - 40px);
  box-sizing: border-box;
  pointer-events: none;
}

@media (min-width: 768px) {
  .nav-wrapper { width: calc(100% - 56px); }
}
@media (min-width: 1024px) {
  .nav-wrapper { width: calc(100% - 64px); }
}
@media (min-width: 1280px) {
  .nav-wrapper { width: var(--sgds-dimension-1168); }
}
@media (min-width: 1440px) {
  .nav-wrapper { width: var(--sgds-dimension-1312); }
}

.site-nav {
  display: flex;
  gap: 24px;
  align-items: center;
  justify-content: center;
  padding: 10px 28px;
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-radius: 999px;
  border: 1px solid rgba(0, 0, 0, 0.08);
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  pointer-events: auto;
}

.nav-link {
  cursor: pointer;
  color: var(--sgds-body-default);
  transition: opacity 0.2s ease;
}

.nav-link:hover {
  opacity: 0.6;
}

@media screen and (max-width: 767px) {
  .nav-wrapper {
    top: auto;
    bottom: 16px;
  }

  .site-nav {
    padding: 10px 24px;
    gap: 20px;
  }
}
</style>
