import node from '@sveltejs/adapter-node'
import vercel from '@sveltejs/adapter-vercel'
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte'
import tailwindcss from '@tailwindcss/vite'
import { sveltekit } from '@sveltejs/kit/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    tailwindcss(),
    sveltekit({
      alias: { '$lib': 'src/lib' },
      preprocess: vitePreprocess(),
      adapter: process.env.PAYSUM_TARGET === 'node' ? node({ out: 'dist' }) : vercel({ runtime: 'nodejs24.x' }),
    }),
  ],
  ssr: { noExternal: ['@lucide/svelte'] },
})
