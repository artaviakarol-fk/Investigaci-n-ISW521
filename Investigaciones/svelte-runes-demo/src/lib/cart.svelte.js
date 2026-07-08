// ---------------------------------------------------------------------------
// Estado reactivo compartido, fuera de cualquier componente.
//
// Esto es el punto que mas distingue a Svelte 5 de React: las runas ($state,
// $derived) funcionan en cualquier archivo con extension .svelte.js porque el
// COMPILADOR de Svelte procesa ese archivo igual que un .svelte. No se
// necesita un Context Provider, un custom hook ni una libreria externa
// (Zustand, Redux) solo para compartir estado entre componentes: es
// JavaScript normal importado con `import`.
// ---------------------------------------------------------------------------

/**
 * @typedef {Object} CartItem
 * @property {number} id
 * @property {string} name
 * @property {number} price     Precio unitario en colones
 * @property {number} quantity
 */

/** @type {CartItem[]} */
let items = $state([
  { id: 1, name: 'Teclado mecanico', price: 45000, quantity: 1 },
  { id: 2, name: 'Mouse inalambrico', price: 18000, quantity: 2 },
]);

// Variable candidata ideal para que el docente pida modificarla en vivo
// (por ejemplo: "cambien el IVA a 8%" o "agreguen un descuento").
let taxRate = $state(0.13);

// $derived recalcula automaticamente solo cuando `items` o `taxRate` cambian.
// No hay un array de dependencias que declarar a mano (a diferencia de
// useMemo/useEffect en React): el compilador detecta las lecturas reactivas.
let subtotal = $derived(
  items.reduce((sum, item) => sum + item.price * item.quantity, 0)
);
let tax = $derived(subtotal * taxRate);
let total = $derived(subtotal + tax);

/**
 * API publica del carrito. Se exponen getters (no las variables crudas) para
 * que el estado solo pueda mutarse a traves de metodos explicitos y
 * validados, igual que se protegeria el estado interno de una clase.
 */
export const cart = {
  get items() {
    return items;
  },
  get subtotal() {
    return subtotal;
  },
  get tax() {
    return tax;
  },
  get total() {
    return total;
  },
  get taxRate() {
    return taxRate;
  },
  set taxRate(value) {
    if (value < 0 || value > 1) {
      throw new Error('taxRate debe estar entre 0 y 1');
    }
    taxRate = value;
  },

  /** @param {CartItem} newItem */
  addItem(newItem) {
    if (newItem.quantity <= 0) {
      throw new Error('La cantidad debe ser mayor a cero');
    }
    items.push(newItem);
  },

  /** @param {number} id */
  removeItem(id) {
    items = items.filter((item) => item.id !== id);
  },

  /**
   * Actualiza la cantidad de un item. Lanza un error controlado ante un
   * caso invalido: buen punto para que el docente pida "capturar un caso
   * de error sencillo" durante el Q&A.
   * @param {number} id
   * @param {number} quantity
   */
  updateQuantity(id, quantity) {
    if (quantity < 0) {
      throw new Error('La cantidad no puede ser negativa');
    }
    const item = items.find((i) => i.id === id);
    if (item) item.quantity = quantity;
  },
};
