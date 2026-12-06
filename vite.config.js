import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Set base to './' so the build works on any static host or sub-path (e.g. GitHub Pages).
export default defineConfig({
  base: './',
  plugins: [react()],
})
