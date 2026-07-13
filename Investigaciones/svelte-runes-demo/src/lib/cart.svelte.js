
/**
 * @typedef {Object} CartItem
 * @property {number} id
 * @property {string} name
 * @property {number} price     Precio unitario en colones
 * @property {number} quantity
 */

/** @type {CartItem[]} */
let items = $state([
  { id: 1, name: 'Teclado mecanico', price: 45000, quantity: 0 },
  { id: 2, name: 'Mouse inalambrico', price: 18000, quantity: 2 },
]);

let taxRate = $state(0.13);

// $derived recalcula automaticamente solo cuando `items` o `taxRate` cambian.
let subtotal = $derived(
  items.reduce((sum, item) => sum + item.price * item.quantity, 0)
);
let tax = $derived(subtotal * taxRate);
let total = $derived(subtotal + tax);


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
