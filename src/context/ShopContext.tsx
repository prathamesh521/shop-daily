import { createContext, useContext, useRef } from 'react';
import type { ReactNode } from 'react';
import { STORE } from '../config';
import { getProduct } from '../data/catalog';
import { usePersistentState } from '../hooks/usePersistentState';
import { createId } from '../lib/id';
import type { CartLine, ColorName, Order, Product } from '../types';

export interface CartItem extends CartLine {
  product: Product;
}

interface ShopValue {
  cart: CartItem[];
  cartCount: number;
  /** Adds up to the available stock and returns how many were added. */
  addToCart(productId: string, color: ColorName, qty?: number): number;
  setQty(productId: string, color: ColorName, qty: number): void;
  removeFromCart(productId: string, color: ColorName): void;
  clearCart(): void;
  promoCode: string | null;
  /** Returns false when the code is not valid. */
  applyPromo(code: string): boolean;
  removePromo(): void;

  wishlist: string[];
  toggleWishlist(productId: string): void;

  orders: Order[];
  placeOrder(order: Omit<Order, 'id' | 'placedAt' | 'status'>): Order;
  cancelOrder(id: string): void;
}

const ShopContext = createContext<ShopValue | null>(null);

export function ShopProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = usePersistentState<CartLine[]>('cart', []);
  const [promoCode, setPromoCode] = usePersistentState<string | null>('promo', null);
  const [wishlist, setWishlist] = usePersistentState<string[]>('wishlist', []);
  const [orders, setOrders] = usePersistentState<Order[]>('orders', []);

  // Always the latest lines, so several addToCart calls in a row see each other.
  const latest = useRef(lines);
  latest.current = lines;

  // Join lines with products. Lines for products no longer sold are skipped.
  const cart = lines.flatMap((line) => {
    const product = getProduct(line.productId);
    return product ? [{ ...line, product }] : [];
  });

  /** Stock left for one line, after other colours of the same product. */
  const roomFor = (productId: string, color: ColorName) => {
    const others = latest.current
      .filter((l) => l.productId === productId && l.color !== color)
      .reduce((sum, l) => sum + l.qty, 0);
    return Math.max(0, (getProduct(productId)?.stock ?? 0) - others);
  };

  const isLine = (l: CartLine, productId: string, color: ColorName) =>
    l.productId === productId && l.color === color;

  const removeFromCart: ShopValue['removeFromCart'] = (productId, color) =>
    setLines((all) => all.filter((l) => !isLine(l, productId, color)));

  const value: ShopValue = {
    cart,
    cartCount: cart.reduce((sum, l) => sum + l.qty, 0),

    addToCart(productId, color, qty = 1) {
      const existing = latest.current.find((l) => isLine(l, productId, color));
      const before = existing?.qty ?? 0;
      const after = Math.min(before + qty, roomFor(productId, color));
      if (after <= before) return 0;
      latest.current = existing
        ? latest.current.map((l) => (isLine(l, productId, color) ? { ...l, qty: after } : l))
        : [...latest.current, { productId, color, qty: after }];
      setLines(latest.current);
      return after - before;
    },

    setQty(productId, color, qty) {
      const next = Math.min(qty, roomFor(productId, color));
      if (next < 1) return removeFromCart(productId, color);
      setLines((all) => all.map((l) => (isLine(l, productId, color) ? { ...l, qty: next } : l)));
    },

    removeFromCart,

    clearCart() {
      setLines([]);
      setPromoCode(null);
    },

    promoCode,
    applyPromo(input) {
      const code = input.trim().toUpperCase();
      if (!Object.hasOwn(STORE.promoCodes, code)) return false;
      setPromoCode(code);
      return true;
    },
    removePromo: () => setPromoCode(null),

    wishlist,
    toggleWishlist: (id) =>
      setWishlist((all) => (all.includes(id) ? all.filter((x) => x !== id) : [...all, id])),

    orders,
    placeOrder(input) {
      const order: Order = {
        ...input,
        id: `AL-${createId(8)}`,
        placedAt: new Date().toISOString(),
        status: 'confirmed',
      };
      setOrders((all) => [order, ...all]);
      return order;
    },
    cancelOrder: (id) =>
      setOrders((all) => all.map((o) => (o.id === id ? { ...o, status: 'cancelled' } : o))),
  };

  return <ShopContext value={value}>{children}</ShopContext>;
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error('useShop must be used inside ShopProvider');
  return ctx;
}
