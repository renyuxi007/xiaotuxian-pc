import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import ElementPlus from 'unplugin-element-plus/vite'

// https://vite.dev/config/
export default defineConfig({
  resolve: {
    alias: {
      // import.meta.url获取的是当前文件的路径 file:///D:/Desktop/Proj/vue3-rabbit/vite.config.js
      // new URL => file:///D:/Desktop/Proj/vue3-rabbit/src
      // fileURLToPath => D:/Desktop/Proj/vue3-rabbit/src
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        // 修改的element-plus自带的主题 和 样式
        additionalData: `
        @use "@/styles/element/index.scss" as *;
        @use "@/styles/var.scss" as *;
        `,
      },
    },
  },
  plugins: [
    vue(),
    vueDevTools(),
    AutoImport({
      resolvers: [ElementPlusResolver()],
    }),
    Components({
      //  1. 添加
      resolvers: [
        ElementPlusResolver({
          importStyle: 'sass'
        })
      ],
    }),
    ElementPlus({
      useSource: true,
    }),
  ],
})
