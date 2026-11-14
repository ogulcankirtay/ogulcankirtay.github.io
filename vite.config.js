import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Repo is meant to be named <username>.github.io, so the site lives at the root.
// If you deploy from a repo with another name, set base to '/<repo-name>/'.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/',
})
