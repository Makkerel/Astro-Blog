// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import { unified } from "@astrojs/markdown-remark";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import mdx from "@astrojs/mdx";

export default defineConfig({
  fonts: [
    {
      name: "Share Tech",
      cssVariable: "--font-share-tech",
      provider: fontProviders.google(),
      weights: [400],
      styles: ["normal"],
      subsets: ["latin"],
    },
    {
      name: "Tilt Neon",
      cssVariable: "--font-heading",
      provider: fontProviders.google(),
      weights: [400],
      styles: ["normal"],
      subsets: ["latin"],
    },
    {
      name: "Atkinson Hyperlegible Next",
      cssVariable: "--font-atkinson",
      provider: fontProviders.google(),
      weights: [400],
      styles: ["normal"],
      subsets: ["latin"],
    },
  ],

  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex],
    }),
  },

  integrations: [mdx()],

  image: {
    responsiveStyles: true,
  },
});
