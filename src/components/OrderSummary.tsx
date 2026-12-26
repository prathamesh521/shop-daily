import { COLORS } from '../data/catalog';
import { formatPrice } from '../lib/format';
import type { OrderLine, Totals } from '../types';
import { ProductArt } from './ProductArt';

export function OrderLines({ lines }: { lines: OrderLine[] }) {
  return (
    <ul className="mini-lines">
      {lines.map((l) => (
        <li key={`${l.productId}-${l.color}`}>
          <div className="thumb">
            <ProductArt art={l.art} color={COLORS[l.color]} />
          </div>
          <div>
            <p className="mini-name">{l.name}</p>
            <p className="muted">
              {l.color}, quantity {l.qty}
            </p>
          </div>
          <span>{formatPrice(l.price * l.qty)}</span>
        </li>
      ))}
    </ul>
  );
}

export function TotalsList({ totals, promoCode }: { totals: Totals; promoCode?: string | null }) {
  return (
    <dl className="totals">
      <div>
        <dt>Subtotal</dt>
        <dd>{formatPrice(totals.subtotal)}</dd>
      </div>
      {totals.discount > 0 && (
        <div>
          <dt>Discount{promoCode ? ` (${promoCode})` : ''}</dt>
          <dd>−{formatPrice(totals.discount)}</dd>
        </div>
      )}
      <div>
        <dt>Delivery</dt>
        <dd>{totals.delivery === 0 ? 'Free' : formatPrice(totals.delivery)}</dd>
      </div>
      <div className="totals-total">
        <dt>Total</dt>
        <dd>{formatPrice(totals.total)}</dd>
      </div>
    </dl>
  );
}
