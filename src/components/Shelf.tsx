import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { useToast } from '../context/ToastContext';
import { COLORS } from '../data/catalog';
import type { ColorName, Product } from '../types';
import { Icon } from './Icons';
import { ProductArt } from './ProductArt';
import { Price } from './ui';

export function WishlistButton({ product }: { product: Product }) {
  const { wishlist, toggleWishlist } = useShop();
  const saved = wishlist.includes(product.id);
  return (
    <button
      type="button"
      className="heart"
      aria-pressed={saved}
      aria-label={`Save ${product.name} to wishlist`}
      onClick={() => toggleWishlist(product.id)}
    >
      <Icon name="heart" filled={saved} />
    </button>
  );
}

function ShelfItem({ product, preferColors = [] }: { product: Product; preferColors?: string[] }) {
  const { addToCart } = useShop();
  const toast = useToast();
  // When the list is filtered by colour, show the product in that colour.
  const color: ColorName = product.colors.find((c) => preferColors.includes(c)) ?? product.colors[0]!;
  const soldOut = product.stock === 0;
  const url = `/product/${product.slug}${color === product.colors[0] ? '' : `?color=${encodeURIComponent(color)}`}`;

  const handleAdd = () => {
    const added = addToCart(product.id, color);
    if (added) toast(`${product.name} added to cart`, { to: '/cart', label: 'View cart' });
    else toast(`All ${product.stock} in stock are already in your cart`, { to: '/cart', label: 'View cart' });
  };

  return (
    <li className="shelf-item">
      <div className="shelf-picture">
        <ProductArt art={product.art} color={COLORS[color]} />
        {soldOut ? (
          <span className="tag tag-muted">Sold out</span>
        ) : product.compareAtPrice ? (
          <span className="tag tag-sale">Sale</span>
        ) : product.isNew ? (
          <span className="tag">New</span>
        ) : null}
      </div>
      <div className="shelf-info">
        <h3>
          <Link to={url} className="stretched">
            {product.name}
          </Link>
        </h3>
        <Price amount={product.price} was={product.compareAtPrice} />
        <p className="shelf-colors">
          {product.colors.map((c) => (
            <span key={c} className="dot" style={{ background: COLORS[c] }} title={c} />
          ))}
          <span className="sr-only">Comes in {product.colors.join(', ')}</span>
        </p>
        <button type="button" className="button button-small" onClick={handleAdd} disabled={soldOut} aria-label={soldOut ? `${product.name} is sold out` : `Add ${product.name} to cart`}>
          {soldOut ? 'Sold out' : 'Add to cart'}
        </button>
      </div>
      <WishlistButton product={product} />
    </li>
  );
}

/** Products standing side by side on a shelf. Used for every product list. */
export function Shelf({ products, preferColors }: { products: Product[]; preferColors?: string[] }) {
  return (
    <ul className="shelf">
      {products.map((p) => (
        <ShelfItem key={p.id} product={p} preferColors={preferColors} />
      ))}
    </ul>
  );
}
