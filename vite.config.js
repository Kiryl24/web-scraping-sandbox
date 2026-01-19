import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
    plugins: [vue()],
    base: '/web-scraping-sandbox/', // ZMIEŃ NA: '/nazwa-twojego-repo/'
})