<script setup>
import { useData } from "vitepress";
import BlogLayout from "./BlogLayout.vue";

const { frontmatter } = useData();
</script>

<template>
  <div class="sgds:h-[48px] sgds:flex sgds:items-center sgds:justify-end sgds:px-component-md sgds:bg-fixed-dark">
    <div class="sgds:flex sgds:gap-md">
      <sgds-link tone="fixed-light"><a href="/">Home</a></sgds-link>
      <sgds-link tone="fixed-light"><a href="/#work">Work</a></sgds-link>
      <sgds-link tone="fixed-light"><a href="/#contact">Contact</a></sgds-link>
    </div>
  </div>
  <BlogLayout v-if="frontmatter.layout === 'blog'" />
  <Content v-else />
</template>

<style>
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap");
</style>
