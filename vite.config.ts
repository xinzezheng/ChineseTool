import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    optimizeDeps: {
      include: ['react', 'react-dom', 'lucide-react', 'jspdf', 'html-to-image'],
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            'react-vendor': ['react', 'react-dom'],
            'icons': ['lucide-react'],
          },
        },
      },
      // 首屏不需要的模块不预加载：导出库（jspdf / html-to-image，约 400KB）
      // 只有用户点「导出」时才动态 import，之前因为它出现在 manualChunks 里，
      // Vite 会把对应的 chunk 当作入口依赖写进 modulepreload，导致每次打开
      // 网站都无条件下载这 400KB。现在由动态 import 自然按需加载。
      modulePreload: {
        polyfill: false,
        resolveDependencies: (_filename, deps) => {
          return deps.filter(d => !/export-vendor|mermaid|katex|elk|cytoscape|html2canvas/.test(d));
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
