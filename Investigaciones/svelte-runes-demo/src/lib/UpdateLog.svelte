<script>
  import { untrack } from 'svelte';
  import { cart } from './cart.svelte.js';

  /** @type {string[]} */
  let log = $state([]);

  // $effect se re-ejecuta UNICAMENTE cuando alguna de sus dependencias
  // reactivas leidas dentro del bloque cambia (aqui: cart.total). No corre en
  // cada render del arbol de componentes ni necesita un array de
  // dependencias declarado a mano como useEffect en React: el compilador
  // registra automaticamente que este efecto depende de `cart.total`.
  //
  // Bug real que este comentario predijo y el codigo cometio de todos
  // modos: `[...log, entrada]` LEE `log` dentro del mismo efecto que lo
  // ESCRIBE. Cada escritura volvia a disparar el efecto -> ciclo infinito
  // -> Svelte lanza "effect_update_depth_exceeded" durante el montaje y el
  // scheduler de reactividad de toda la app queda trabado (por eso nada
  // se recalculaba despues, aunque los inputs seguian mostrando lo que el
  // usuario tecleaba: eso lo hace el navegador de forma nativa).
  //
  // Arreglo: usamos `untrack()` para leer `log` SIN suscribirnos a el.
  // El efecto entonces solo depende de `cart.total`, que es lo unico que
  // debe disparar una nueva linea en el registro.
  $effect(() => {
    const entrada = `Total recalculado -> ₡${cart.total.toLocaleString('es-CR')}`;
    untrack(() => {
      log = [...log, entrada].slice(-5);
    });
  });
</script>

<aside class="update-log">
  <h3>Registro de reactividad</h3>
  <p class="hint">
    Cada linea aparece solo cuando cambia el total. Svelte actualiza
    directamente el nodo del DOM afectado; no compara un Virtual DOM completo.
  </p>
  <ul>
    {#each log as entrada, i (i)}
      <li>{entrada}</li>
    {/each}
  </ul>
</aside>

<style>
  .update-log {
    margin-top: 1rem;
    padding: 0.75rem 1rem;
    background: #fff7ed;
    border-radius: 0.5rem;
    font-size: 0.85rem;
  }
  .hint {
    color: #7c5a2e;
    margin: 0.25rem 0 0.5rem;
  }
  ul {
    margin: 0;
    padding-left: 1.1rem;
  }
</style>
