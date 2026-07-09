import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

// Este archivo no lo usa Vite para compilar (eso ya lo hace
// vite.config.js). Existe para que herramientas externas —el
// language server de la extension de Svelte en VS Code, por
// ejemplo— puedan confirmar la configuracion del proyecto sin
// tener que interpretar vite.config.js por su cuenta.
export default {
  preprocess: vitePreprocess(),
};
