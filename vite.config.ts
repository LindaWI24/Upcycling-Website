import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import imagemin from 'vite-plugin-imagemin'


function figmaAssetResolver() {
  return {
    name: 'figma-asset-resolver',
    resolveId(id) {
      if (id.startsWith('figma:asset/')) {
        const filename = id.replace('figma:asset/', '')
        return path.resolve(__dirname, 'src/assets', filename)
      }
    },
  }
}

function copyHtaccess() {
  return {
    name: 'copy-htaccess',
    writeBundle() {
      const source = path.resolve(__dirname, 'public/.htaccess')
      const dest = path.resolve(__dirname, 'dist/.htaccess')
      fs.copyFileSync(source, dest)
      console.log('✓ .htaccess copied to dist/')
    }
  }
}

export default defineConfig({
  plugins: [
    figmaAssetResolver(),
    copyHtaccess(),
    imagemin({
      gifsicle: { optimizationLevel: 7, interlaced: false },
      optipng: { optimizationLevel: 7 },
      mozjpeg: { quality: 75 },
      pngquant: {
        quality: [0.6, 0.8],
        speed: 4,
      },
      svg: {
        multipass: true,
        plugins: [
          {
            name: 'removeViewBox',
            active: false,
          },
        ],
      },
    }),
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      // Alias @ to the src directory
      '@': path.resolve(__dirname, './src'),
    },
  },

  // File types to support raw imports. Never add .css, .tsx, or .ts files to this.
  assetsInclude: ['**/*.svg', '**/*.csv'],
})
