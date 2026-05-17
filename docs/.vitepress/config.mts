import { defineConfig } from "vitepress";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  title: "Portfolio",
  description: "My personal portfolio",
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
