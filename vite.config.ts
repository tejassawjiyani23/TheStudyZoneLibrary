import { defineConfig } from 'vite'
import path from 'path'

export default defineConfig(async () => {
  // Load the ESM-only plugin using dynamic import to avoid require() errors
  const react = (await import('@vitejs/plugin-react')).default

  return {
    plugins: [react()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, 'src'),
      },
    },
  }
})
