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
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
    build: {
      // Don't inline images as base64 — serve optimized versions from /optimized/
      assetsInlineLimit: 0,
      // Enable CSS code splitting
      cssCodeSplit: true,
      // Optimize chunk sizes for better caching
      rollupOptions: {
        output: {
          // Content-hash filenames for long-term caching
          assetFileNames: 'assets/[name]-[hash][extname]',
          chunkFileNames: 'assets/[name]-[hash].js',
          entryFileNames: 'assets/[name]-[hash].js',
          // Manual chunk splitting for optimal loading
          manualChunks: {
            // Vendor: React core (shared across all routes)
            'vendor-react': ['react', 'react-dom', 'react-router-dom'],
            // Animation libraries (loaded on most pages)
            'vendor-animation': ['motion', 'gsap', 'lenis'],
            // Icons (loaded everywhere)
            'vendor-icons': ['lucide-react'],
          },
        },
      },
      // Target modern browsers for smaller output
      target: 'es2020',
      // Minification
      minify: 'esbuild' as const,
    },
  };
});
