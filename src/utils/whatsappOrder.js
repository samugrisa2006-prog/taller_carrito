const WHATSAPP_ENV_KEYS = ['VITE_WHATSAPP_NUMERO', 'VITE_PHONE_NUMBER'];

export function getWhatsAppNumber() {
  for (const key of WHATSAPP_ENV_KEYS) {
    const raw = import.meta.env[key];
    if (raw != null && String(raw).trim() !== '') {
      return String(raw).replace(/\D/g, '');
    }
  }
  return '';
}

function formatMoney(value) {
  return `$${Number(value).toLocaleString('es-CO', { maximumFractionDigits: 0 })}`;
}

/**
 * Arma el texto del pedido para WhatsApp.
 */
export function buildOrderMessage(cartItems, options = {}) {
  const storeName = options.storeName ?? 'JORDAN — Tienda';
  if (!cartItems.length) return '';

  const lines = cartItems.map((item, i) => {
    const subtotal = item.price * item.quantity;
    const unit = formatMoney(item.price);
    const sub = formatMoney(subtotal);
    return `${i + 1}. *${item.name}*\n   Cantidad: ${item.quantity} × ${unit} = ${sub}`;
  });

  const total = formatMoney(
    cartItems.reduce((s, item) => s + item.price * item.quantity, 0)
  );

  return [
    `🛒 *Pedido — ${storeName}*`,
    '',
    '────────────────',
    ...lines,
    '────────────────',
    '',
    `💰 *Total: ${total}*`,
    '',
    '_Pedido generado desde la tienda online._',
  ].join('\n');
}

export function buildWhatsAppOrderUrl(cartItems, options = {}) {
  const phone = getWhatsAppNumber();
  if (!phone) return null;
  const text = buildOrderMessage(cartItems, options);
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

export function openWhatsAppOrder(cartItems, options = {}) {
  const url = buildWhatsAppOrderUrl(cartItems, options);
  if (!url) {
    console.warn('No hay número de WhatsApp en .env (VITE_WHATSAPP_NUMERO o VITE_PHONE_NUMBER).');
    return false;
  }
  window.open(url, '_blank', 'noopener,noreferrer');
  return true;
}
