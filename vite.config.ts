import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { vitePluginForArco } from '@arco-plugins/vite-vue'

import vueJsx from '@vitejs/plugin-vue-jsx';
export default defineConfig({
  plugins: [vue(), vueJsx(), vitePluginForArco()],
  build: {
    rollupOptions: {
      external: ['vue'],
    },
    minify: false
  }
})
