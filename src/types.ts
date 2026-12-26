import type { ArtKey } from './components/ProductArt';

export type CategorySlug =
  | 'lighting'
  | 'kitchen'
  | 'tableware'
  | 'furniture'
  | 'storage'
  | 'textiles'
  | 'decor';

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
  art: ArtKey;
  color: ColorName;
}

export type ColorName =
  | 'Bottle green'
  | 'Marigold'
  | 'Rani pink'
  | 'Indigo'
  | 'Brick'
  | 'Milk'
  | 'Sky'
  | 'Steel'
  | 'Charcoal';

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  /** Price in whole rupees, tax included. */
  price: number;
  /** Earlier, higher price. Present only when the product is on sale. */
  compareAtPrice?: number;
  summary: string;
  description: string;
  details: { label: string; value: string }[];
  colors: ColorName[];
  stock: number;
  isNew?: boolean;
  featured?: boolean;
  art: ArtKey;
}

export interface CartLine {
  productId: string;
  color: ColorName;
  qty: number;
}

export interface Address {
  id: string;
  fullName: string;
  phone: string;
  line1: string;
  line2: string;
  city: string;
  state: string;
  pin: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  addresses: Address[];
}

export type DeliveryMethod = 'standard' | 'express';
export type PaymentMethod = 'upi' | 'card' | 'cod';

export interface OrderLine extends CartLine {
  name: string;
  price: number;
  art: ArtKey;
}

export interface Totals {
  subtotal: number;
  discount: number;
  delivery: number;
  total: number;
}

export interface Order {
  id: string;
  /** null when the order was placed as a guest. */
  userId: string | null;
  email: string;
  placedAt: string;
  estimatedDelivery: string;
  status: 'confirmed' | 'cancelled';
  lines: OrderLine[];
  address: Address;
  deliveryMethod: DeliveryMethod;
  paymentMethod: PaymentMethod;
  /** Human readable, for example "Card ending 4242". */
  paymentLabel: string;
  totals: Totals;
}

export interface Review {
  id: string;
  userId: string;
  author: string;
  rating: number;
  text: string;
  createdAt: string;
}
