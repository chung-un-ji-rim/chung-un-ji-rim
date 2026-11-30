import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  server: {
    proxy: {
      '/signup': 'http://localhost:3000',
      '/login': 'http://localhost:3000',
      '/logout': 'http://localhost:3000',
      '/me': 'http://localhost:3000',
      '/post': 'http://localhost:3000',
      '/getPosts': 'http://localhost:3000',
      '/getPost': 'http://localhost:3000',
      '/editPost': 'http://localhost:3000',
      '/deletePost': 'http://localhost:3000',
    },
  },
})
