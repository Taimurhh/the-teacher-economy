import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Default `/` for Vercel / local. GitHub Pages sets BASE_PATH=/the-teacher-economy/
const base = process.env.BASE_PATH || '/'

// https://vite.dev/config/
export default defineConfig({
  base,
  plugins: [react()],
})
