<script>
  import { cart } from './cart.svelte.js';
  import CartItem from './CartItem.svelte';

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
  <h2 class="eyebrow">Carrito de compras</h2>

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
    <p class="error" role="alert">⚠ {errorMessage}</p>
  {/if}

  <div class="totals">
    <div class="row">
      <span>Subtotal</span>
      <span class="value">₡{cart.subtotal.toLocaleString('es-CR')}</span>
    </div>

    <div class="row">
      <label for="tax-rate">IVA ({(cart.taxRate * 100).toFixed(0)}%)</label>
      <input
        id="tax-rate"
        class="tax-input"
        type="number"
        step="0.01"
        min="0"
        max="1"
        bind:value={() => cart.taxRate, handleTaxRateChange}
      />
    </div>

    <div class="row">
      <span>Impuesto</span>
      <span class="value">₡{cart.tax.toLocaleString('es-CR')}</span>
    </div>

    <div class="row total">
      <span>Total</span>
      <span class="value">₡{cart.total.toLocaleString('es-CR')}</span>
    </div>
  </div>
</section>

<style>
  .cart {
    padding: 0 1.75rem 1.75rem;
  }

  .eyebrow {
    margin: 0 0 0.75rem;
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--muted);
  }

  .items {
    list-style: none;
    margin: 0 0 0.25rem;
    padding: 0;
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
    overflow: hidden;
    background: var(--bg);
  }

  .error {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    margin: 0.9rem 0 0;
    padding: 0.6rem 0.8rem;
    background: var(--danger-bg);
    color: var(--danger);
    border: 1px solid rgba(239, 68, 68, 0.35);
    border-radius: var(--radius-sm);
    font-size: 0.85rem;
  }

  /* El "recibo": marcado con un borde punteado arriba, como el corte
     de un ticket real de caja. */
  .totals {
    margin-top: 1.25rem;
    padding-top: 1.1rem;
    border-top: 1px dashed var(--border);
    display: grid;
    gap: 0.55rem;
  }

  .row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    font-size: 0.9rem;
    color: var(--muted);
  }

  .row label {
    color: var(--muted);
  }

  .value {
    font-family: var(--font-mono);
    color: var(--text);
  }

  .tax-input {
    width: 4.5rem;
    padding: 0.3rem 0.5rem;
    background: var(--surface-raised);
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
    color: var(--text);
    font-family: var(--font-mono);
    text-align: right;
  }

  .tax-input:focus-visible {
    border-color: var(--amber);
  }

  .total {
    margin-top: 0.25rem;
    padding-top: 0.75rem;
    border-top: 1px solid var(--border);
    font-size: 1.05rem;
    font-weight: 700;
    color: var(--text);
  }

  .total .value {
    color: var(--primary);
    font-size: 1.3rem;
    letter-spacing: -0.01em;
  }
</style>
