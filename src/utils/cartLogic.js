/**
 * Lógica pura del carrito: agregar, quitar, cantidad, vaciar, totales y conteos.
 */

export function addItem(cartItems, product, quantity = 1) {
  const maxQty = Number.isFinite(product.stock) ? product.stock : Infinity;
  const safeQty = Math.max(0, Math.floor(quantity));
  if (safeQty === 0) return cartItems;

  const existing = cartItems.find((item) => item.id === product.id);
  const currentQty = existing ? existing.quantity : 0;
  const nextQty = Math.min(currentQty + safeQty, maxQty);

  if (nextQty <= 0) return cartItems;

  if (existing) {
    return cartItems.map((item) =>
      item.id === product.id ? { ...item, quantity: nextQty } : item
    );
  }

  return [...cartItems, { ...product, quantity: Math.min(safeQty, maxQty) }];
}

export function removeItem(cartItems, productId) {
  return cartItems.filter((item) => item.id !== productId);
}

export function setItemQuantity(cartItems, productId, quantity, maxStock = Infinity) {
  const exists = cartItems.some((item) => item.id === productId);
  if (!exists) return cartItems;

  const maxQty = Number.isFinite(maxStock) ? maxStock : Infinity;
  const q = Math.floor(quantity);
  if (q <= 0) return removeItem(cartItems, productId);
  const capped = Math.min(Math.max(1, q), maxQty);
  return cartItems.map((item) =>
    item.id === productId ? { ...item, quantity: capped } : item
  );
}

export function clearCartItems() {
  return [];
}

export function getCartTotal(cartItems) {
  return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

/** Suma de unidades (todas las cantidades). */
export function getTotalUnits(cartItems) {
  return cartItems.reduce((sum, item) => sum + item.quantity, 0);
}

/** Cantidad de líneas / productos distintos en el carrito. */
export function getLineItemCount(cartItems) {
  return cartItems.length;
}
