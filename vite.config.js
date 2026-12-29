import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

function finalizeSingleFile() {
  return {
    name: 'finalize-singlefile',
    closeBundle() {
      const source = resolve('dist/index.html')
      if (!existsSync(source)) return
      const html = readFileSync(source, 'utf8')
        .replaceAll('<script type="module" crossorigin>', '<script defer>')
        .replaceAll('<script type="module">', '<script defer>')
        .replaceAll('<script>', '<script defer>')
      writeFileSync(source, html)
      writeFileSync(resolve('dist/404.html'), html)
      writeFileSync(resolve('EpiLab.html'), html)
    },
  }
}

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), viteSingleFile(), finalizeSingleFile()],
  build: {
    assetsInlineLimit: 100000000,
    cssCodeSplit: false,
    modulePreload: false,
    rollupOptions: {
      output: {
        format: 'iife',
        inlineDynamicImports: true,
        name: 'EpiLab',
      },
    },
  },
})
