import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { AddressFields, AddressText, emptyAddress, validateAddress } from '../components/AddressFields';
import { OrderLines, TotalsList } from '../components/OrderSummary';
import { Field, PageTitle } from '../components/ui';
import { STORE } from '../config';
import { useAuth } from '../context/AuthContext';
import { useShop } from '../context/ShopContext';
import { useForm } from '../hooks/useForm';
import { formatPrice } from '../lib/format';
import { calculateTotals, deliveryFee } from '../lib/pricing';
import * as check from '../lib/validation';
import type { Address, DeliveryMethod, OrderLine, PaymentMethod } from '../types';

const NEW_ADDRESS = 'new';

const paymentOptions: { value: PaymentMethod; label: string }[] = [
  { value: 'upi', label: 'UPI' },
  { value: 'card', label: 'Credit or debit card' },
  { value: 'cod', label: 'Cash on delivery' },
];

export function CheckoutPage() {
  const { user, saveAddress } = useAuth();
  const { cart, promoCode, placeOrder, clearCart } = useShop();
  const [saveNew, setSaveNew] = useState(true);
  const [placedId, setPlacedId] = useState<string | null>(null);

  const saved = user?.addresses ?? [];

  const form = useForm(
    {
      ...emptyAddress,
      fullName: user?.name ?? '',
      phone: user?.phone ?? '',
      email: user?.email ?? '',
      addressId: saved[0]?.id ?? NEW_ADDRESS,
      delivery: 'standard',
      payment: 'upi',
      upiId: '',
      cardNumber: '',
      cardExpiry: '',
      cardCvv: '',
    },
    (v) => ({
      email: check.email(v.email),
      ...(v.addressId === NEW_ADDRESS && validateAddress(v)),
      ...(v.payment === 'upi' && { upiId: check.upiId(v.upiId) }),
      ...(v.payment === 'card' && {
        cardNumber: check.cardNumber(v.cardNumber),
        cardExpiry: check.cardExpiry(v.cardExpiry),
        cardCvv: check.cvv(v.cardCvv),
      }),
    }),
  );

  if (placedId) return <Navigate to={`/order/${placedId}`} replace />;
  if (!cart.length) return <Navigate to="/cart" replace />;

  const { values, setValue, field } = form;
  const delivery = values.delivery as DeliveryMethod;
  const payment = values.payment as PaymentMethod;

  const lines: OrderLine[] = cart.map(({ productId, color, qty, product }) => ({
    productId, color, qty, name: product.name, price: product.price, art: product.art,
  }));
  const totals = calculateTotals(lines, promoCode, delivery);

  const handleSubmit = form.handleSubmit((v) => {
    const typed: Omit<Address, 'id'> = {
      fullName: v.fullName.trim(), phone: v.phone.trim(), line1: v.line1.trim(), line2: v.line2.trim(),
      city: v.city.trim(), state: v.state, pin: v.pin.trim(),
    };
    const chosen = saved.find((a) => a.id === v.addressId);
    if (!chosen && user && saveNew) saveAddress(typed);

    const arrival = new Date();
    arrival.setDate(arrival.getDate() + STORE.delivery[delivery].days);

    // Connect your payment provider here, before the order is placed.
    // Card details are only checked for format. They are never stored.
    const order = placeOrder({
      userId: user?.id ?? null,
      email: v.email.trim(),
      estimatedDelivery: arrival.toISOString(),
      lines,
      address: chosen ?? { ...typed, id: 'order' },
      deliveryMethod: delivery,
      paymentMethod: payment,
      paymentLabel:
        payment === 'card' ? `Card ending ${v.cardNumber.replace(/\s/g, '').slice(-4)}` : payment === 'upi' ? 'UPI' : 'Cash on delivery',
      totals,
    });
    clearCart();
    setPlacedId(order.id);
  });

  return (
    <div className="wrap page">
      <PageTitle>Checkout</PageTitle>
      <h1>Checkout</h1>
      <form className="with-summary" onSubmit={handleSubmit} noValidate>
        <div className="checkout-steps">
          <section>
            <h2>Contact</h2>
            {!user && (
              <p>
                <Link to="/sign-in" state={{ from: '/checkout' }}>Sign in</Link> to use a saved address, or carry on as a guest.
              </p>
            )}
            <Field label="Email" type="email" autoComplete="email" hint="Used for updates about this order" {...field('email')} />
          </section>

          <section>
            <h2>Delivery address</h2>
            {saved.length > 0 && (
              <fieldset className="options">
                <legend className="sr-only">Choose an address</legend>
                {saved.map((a) => (
                  <label key={a.id} className="option">
                    <input type="radio" name="addressId" checked={values.addressId === a.id} onChange={() => setValue('addressId', a.id)} />
                    <AddressText address={a} />
                  </label>
                ))}
                <label className="option">
                  <input type="radio" name="addressId" checked={values.addressId === NEW_ADDRESS} onChange={() => setValue('addressId', NEW_ADDRESS)} />
                  <span>Use a different address</span>
                </label>
              </fieldset>
            )}
            {values.addressId === NEW_ADDRESS && (
              <>
                <AddressFields field={field} />
                {user && (
                  <label className="choice">
                    <input type="checkbox" checked={saveNew} onChange={(e) => setSaveNew(e.target.checked)} />
                    Save this address to my account
                  </label>
                )}
              </>
            )}
          </section>

          <section>
            <h2>Delivery speed</h2>
            <fieldset className="options">
              <legend className="sr-only">Choose a delivery speed</legend>
              {(Object.keys(STORE.delivery) as DeliveryMethod[]).map((m) => {
                const fee = deliveryFee(totals.subtotal - totals.discount, m);
                return (
                  <label key={m} className="option">
                    <input type="radio" name="delivery" checked={delivery === m} onChange={() => setValue('delivery', m)} />
                    <span>
                      <strong>{STORE.delivery[m].label}</strong>
                      <br />
                      About {STORE.delivery[m].days} days
                    </span>
                    <span className="option-price">{fee ? formatPrice(fee) : 'Free'}</span>
                  </label>
                );
              })}
            </fieldset>
          </section>

          <section>
            <h2>Payment</h2>
            <p className="notice">This is a demo. No payment is taken, so please use made-up details.</p>
            <fieldset className="options">
              <legend className="sr-only">Choose how to pay</legend>
              {paymentOptions.map((o) => (
                <label key={o.value} className="option">
                  <input type="radio" name="payment" checked={payment === o.value} onChange={() => setValue('payment', o.value)} />
                  <strong>{o.label}</strong>
                </label>
              ))}
            </fieldset>
            {payment === 'upi' && <Field label="UPI ID" hint="For example, name@bank" {...field('upiId')} />}
            {payment === 'card' && (
              <div className="form-grid">
                <Field label="Card number" inputMode="numeric" maxLength={19} autoComplete="off" hint="Any 16 digits work here" className="span-2" {...field('cardNumber')} />
                <Field label="Expiry (MM/YY)" maxLength={5} autoComplete="off" {...field('cardExpiry')} />
                <Field label="CVV" inputMode="numeric" maxLength={3} autoComplete="off" {...field('cardCvv')} />
              </div>
            )}
          </section>
        </div>

        <aside className="summary" aria-label="Order summary">
          <h2>Your order</h2>
          <OrderLines lines={lines} />
          <TotalsList totals={totals} promoCode={promoCode} />
          <button className="button button-wide">Place order</button>
          <Link to="/cart">Edit cart</Link>
        </aside>
      </form>
    </div>
  );
}
