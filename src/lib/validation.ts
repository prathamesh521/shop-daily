/** Each check returns an error message, or undefined when the value is fine. */
type Check = (value: string) => string | undefined;

export const required =
  (message: string): Check =>
  (v) =>
    v.trim() ? undefined : message;

export const email: Check = (v) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? undefined : 'Enter an email like name@example.com';

export const phone: Check = (v) =>
  /^[6-9]\d{9}$/.test(v.replace(/^\+91/, '').replace(/[\s-]/g, '')) ? undefined : 'Enter a 10-digit mobile number';

export const pin: Check = (v) => (/^[1-9]\d{5}$/.test(v.trim()) ? undefined : 'Enter a 6-digit PIN code');

export const password: Check = (v) => (v.length >= 8 ? undefined : 'Use at least 8 characters');

export const upiId: Check = (v) =>
  /^[\w.-]{2,}@[a-zA-Z]{2,}$/.test(v.trim()) ? undefined : 'Enter a UPI ID like name@bank';

export const cardNumber: Check = (v) =>
  /^\d{16}$/.test(v.replace(/\s/g, '')) ? undefined : 'Enter the 16-digit card number';

export const cardExpiry: Check = (v) => {
  const match = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(v.trim());
  if (!match) return 'Enter the expiry as MM/YY';
  const endOfMonth = new Date(2000 + Number(match[2]), Number(match[1]), 1);
  return endOfMonth > new Date() ? undefined : 'This card has expired';
};

export const cvv: Check = (v) => (/^\d{3}$/.test(v) ? undefined : 'Enter the 3 digits on the back');
