/** Store-wide settings. Change the name, currency and delivery rules here. */
export const STORE = {
  name: 'Almirah',
  supportEmail: 'hello@example.com',
  locale: 'en-IN',
  currency: 'INR',
  freeDeliveryFrom: 1999,
  delivery: {
    standard: { label: 'Standard', fee: 99, days: 5 },
    express: { label: 'Express', fee: 249, days: 2 },
  },
  promoCodes: { SHELF10: 10 } as Record<string, number>, // code: percent off
} as const;

export const STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat',
  'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh',
  'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan',
  'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu', 'Delhi',
  'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry',
];
