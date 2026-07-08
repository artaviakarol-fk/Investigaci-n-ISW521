import { mount } from 'svelte';
import App from './App.svelte';
import './app.css';

// Svelte 5 reemplaza `new App({ target })` por la funcion `mount()`.
const app = mount(App, {
  target: document.getElementById('app'),
});

export default app;
