// File: vite.config.js
// EN: Vite build and development server configuration for this React project.
// HI: Is React project ke liye Vite build aur dev server ki configuration file.

// EN: Import the React Vite plugin and Vite's config helper.
// HI: React Vite plugin aur Vite ka defineConfig helper import kar rahe hain.
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// EN: Export the Vite configuration enabling React Fast Refresh and JSX support.
// HI: Vite config export kar rahe hain jo React Fast Refresh aur JSX support enable karta hai.
// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
})
