import { defineConfig } from "vitepress";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "/portfolio/",
  title: "Portfolio",
  description: "My personal portfolio",
  head: [
    ["meta", { name: "robots", content: "noindex, nofollow" }],
  ],
  vite: {
    plugins: [tailwindcss()],
    ssr: {
      noExternal: ["@govtechsg/sgds-web-component"],
    },
  },
  vue: {
    template: {
      compilerOptions: {
        isCustomElement: (tag) => tag.startsWith("sgds-"),
      },
    },
  },
});
