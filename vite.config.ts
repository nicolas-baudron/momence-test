/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import svgr from 'vite-plugin-svgr'
import tsconfigPaths from 'vite-tsconfig-paths'

export default defineConfig({
  plugins: [react(), tailwindcss(), svgr(), tsconfigPaths()],
  server: {
    proxy: {
      '/api/cnb': {
        target: 'https://www.cnb.cz',
        changeOrigin: true,
        rewrite: path =>
          path.replace(
            /^\/api\/cnb/,
            '/en/financial-markets/foreign-exchange-market/central-bank-exchange-rate-fixing/central-bank-exchange-rate-fixing'
          )
      }
    }
  },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    css: true,
    globals: true
  }
})
