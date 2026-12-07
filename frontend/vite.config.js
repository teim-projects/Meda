import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rolldownOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('src/data/maharashtraDistricts')) {
            return 'maharashtra-gis';
          }
          if (!id.includes('node_modules')) return undefined;
          if (id.includes('react-router') || id.includes('/react-dom/') || id.includes('\\react-dom\\') || id.includes('/react/') || id.includes('\\react\\') || id.includes('scheduler')) {
            return 'react-vendor';
          }
          if (id.includes('@mui') || id.includes('@emotion')) {
            return 'mui-vendor';
          }
          if (id.includes('lucide-react')) {
            return 'icons';
          }
          if (id.includes('axios')) {
            return 'http-vendor';
          }
          return undefined;
        },
      },
    },
  },
});
