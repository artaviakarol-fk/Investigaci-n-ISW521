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
    grid-template-columns: 1fr auto 4.5rem auto;
    align-items: center;
    gap: 0.75rem;
    padding: 0.5rem 0;
    border-bottom: 1px solid #eee;
  }
  .quantity {
    width: 100%;
    padding: 0.25rem;
  }
  .remove {
    background: none;
    border: none;
    color: #b91c1c;
    cursor: pointer;
    font-size: 1rem;
  }
</style>
