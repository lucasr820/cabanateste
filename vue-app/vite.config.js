import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [vue()],
  // As fotos só precisam ir para a pasta dist, não para o build de servidor.
  build: { copyPublicDir: !isSsrBuild },
}))
