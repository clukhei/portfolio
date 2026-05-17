<script setup>
import { useData } from "vitepress";

const { frontmatter } = useData();
</script>

<template>
  <section class="sgds:bg-default sgds:py-layout-lg">
    <div class="sgds-container">
      <!-- Breadcrumb -->
      <sgds-breadcrumb>
        <sgds-breadcrumb-item><a href="/">Home</a></sgds-breadcrumb-item>
        <sgds-breadcrumb-item><a href="/#portfolio">Portfolio</a></sgds-breadcrumb-item>
        <sgds-breadcrumb-item isActive>{{ frontmatter.title }}</sgds-breadcrumb-item>
      </sgds-breadcrumb>

      <!-- Header -->
      <div class="sgds:mt-layout-sm sgds:mb-layout-md sgds:max-w-text">
        <div class="sgds:text-overline-md sgds:font-semibold sgds:leading-2-xs sgds:tracking-wide sgds:uppercase sgds:text-label-default sgds:mb-xs">
          {{ frontmatter.category }}
        </div>
        <h1 class="sgds:text-heading-xl sgds:font-bold sgds:leading-xl sgds:tracking-tight sgds:text-heading-default">
          {{ frontmatter.title }}
        </h1>
        <p class="sgds:text-body-lg sgds:leading-md sgds:tracking-normal sgds:text-body-subtle sgds:mb-0">
          {{ frontmatter.description }}
        </p>
      </div>

      <!-- Content -->
      <div class="sgds:max-w-text">
        <Content />
      </div>

      <!-- Navigation links -->
      <div class="sgds:mt-layout-md sgds:flex sgds:items-center sgds:justify-between">
        <sgds-link v-if="frontmatter.prevTitle" tone="neutral"><a :href="frontmatter.prevLink">← {{ frontmatter.prevTitle }}</a></sgds-link>
        <span v-else></span>
        <sgds-link v-if="frontmatter.nextTitle" tone="neutral"><a :href="frontmatter.nextLink">{{ frontmatter.nextTitle }} →</a></sgds-link>
      </div>
    </div>
  </section>
</template>
