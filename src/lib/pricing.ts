import { STORE } from '../config';
import type { DeliveryMethod, Totals } from '../types';

export function deliveryFee(goodsTotal: number, method: DeliveryMethod): number {
  if (method === 'standard' && goodsTotal >= STORE.freeDeliveryFrom) return 0;
  return STORE.delivery[method].fee;
}

export function calculateTotals(
  lines: { price: number; qty: number }[],
  promoCode: string | null,
  method: DeliveryMethod = 'standard',
): Totals {
  const subtotal = lines.reduce((sum, l) => sum + l.price * l.qty, 0);
  const percent = promoCode ? (STORE.promoCodes[promoCode] ?? 0) : 0;
  const discount = Math.round((subtotal * percent) / 100);
  const delivery = subtotal === 0 ? 0 : deliveryFee(subtotal - discount, method);
  return { subtotal, discount, delivery, total: subtotal - discount + delivery };
}
