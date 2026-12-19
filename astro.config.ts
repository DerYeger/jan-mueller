import { fileURLToPath } from 'node:url'

import { unified } from '@astrojs/markdown-remark'
import mdx from '@astrojs/mdx'
import react from '@astrojs/react'
import sitemap from '@astrojs/sitemap'
import vue from '@astrojs/vue'
import tailwindcss from '@tailwindcss/vite'
import expressiveCode from 'astro-expressive-code'
import icon from 'astro-icon'
import mermaid from 'astro-mermaid'
import robotsTxt from 'astro-robots-txt'
import { defineConfig } from 'astro/config'
import autolinkHeadings from 'rehype-autolink-headings'
import rehypeExternalLinks from 'rehype-external-links'
import rehypeSlug from 'rehype-slug'
import { comlink } from 'vite-plugin-comlink'

import { autolinkConfig } from './plugins/rehype-autolink-config'
import { remarkReadingTime } from './plugins/remark-reading-time.js'

// https://astro.build/config
export default defineConfig({
  site: 'https://janmueller.dev',
  server: {
    host: true,
  },
  build: {
    inlineStylesheets: 'auto',
  },
  integrations: [
    icon(),
    mermaid({
      autoTheme: false,
      theme: 'neutral',
    }),
    expressiveCode({
      themes: ['gruvbox-dark-medium'],
      styleOverrides: {
        frames: {
          // matches shadow-md
          frameBoxShadowCssValue:
            'rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px',
        },
      },
    }),
    mdx({
      extendMarkdownConfig: true,
    }),
    vue(),
    react(),
    sitemap({
      filter: (page) => !page.includes('/external/'),
    }),
    robotsTxt(),
  ],
  vite: {
    resolve: {
      alias: [
        {
          find: /^mermaid$/,
          replacement: fileURLToPath(new URL('./src/utils/mermaid.ts', import.meta.url)),
        },
      ],
    },
    plugins: [comlink(), tailwindcss()],
    worker: {
      plugins: () => [comlink()],
    },
  },
  prefetch: {
    prefetchAll: true,
  },
  markdown: {
    processor: unified({
      gfm: true,
      remarkPlugins: [remarkReadingTime],
      rehypePlugins: [
        rehypeSlug,
        [autolinkHeadings, autolinkConfig],
        [
          rehypeExternalLinks,
          {
            target: '_blank',
            rel: 'noreferrer',
          },
        ],
      ],
    }),
  },
})
