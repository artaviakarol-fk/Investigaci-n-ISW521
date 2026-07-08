<script>
  import { cart } from './cart.svelte.js';
  import CartItem from './CartItem.svelte';
  import UpdateLog from './UpdateLog.svelte';

  let errorMessage = $state('');

  /** @param {number} id @param {number} quantity */
  function handleQuantityChange(id, quantity) {
    try {
      cart.updateQuantity(id, quantity);
      errorMessage = '';
    } catch (err) {
      errorMessage = /** @type {Error} */ (err).message;
    }
  }

  /** @param {number | undefined} value */
  function handleTaxRateChange(value) {
    if (value === undefined) return;
    try {
      cart.taxRate = value;
      errorMessage = '';
    } catch (err) {
      errorMessage = /** @type {Error} */ (err).message;
    }
  }
</script>

<section class="cart">
  <h2>Carrito de compras</h2>

  <ul class="items">
    {#each cart.items as item (item.id)}
      <CartItem
        {item}
        onRemove={() => cart.removeItem(item.id)}
        onQuantityChange={(quantity) => handleQuantityChange(item.id, quantity)}
      />
    {/each}
  </ul>

  {#if errorMessage}
    <p class="error" role="alert">{errorMessage}</p>
  {/if}

  <div class="totals">
    <p>Subtotal: ₡{cart.subtotal.toLocaleString('es-CR')}</p>
    <label>
      IVA ({(cart.taxRate * 100).toFixed(0)}%)
      <input
        type="number"
        step="0.01"
        min="0"
        max="1"
        bind:value={() => cart.taxRate, handleTaxRateChange}
      />
    </label>
    <p>Impuesto: ₡{cart.tax.toLocaleString('es-CR')}</p>
    <p class="total">Total: ₡{cart.total.toLocaleString('es-CR')}</p>
  </div>

  <UpdateLog />
</section>

<style>
  .cart {
    max-width: 32rem;
    margin: 0 auto;
    font-family: system-ui, sans-serif;
  }
  .items {
    list-style: none;
    padding: 0;
  }
  .totals {
    margin-top: 1rem;
    display: grid;
    gap: 0.35rem;
  }
  .total {
    font-weight: bold;
    font-size: 1.1rem;
  }
  .error {
    color: #b91c1c;
    background: #fef2f2;
    padding: 0.5rem;
    border-radius: 0.4rem;
  }
</style>
