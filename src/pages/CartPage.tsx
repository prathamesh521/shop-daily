import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { TotalsList } from '../components/OrderSummary';
import { ProductArt } from '../components/ProductArt';
import { EmptyState, Field, PageTitle, QtyStepper } from '../components/ui';
import { STORE } from '../config';
import { useShop } from '../context/ShopContext';
import { COLORS } from '../data/catalog';
import { formatPrice, plural } from '../lib/format';
import { calculateTotals } from '../lib/pricing';

export function CartPage() {
  const { cart, cartCount, setQty, removeFromCart, promoCode, applyPromo, removePromo, wishlist, toggleWishlist } = useShop();
  const [code, setCode] = useState('');
  const [codeError, setCodeError] = useState<string>();

  if (!cart.length) {
    return (
      <div className="wrap page">
        <PageTitle>Cart</PageTitle>
        <h1>Cart</h1>
        <EmptyState title="Your cart is empty" action={<Link to="/shop" className="button">Shop all products</Link>}>
          Add something and it will wait for you here, even if you close the tab.
        </EmptyState>
      </div>
    );
  }

  const totals = calculateTotals(cart.map((l) => ({ price: l.product.price, qty: l.qty })), promoCode);
  const toFree = STORE.freeDeliveryFrom - (totals.subtotal - totals.discount);

  const handlePromo = (e: FormEvent) => {
    e.preventDefault();
    if (applyPromo(code)) setCode('');
    else setCodeError(code.trim() ? 'This code is not valid. Check the spelling.' : 'Enter a code first');
  };

  return (
    <div className="wrap page">
      <PageTitle>Cart</PageTitle>
      <h1>Cart</h1>
      <div className="with-summary">
        <ul className="cart-lines">
          {cart.map((l) => {
            const others = cart.filter((o) => o.productId === l.productId && o.color !== l.color).reduce((s, o) => s + o.qty, 0);
            const url = `/product/${l.product.slug}?color=${encodeURIComponent(l.color)}`;
            return (
              <li key={`${l.productId}-${l.color}`}>
                <Link to={url} className="thumb thumb-large" tabIndex={-1} aria-hidden="true">
                  <ProductArt art={l.product.art} color={COLORS[l.color]} />
                </Link>
                <div className="cart-info">
                  <h2><Link to={url}>{l.product.name}</Link></h2>
                  <p className="muted">{l.color}, {formatPrice(l.product.price)} each</p>
                  <div className="cart-actions">
                    <QtyStepper qty={l.qty} max={l.product.stock - others} onChange={(q) => setQty(l.productId, l.color, q)} label={l.product.name} />
                    <button type="button" className="link-button" onClick={() => removeFromCart(l.productId, l.color)}>
                      Remove<span className="sr-only"> {l.product.name}</span>
                    </button>
                    <button
                      type="button"
                      className="link-button"
                      onClick={() => {
                        if (!wishlist.includes(l.productId)) toggleWishlist(l.productId);
                        removeFromCart(l.productId, l.color);
                      }}
                    >
                      Move to wishlist<span className="sr-only">: {l.product.name}</span>
                    </button>
                  </div>
                </div>
                <strong className="cart-price">{formatPrice(l.product.price * l.qty)}</strong>
              </li>
            );
          })}
        </ul>

        <aside className="summary" aria-label="Order summary">
          <h2>{plural(cartCount, 'item')}</h2>
          <TotalsList totals={totals} promoCode={promoCode} />
          <p className="muted">
            {toFree > 0 ? `Add ${formatPrice(toFree)} more for free standard delivery.` : 'You have free standard delivery.'}
          </p>
          {promoCode ? (
            <p>
              Code {promoCode} applied.{' '}
              <button type="button" className="link-button" onClick={removePromo}>
                Remove code
              </button>
            </p>
          ) : (
            <form className="promo-form" onSubmit={handlePromo} noValidate>
              <Field
                label="Promo code"
                name="promo"
                hint="Try SHELF10 for 10% off"
                value={code}
                error={codeError}
                onChange={(e) => {
                  setCode(e.target.value);
                  setCodeError(undefined);
                }}
              />
              <button className="button button-outline">Apply</button>
            </form>
          )}
          <Link to="/checkout" className="button button-wide">
            Go to checkout
          </Link>
        </aside>
      </div>
    </div>
  );
}
