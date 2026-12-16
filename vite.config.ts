import { dirname, resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

const isSingleFile = process.env.SINGLEFILE === '1'
const isCompactPreview = process.env.PREVIEW_COMPACT === '1'

const compactPreviewAssetsPlugin = {
  name: 'compact-preview-assets',
  enforce: 'pre' as const,
  resolveId(source: string, importer?: string) {
    if (
      source.startsWith('./images/') &&
      importer &&
      importer.replaceAll('\\', '/').endsWith('/src/assets/index.ts')
    ) {
      return resolve(dirname(importer), source.replace('./images/', './images-preview/'))
    }
    return null
  },
}

export default defineConfig({
  base: process.env.BASE_PATH || './',
  plugins: [
    ...(isCompactPreview ? [compactPreviewAssetsPlugin] : []),
    react(),
    tailwindcss(),
    ...(isSingleFile ? [viteSingleFile()] : []),
  ],
  build: {
    outDir: isSingleFile ? 'dist-single' : 'dist',
    assetsInlineLimit: isSingleFile ? 100_000_000 : 4096,
  },
})
