import { defineConfig } from 'vite'

export default defineConfig({
  server: {
    fs: {
      deny: [
        '.env', '.env.*', '*.{crt,pem}', '**/.git/**',
        '**/skills/**', '**/image.config.json', '**/.work/**', '**/.vercel/**',
      ],
    },
    watch: { ignored: ['**/skills/**', '**/.work/**', '**/art/originals/**'] },
  },
})
