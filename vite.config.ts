import adapterStatic from '@sveltejs/adapter-static'
import vercel from '@sveltejs/adapter-vercel'
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte'
import tailwindcss from '@tailwindcss/vite'
import { sveltekit } from '@sveltejs/kit/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  build: { reportCompressedSize: false },
  plugins: [
    tailwindcss(),
    sveltekit({
      alias: { '$lib': 'src/lib' },
      preprocess: vitePreprocess(),
      adapter: process.env.PAYSUM_TARGET === 'node' ? adapterStatic({ pages: 'dist/public', precompress: true }) : vercel({ runtime: 'nodejs24.x' }),
    }),
  ],
  ssr: { noExternal: ['@lucide/svelte'] },
})
