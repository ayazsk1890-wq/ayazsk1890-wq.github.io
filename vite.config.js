import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  // Deploying to GitHub Pages at https://username.github.io/repo-name/?
  // Uncomment the next line and use your repository name.
  // base: '/repo-name/',
})
