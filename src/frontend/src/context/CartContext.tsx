import type React from "react";
import { createContext, useContext, useEffect, useState } from "react";
import type { Product } from "../backend.d";

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, qty?: number) => void;
  removeFromCart: (productId: bigint) => void;
  updateQty: (productId: bigint, qty: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
  lastAdded: bigint | null;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

function serializeItems(items: CartItem[]): string {
  return JSON.stringify(
    items.map((i) => ({
      ...i,
      product: {
        ...i.product,
        id: i.product.id.toString(),
        price: i.product.price.toString(),
        inventoryCount: i.product.inventoryCount.toString(),
        createdAt: i.product.createdAt.toString(),
      },
    })),
  );
}

function deserializeItems(str: string): CartItem[] {
  try {
    const parsed = JSON.parse(str) as CartItem[];
    return parsed.map((i) => ({
      ...i,
      product: {
        ...i.product,
        id: BigInt((i.product.id as unknown as string) || "0"),
        price: BigInt((i.product.price as unknown as string) || "0"),
        inventoryCount: BigInt(
          (i.product.inventoryCount as unknown as string) || "0",
        ),
        createdAt: BigInt((i.product.createdAt as unknown as string) || "0"),
      },
    }));
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    const stored = localStorage.getItem("luxe_cart");
    return stored ? deserializeItems(stored) : [];
  });
  const [lastAdded, setLastAdded] = useState<bigint | null>(null);

  useEffect(() => {
    localStorage.setItem("luxe_cart", serializeItems(items));
  }, [items]);

  const addToCart = (product: Product, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id
            ? { ...i, quantity: i.quantity + qty }
            : i,
        );
      }
      return [...prev, { product, quantity: qty }];
    });
    setLastAdded(product.id);
    setTimeout(() => setLastAdded(null), 700);
  };

  const removeFromCart = (productId: bigint) => {
    setItems((prev) => prev.filter((i) => i.product.id !== productId));
  };

  const updateQty = (productId: bigint, qty: number) => {
    if (qty < 1) {
      removeFromCart(productId);
      return;
    }
    setItems((prev) =>
      prev.map((i) =>
        i.product.id === productId ? { ...i, quantity: qty } : i,
      ),
    );
  };

  const clearCart = () => setItems([]);

  const cartCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const cartTotal = items.reduce(
    (sum, i) => sum + Number(i.product.price) * i.quantity,
    0,
  );

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQty,
        clearCart,
        cartCount,
        cartTotal,
        lastAdded,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
