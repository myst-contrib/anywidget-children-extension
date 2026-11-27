import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    target: 'baseline-widely-available',
    lib: {
      name: 'filtered-table',
      entry: 'src/index.jsx',
      formats: ['es'],
    },
  },
  plugins: [react()],
});
