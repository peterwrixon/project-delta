import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

export default defineConfig({
  site: 'https://deltapolicy.org.uk',
  output: 'static',
  trailingSlash: 'ignore',
  markdown: {
    gfm: false,
    remarkPlugins: [[remarkGfm, { singleTilde: false }], remarkMath],
    rehypePlugins: [rehypeKatex],
  },
  integrations: [
    mdx({
      gfm: false,
      remarkPlugins: [[remarkGfm, { singleTilde: false }], remarkMath],
      rehypePlugins: [rehypeKatex],
    }),
    sitemap(),
  ],
});
