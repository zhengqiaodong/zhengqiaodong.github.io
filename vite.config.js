import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// base 设为 '/'，对应 username.github.io 根路径部署
// 若以后部署到子路径（如 /blog/），把这里改成 '/blog/'
export default defineConfig({
  plugins: [vue()],
  base: '/',
})
