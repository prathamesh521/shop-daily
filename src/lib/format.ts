import { STORE } from '../config';

const money = new Intl.NumberFormat(STORE.locale, {
  style: 'currency',
  currency: STORE.currency,
  maximumFractionDigits: 0,
});

export const formatPrice = (amount: number) => money.format(amount);

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString(STORE.locale, { day: 'numeric', month: 'long', year: 'numeric' });

export const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;
