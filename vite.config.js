import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    modulePreload: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          const normalizedId = id.replace(/\\/g, '/');

          if (normalizedId.includes('vite/preload-helper')) return 'vendor';

          if (!normalizedId.includes('node_modules')) return undefined;

          if (
            normalizedId.includes('/react/') ||
            normalizedId.includes('/react-dom/') ||
            normalizedId.includes('/scheduler/')
          ) {
            return 'react';
          }

          if (
            normalizedId.includes('/three/') ||
            normalizedId.includes('/three-stdlib/') ||
            normalizedId.includes('/@react-three/') ||
            normalizedId.includes('/@monogrid/') ||
            normalizedId.includes('/@use-gesture/') ||
            normalizedId.includes('/camera-controls/') ||
            normalizedId.includes('/detect-gpu/') ||
            normalizedId.includes('/fflate/') ||
            normalizedId.includes('/glsl-noise/') ||
            normalizedId.includes('/hls.js/') ||
            normalizedId.includes('/its-fine/') ||
            normalizedId.includes('/ktx-parse/') ||
            normalizedId.includes('/maath/') ||
            normalizedId.includes('/meshline/') ||
            normalizedId.includes('/potpack/') ||
            normalizedId.includes('/react-composer/') ||
            normalizedId.includes('/react-reconciler/') ||
            normalizedId.includes('/react-use-measure/') ||
            normalizedId.includes('/stats-gl/') ||
            normalizedId.includes('/stats.js/') ||
            normalizedId.includes('/suspend-react/') ||
            normalizedId.includes('/three-mesh-bvh/') ||
            normalizedId.includes('/troika-') ||
            normalizedId.includes('/tunnel-rat/') ||
            normalizedId.includes('/use-sync-external-store/') ||
            normalizedId.includes('/webgl-sdf-generator/') ||
            normalizedId.includes('/zustand/')
          ) {
            return 'three';
          }

          return 'vendor';
        },
      },
    },
  },
});
