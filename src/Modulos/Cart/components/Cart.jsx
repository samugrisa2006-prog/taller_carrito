import React from 'react';
import { useCart } from '../../../context/useCart';
import { openWhatsAppOrder, getWhatsAppNumber } from '../../../utils/whatsappOrder';

const formatMoney = (value) =>
  `$${Number(value).toLocaleString('es-CO', { maximumFractionDigits: 0 })}`;

const Cart = () => {
  const {
    cartItems,
    isCartOpen,
    closeCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotalPrice,
    getTotalItems,
    getLineItemCount,
  } = useCart();

  const total = getTotalPrice();
  const units = getTotalItems();
  const lines = getLineItemCount();
  const hasPhone = Boolean(getWhatsAppNumber());

  const handleWhatsApp = () => {
    if (!cartItems.length) return;
    openWhatsAppOrder(cartItems, { storeName: 'JORDAN — Productos orgánicos' });
  };

  if (!isCartOpen) return null;

  return (
    <>
      <button
        type="button"
        className="cart-overlay"
        aria-label="Cerrar carrito"
        onClick={closeCart}
      />
      <aside className="cart-panel" role="dialog" aria-labelledby="cart-title">
        <div className="cart-panel-header">
          <h2 id="cart-title">Tu carrito</h2>
          <button type="button" className="cart-close-btn" onClick={closeCart} aria-label="Cerrar">
            ×
          </button>
        </div>

        {cartItems.length === 0 ? (
          <p className="cart-empty">El carrito está vacío.</p>
        ) : (
          <>
            <p className="cart-summary-line">
              {lines} producto{lines !== 1 ? 's' : ''} · {units} unidad{units !== 1 ? 'es' : ''}
            </p>
            <ul className="cart-list">
              {cartItems.map((item) => {
                const subtotal = item.price * item.quantity;
                const max = Number.isFinite(item.stock) ? item.stock : null;
                return (
                  <li key={item.id} className="cart-line">
                    <div className="cart-line-info">
                      <span className="cart-line-name">{item.name}</span>
                      <span className="cart-line-meta">
                        {formatMoney(item.price)} c/u · {formatMoney(subtotal)}
                      </span>
                    </div>
                    <div className="cart-line-actions">
                      <div className="cart-qty">
                        <button
                          type="button"
                          aria-label="Menos"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          −
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          aria-label="Más"
                          disabled={max != null && item.quantity >= max}
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        className="cart-remove-btn"
                        onClick={() => removeFromCart(item.id)}
                      >
                        Quitar
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </>
        )}

        <div className="cart-panel-footer">
          <div className="cart-total-row">
            <span>Total</span>
            <strong>{formatMoney(total)}</strong>
          </div>
          <div className="cart-footer-actions">
            <button
              type="button"
              className="cart-btn cart-btn-ghost"
              disabled={!cartItems.length}
              onClick={() => {
                clearCart();
              }}
            >
              Vaciar carrito
            </button>
            <button
              type="button"
              className="cart-btn cart-btn-primary"
              disabled={!cartItems.length || !hasPhone}
              onClick={handleWhatsApp}
              title={!hasPhone ? 'Configura VITE_WHATSAPP_NUMERO en .env' : ''}
            >
              Pedido por WhatsApp
            </button>
          </div>
          {!hasPhone && (
            <p className="cart-env-hint">Añade VITE_WHATSAPP_NUMERO en tu archivo .env</p>
          )}
        </div>
      </aside>
    </>
  );
};

export default Cart;
