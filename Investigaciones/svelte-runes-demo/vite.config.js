import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

// Configuracion minima: un solo plugin, sin opciones extra que no se usan.
export default defineConfig({
  plugins: [svelte()],
});
