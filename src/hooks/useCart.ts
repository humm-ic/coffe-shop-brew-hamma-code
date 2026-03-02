import { useEffect, useState } from 'react';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, Cart } from '@/types';

interface CartStore {
  cart: Cart;
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  updateItem: (id: string, updates: Partial<CartItem>) => void;
  clearCart: () => void;
  applyPromo: (code: string) => void;
  removePromo: () => void;
}

const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      cart: {
        items: [],
        subtotal: 0,
        tax: 0,
        discount: 0,
        total: 0,
      },
      addItem: (item) =>
        set((state) => {
          const existingItem = state.cart.items.find((i) => i.id === item.id);
          let items;

          if (existingItem) {
            items = state.cart.items.map((i) =>
              i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i
            );
          } else {
            items = [...state.cart.items, item];
          }

          const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
          const tax = subtotal * 0.08;
          const discount = state.cart.discount;
          const total = subtotal + tax - discount;

          return {
            cart: {
              ...state.cart,
              items,
              subtotal,
              tax,
              total,
            },
          };
        }),
      removeItem: (id) =>
        set((state) => {
          const items = state.cart.items.filter((i) => i.id !== id);
          const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
          const tax = subtotal * 0.08;
          const discount = state.cart.discount;
          const total = subtotal + tax - discount;

          return {
            cart: {
              ...state.cart,
              items,
              subtotal,
              tax,
              total,
            },
          };
        }),
      updateItem: (id, updates) =>
        set((state) => {
          const items = state.cart.items.map((i) => (i.id === id ? { ...i, ...updates } : i));
          const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
          const tax = subtotal * 0.08;
          const discount = state.cart.discount;
          const total = subtotal + tax - discount;

          return {
            cart: {
              ...state.cart,
              items,
              subtotal,
              tax,
              total,
            },
          };
        }),
      clearCart: () =>
        set({
          cart: {
            items: [],
            subtotal: 0,
            tax: 0,
            discount: 0,
            total: 0,
          },
        }),
      applyPromo: (code) =>
        set((state) => ({
          cart: {
            ...state.cart,
            promo_code: code,
          },
        })),
      removePromo: () =>
        set((state) => {
          const { promo_code, ...rest } = state.cart;
          return {
            cart: {
              ...rest,
              discount: 0,
            },
          };
        }),
    }),
    {
      name: 'cart-storage',
    }
  )
);

export const useCart = () => {
  const [isMounted, setIsMounted] = useState(false);
  const store = useCartStore();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return {
      cart: {
        items: [],
        subtotal: 0,
        tax: 0,
        discount: 0,
        total: 0,
      },
      addItem: () => {},
      removeItem: () => {},
      updateItem: () => {},
      clearCart: () => {},
      applyPromo: () => {},
      removePromo: () => {},
    };
  }

  return store;
};
