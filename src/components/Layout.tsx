import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Link, NavLink, Outlet, ScrollRestoration, useLocation, useNavigate } from 'react-router-dom';
import { STORE } from '../config';
import { useAuth } from '../context/AuthContext';
import { useShop } from '../context/ShopContext';
import { categories } from '../data/catalog';
import { formatPrice } from '../lib/format';
import { Icon } from './Icons';

function SearchForm() {
  const navigate = useNavigate();
  const { search } = useLocation();
  const current = new URLSearchParams(search).get('q') ?? '';

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const q = String(new FormData(e.currentTarget).get('q') ?? '').trim();
    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop');
  };

  return (
    <form role="search" className="search" onSubmit={handleSubmit}>
      <input key={current} type="search" name="q" defaultValue={current} placeholder="Search products" aria-label="Search products" />
      <button type="submit" aria-label="Search">
        <Icon name="search" />
      </button>
    </form>
  );
}

function Header() {
  const { user } = useAuth();
  const { cartCount, wishlist } = useShop();
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setOpen(false), [location]);

  return (
    <header className="header">
      <p className="promo-bar">
        Free standard delivery on orders of {formatPrice(STORE.freeDeliveryFrom)} or more
      </p>
      <div className="wrap header-row">
        <button type="button" className="icon-button menu-toggle" aria-expanded={open} aria-controls="site-nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          <Icon name={open ? 'close' : 'menu'} />
        </button>
        <Link to="/" className="logo">
          {STORE.name}
        </Link>
        <SearchForm />
        <div className="header-actions">
          <Link to={user ? '/account' : '/sign-in'} className="icon-link">
            <Icon name="user" />
            <span className="icon-text">{user ? user.name.split(' ')[0] : 'Sign in'}</span>
          </Link>
          <Link to="/wishlist" className="icon-link" aria-label={`Wishlist, ${wishlist.length} saved`}>
            <Icon name="heart" />
            <span className="icon-text">Wishlist</span>
          </Link>
          <Link to="/cart" className="icon-link" aria-label={`Cart, ${cartCount} items`}>
            <Icon name="cart" />
            <span className="icon-text">Cart</span>
            {cartCount > 0 && <span className="count">{cartCount}</span>}
          </Link>
        </div>
      </div>
      <nav id="site-nav" className={`nav ${open ? 'is-open' : ''}`} aria-label="Main">
        <ul className="wrap">
          <li>
            <NavLink to="/shop" end>
              Shop all
            </NavLink>
          </li>
          {categories.map((c) => (
            <li key={c.slug}>
              <NavLink to={`/category/${c.slug}`}>{c.name}</NavLink>
            </li>
          ))}
          <li className="nav-mobile">
            <NavLink to="/categories">All categories</NavLink>
          </li>
          <li className="nav-sale">
            <Link to="/shop?sale=1">Sale</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <p className="logo">{STORE.name}</p>
          <p>Everyday things for the home, chosen to be used daily and kept for years.</p>
        </div>
        <nav aria-label="Shop">
          <h2>Shop</h2>
          <ul>
            <li><Link to="/shop">All products</Link></li>
            <li><Link to="/categories">Categories</Link></li>
            <li><Link to="/shop?new=1">New in</Link></li>
            <li><Link to="/shop?sale=1">Sale</Link></li>
          </ul>
        </nav>
        <nav aria-label="Help">
          <h2>Help</h2>
          <ul>
            <li><Link to="/help">Delivery and returns</Link></li>
            <li><Link to="/account/orders">Your orders</Link></li>
            <li><Link to="/contact">Contact us</Link></li>
          </ul>
        </nav>
        <nav aria-label="About">
          <h2>About</h2>
          <ul>
            <li><Link to="/about">About {STORE.name}</Link></li>
            <li><Link to="/privacy">Privacy</Link></li>
            <li><Link to="/terms">Terms</Link></li>
          </ul>
        </nav>
      </div>
      <p className="wrap footer-note">
        © {new Date().getFullYear()} {STORE.name}. Demo store: no payments are taken and nothing is shipped.
      </p>
    </footer>
  );
}

export function Layout() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </>
  );
}
