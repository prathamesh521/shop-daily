import { useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ProductArt } from '../components/ProductArt';
import { Reviews } from '../components/Reviews';
import { Shelf, WishlistButton } from '../components/Shelf';
import { PageTitle, Price, QtyStepper } from '../components/ui';
import { STORE } from '../config';
import { useShop } from '../context/ShopContext';
import { useToast } from '../context/ToastContext';
import { COLORS, getCategory, getProductBySlug, products } from '../data/catalog';
import { formatPrice } from '../lib/format';
import type { Product } from '../types';
import { NotFoundPage } from './NotFoundPage';

export function ProductPage() {
  const product = getProductBySlug(useParams().slug);
  // The key resets quantity when moving from one product to another.
  return product ? <ProductDetails key={product.id} product={product} /> : <NotFoundPage />;
}

function ProductDetails({ product }: { product: Product }) {
  const [params, setParams] = useSearchParams();
  const [qty, setQty] = useState(1);
  const { addToCart } = useShop();
  const toast = useToast();
  const navigate = useNavigate();

  const color = product.colors.find((c) => c === params.get('color')) ?? product.colors[0]!;
  const category = getCategory(product.category)!;
  const soldOut = product.stock === 0;
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAdd = () => {
    const added = addToCart(product.id, color, qty);
    if (added === 0) toast(`All ${product.stock} in stock are already in your cart`, { to: '/cart', label: 'View cart' });
    else if (added < qty) toast(`Added ${added}. That is all we have in stock.`, { to: '/cart', label: 'View cart' });
    else toast(`${product.name} added to cart`, { to: '/cart', label: 'View cart' });
  };

  const handleBuyNow = () => {
    addToCart(product.id, color, qty);
    navigate('/checkout');
  };

  return (
    <div className="wrap page">
      <PageTitle>{product.name}</PageTitle>
      <nav aria-label="Breadcrumb" className="breadcrumb">
        <ol>
          <li><Link to="/">Home</Link></li>
          <li><Link to={`/category/${category.slug}`}>{category.name}</Link></li>
          <li aria-current="page">{product.name}</li>
        </ol>
      </nav>

      <div className="product">
        <div className="product-stage">
          <ProductArt art={product.art} color={COLORS[color]} label={`${product.name} in ${color}`} />
          <WishlistButton product={product} />
        </div>

        <div className="product-buy">
          <h1>{product.name}</h1>
          <p className="product-price">
            <Price amount={product.price} was={product.compareAtPrice} />
            <span className="muted">Taxes included</span>
          </p>
          <p className="lede">{product.summary}</p>

          <fieldset className="swatches">
            <legend>
              Colour: <strong>{color}</strong>
            </legend>
            {product.colors.map((c) => (
              <label key={c} className="swatch" title={c}>
                <input
                  type="radio"
                  name="color"
                  className="sr-only"
                  checked={c === color}
                  onChange={() => setParams({ color: c }, { replace: true, preventScrollReset: true, flushSync: true })}
                />
                <span style={{ background: COLORS[c] }} />
                <span className="sr-only">{c}</span>
              </label>
            ))}
          </fieldset>

          {soldOut ? (
            <p className="notice">Sold out. Save it to your wishlist to find it again later.</p>
          ) : (
            <>
              <div className="buy-row">
                <QtyStepper qty={qty} max={product.stock} onChange={setQty} label={product.name} />
                <button type="button" className="button" onClick={handleAdd}>
                  Add to cart
                </button>
                <button type="button" className="button button-outline" onClick={handleBuyNow}>
                  Buy now
                </button>
              </div>
              {product.stock <= 5 && <p className="low-stock">Only {product.stock} left</p>}
            </>
          )}

          <ul className="plain-list">
            <li>
              {product.price >= STORE.freeDeliveryFrom
                ? 'Free standard delivery'
                : `Free standard delivery on orders of ${formatPrice(STORE.freeDeliveryFrom)} or more`}
            </li>
            <li>Arrives in about {STORE.delivery.standard.days} days, or {STORE.delivery.express.days} with express</li>
            <li><Link to="/help">Return it within 14 days</Link></li>
          </ul>
        </div>
      </div>

      <section className="section product-about">
        <div>
          <h2>About this product</h2>
          <p>{product.description}</p>
        </div>
        <dl className="specs">
          {product.details.map((d) => (
            <div key={d.label}>
              <dt>{d.label}</dt>
              <dd>{d.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Reviews productId={product.id} />

      <section className="section">
        <div className="section-head">
          <h2>More in {category.name.toLowerCase()}</h2>
          <Link to={`/category/${category.slug}`}>See all</Link>
        </div>
        <Shelf products={related} />
      </section>
    </div>
  );
}
