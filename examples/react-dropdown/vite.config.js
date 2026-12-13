import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Relative paths, so the build also works in a subfolder such as
  // https://rajuahmed1705.github.io/bangladesh-address/ on GitHub Pages
  base: './',
  plugins: [react()],
})
