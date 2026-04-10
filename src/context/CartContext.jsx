import React, { useState, useMemo, useCallback } from 'react';
import { CartContext } from './cartContext.js';
import {
  addItem,
  removeItem,
  setItemQuantity,
  clearCartItems,
  getCartTotal,
  getTotalUnits,
  getLineItemCount,
} from '../utils/cartLogic';

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);
  const toggleCart = useCallback(() => setIsCartOpen((v) => !v), []);

  const addToCart = useCallback((product, quantity = 1) => {
    setCartItems((prev) => addItem(prev, product, quantity));
  }, []);

  const removeFromCart = useCallback((productId) => {
    setCartItems((prev) => removeItem(prev, productId));
  }, []);

  const updateQuantity = useCallback((productId, quantity) => {
    setCartItems((prev) => {
      const item = prev.find((i) => i.id === productId);
      const maxStock = item && Number.isFinite(item.stock) ? item.stock : Infinity;
      return setItemQuantity(prev, productId, quantity, maxStock);
    });
  }, []);

  const clearCart = useCallback(() => {
    setCartItems(clearCartItems());
  }, []);

  const getItemQuantity = useCallback(
    (productId) => {
      const item = cartItems.find((i) => i.id === productId);
      return item ? item.quantity : 0;
    },
    [cartItems]
  );

  const totalPrice = useMemo(() => getCartTotal(cartItems), [cartItems]);
  const totalUnits = useMemo(() => getTotalUnits(cartItems), [cartItems]);
  const lineItemCount = useMemo(() => getLineItemCount(cartItems), [cartItems]);

  const value = useMemo(
    () => ({
      cartItems,
      isCartOpen,
      openCart,
      closeCart,
      toggleCart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      getItemQuantity,
      getTotalPrice: () => totalPrice,
      getTotalItems: () => totalUnits,
      getLineItemCount: () => lineItemCount,
    }),
    [
      cartItems,
      isCartOpen,
      openCart,
      closeCart,
      toggleCart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      getItemQuantity,
      totalPrice,
      totalUnits,
      lineItemCount,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
