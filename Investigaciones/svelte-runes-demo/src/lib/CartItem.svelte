<script>
  /**
   * $props() reemplaza `export let` (sintaxis de Svelte 4). Cada prop es una
   * senal reactiva de solo lectura: si el padre cambia `item`, este
   * componente se actualiza sin volver a ejecutar todo su bloque <script>.
   * @type {{
   *   item: { id: number, name: string, price: number, quantity: number },
   *   onRemove: () => void,
   *   onQuantityChange: (quantity: number) => void
   * }}
   */
  let { item, onRemove, onQuantityChange } = $props();

  // Nota importante: un <input type="number"> con un `value={...}` de una
  // sola via (sin bind:) no queda sincronizado de forma confiable con el
  // DOM real, porque el navegador maneja el valor del input como string.
  // La forma correcta y documentada por Svelte es `bind:value`, que ademas
  // coacciona automaticamente el resultado a numero. Usamos la variante de
  // "function bindings" (getter, setter) de Svelte 5 para poder validar en
  // `onQuantityChange` antes de aceptar el cambio.
</script>

<li class="cart-item">
  <span class="name">{item.name}</span>
  <span class="price">₡{item.price.toLocaleString('es-CR')}</span>

  <input
    class="quantity"
    type="number"
    min="0"
    bind:value={
      () => item.quantity,
      (quantity) => {
        if (quantity !== undefined) onQuantityChange(quantity);
      }
    }
  />

  <button
    class="remove"
    type="button"
    onclick={onRemove}
    aria-label={`Eliminar ${item.name}`}
  >
    ✕
  </button>
</li>

<style>
  .cart-item {
    display: grid;
    grid-template-columns: 1fr auto 4rem auto;
    align-items: center;
    gap: 0.9rem;
    padding: 0.7rem 0.9rem;
    border-bottom: 1px solid var(--border);
    transition: background-color 150ms ease;
  }

  .cart-item:last-child {
    border-bottom: none;
  }

  .cart-item:hover {
    background: var(--surface);
  }

  .name {
    font-size: 0.9rem;
    color: var(--text);
  }

  .price {
    font-family: var(--font-mono);
    font-size: 0.85rem;
    color: var(--muted);
  }

  .quantity {
    width: 100%;
    padding: 0.3rem 0.4rem;
    text-align: center;
    background: var(--surface-raised);
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
    color: var(--text);
    font-family: var(--font-mono);
  }

  .quantity:focus-visible {
    border-color: var(--amber);
  }

  .remove {
    display: grid;
    place-items: center;
    width: 1.9rem;
    height: 1.9rem;
    background: transparent;
    border: none;
    border-radius: 999px;
    color: var(--muted);
    cursor: pointer;
    transition: background-color 150ms ease, color 150ms ease;
  }

  .remove:hover {
    background: rgba(239, 68, 68, 0.15);
    color: var(--danger);
  }
</style>
