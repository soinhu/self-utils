import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'
import { fileURLToPath } from 'url'

const __dirname = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig(({ command, mode }) => {
  if (command === 'serve' || mode === 'demo') {
    return {
      plugins: [vue()],
      resolve: {
        alias: {
          '@': resolve(__dirname, 'src'),
        },
      },
      ...(mode === 'demo'
        ? {
            build: {
              outDir: 'dist-demo',
            },
          }
        : {
            server: {
              port: 3000,
              open: true,
            },
          }),
    }
  }

  return {
    plugins: [vue()],
    resolve: {
      alias: {
        '@': resolve(__dirname, 'src'),
      },
    },
    build: {
      outDir: 'dist',
      lib: {
        entry: resolve(__dirname, 'src/components/index.ts'),
        name: 'SelfUtils',
        fileName: (format) => `self-utils.${format}.js`,
        formats: ['es', 'umd'],
      },
      rollupOptions: {
        external: ['vue'],
        output: {
          globals: {
            vue: 'Vue',
          },
          assetFileNames: (assetInfo) => {
            if (assetInfo.name === 'style.css') {
              return 'style.css'
            }
            return assetInfo.name || ''
          },
        },
      },
    },
  }
})
