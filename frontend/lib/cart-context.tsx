'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Cart, createCart, getCart } from './medusa';

interface CartContextType {
  cart: Cart | null;
  cartId: string | null;
  itemCount: number;
  refreshCart: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart | null>(null);
  const [cartId, setCartId] = useState<string | null>(null);

  useEffect(() => {
    // Get or create cart
    const initCart = async () => {
      const storedCartId = localStorage.getItem('cartId');

      if (storedCartId) {
        const existingCart = await getCart(storedCartId);
        if (existingCart) {
          setCart(existingCart);
          setCartId(storedCartId);
          return;
        }
      }

      // Create new cart if none exists
      const newCart = await createCart();
      if (newCart) {
        setCart(newCart);
        setCartId(newCart.id);
        localStorage.setItem('cartId', newCart.id);
      }
    };

    initCart();
  }, []);

  const refreshCart = async () => {
    if (cartId) {
      const updatedCart = await getCart(cartId);
      if (updatedCart) {
        setCart(updatedCart);
      }
    }
  };

  const itemCount = cart?.items?.reduce((total, item) => total + item.quantity, 0) || 0;

  return (
    <CartContext.Provider value={{ cart, cartId, itemCount, refreshCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
