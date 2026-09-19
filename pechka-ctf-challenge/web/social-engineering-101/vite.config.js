import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

export default defineConfig({
  base: '/techhuntttttt/',
  plugins: [svelte()],
  server: {
    port: 5173
  }
});
