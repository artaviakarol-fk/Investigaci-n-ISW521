<script>
  import Cart from './lib/Cart.svelte';
</script>

<main>
  <h1>Svelte 5: reactividad sin Virtual DOM</h1>
  <p class="subtitle">
    ISW-521 · Demostracion tecnica en vivo
  </p>
  <Cart />
</main>

<style>
  main {
    max-width: 40rem;
    margin: 2rem auto;
    padding: 0 1rem;
    font-family: system-ui, sans-serif;
    text-align: center;
  }
  h1 {
    color: #ff3e00;
    margin-bottom: 0.25rem;
  }
  .subtitle {
    color: #555;
    margin-top: 0;
  }
</style>
