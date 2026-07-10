<script>
  import Cart from './lib/Cart.svelte';
</script>

<main>
  <div class="card">
    <div class="accent-bar" aria-hidden="true"></div>

    <header>
      <!-- Icono propio (no es el logo de Svelte): un "spark" que
           representa la reactividad, el elemento distintivo de esta
           demo. Se dibuja como SVG en linea, sin depender de ninguna
           libreria de iconos. -->
      <svg class="spark" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" fill="currentColor" />
      </svg>
      <div>
        <h1>Svelte 5: reactividad sin Virtual DOM</h1>
        <p class="subtitle">ISW-521 · Demostración técnica en vivo</p>
      </div>
    </header>

    <Cart />
  </div>
</main>

<style>
  main {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 2.5rem 1rem;
  }

  .card {
    position: relative;
    width: 100%;
    max-width: 34rem;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    box-shadow:
      0 0 0 1px rgba(255, 62, 0, 0.06),
      0 30px 60px -25px rgba(0, 0, 0, 0.65);
    overflow: hidden;
  }

  /* Barra de acento: el unico "riesgo" visual de la demo, a proposito
     de que sea lo unico llamativo y todo el resto se mantenga sobrio. */
  .accent-bar {
    height: 4px;
    background: linear-gradient(90deg, var(--primary), var(--amber));
  }

  header {
    display: flex;
    align-items: center;
    gap: 0.9rem;
    padding: 1.75rem 1.75rem 1.25rem;
  }

  .spark {
    flex: none;
    width: 2rem;
    height: 2rem;
    color: var(--primary);
  }

  h1 {
    margin: 0;
    font-family: var(--font-mono);
    font-size: 1.15rem;
    font-weight: 700;
    letter-spacing: -0.01em;
    color: var(--text);
  }

  .subtitle {
    margin: 0.2rem 0 0;
    font-size: 0.85rem;
    color: var(--muted);
  }
</style>
