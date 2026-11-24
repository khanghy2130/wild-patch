import { defineConfig } from 'vite';

export default defineConfig({
  root: '.',
  server: {
    host: true, // Listens on 0.0.0.0 so Docker can forward traffic
    port: 5173,
    strictPort: true,
    hmr: {
      // Set this to the port you access in your browser
      clientPort: 5173,
    },
  },
});
