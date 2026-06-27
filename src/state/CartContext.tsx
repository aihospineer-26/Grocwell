import React, { createContext, useContext, useMemo, useState } from 'react';
import { useCatalog } from './CatalogContext';

type CartContextValue = {
  quantities: Record<string, number>;
  getQuantity: (productId: string) => number;
  increment: (productId: string) => void;
  decrement: (productId: string) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const { getProductById } = useCatalog();
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  const increment = (productId: string) => {
    const product = getProductById(productId);
    setQuantities((prev) => {
      const current = prev[productId] ?? 0;
      if (product && current >= product.stock) return prev;
      return { ...prev, [productId]: current + 1 };
    });
  };

  const decrement = (productId: string) => {
    setQuantities((prev) => {
      const current = prev[productId] ?? 0;
      if (current <= 1) {
        const next = { ...prev };
        delete next[productId];
        return next;
      }
      return { ...prev, [productId]: current - 1 };
    });
  };

  const getQuantity = (productId: string) => quantities[productId] ?? 0;

  const clearCart = () => setQuantities({});

  const { totalItems, totalPrice } = useMemo(() => {
    let items = 0;
    let price = 0;
    for (const [productId, qty] of Object.entries(quantities)) {
      const product = getProductById(productId);
      if (!product) continue;
      items += qty;
      price += product.price * qty;
    }
    return { totalItems: items, totalPrice: price };
  }, [quantities, getProductById]);

  return (
    <CartContext.Provider
      value={{ quantities, getQuantity, increment, decrement, clearCart, totalItems, totalPrice }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
}
