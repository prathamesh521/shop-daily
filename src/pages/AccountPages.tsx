import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { AddressFields, AddressText, emptyAddress, validateAddress } from '../components/AddressFields';
import type { AddressValues } from '../components/AddressFields';
import { ProductArt } from '../components/ProductArt';
import { EmptyState, Field, FormError, PageTitle } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { useShop } from '../context/ShopContext';
import { useToast } from '../context/ToastContext';
import { COLORS } from '../data/catalog';
import { useForm } from '../hooks/useForm';
import { formatDate, formatPrice, plural } from '../lib/format';
import * as check from '../lib/validation';
import type { Address, Order } from '../types';

/* Every page here sits behind RequireAuth, so `user` is always set. */

function useMyOrders() {
  const { user } = useAuth();
  return useShop().orders.filter((o) => o.userId === user!.id);
}

export function AccountLayout() {
  const { signOut } = useAuth();
  return (
    <div className="wrap page account">
      <nav className="account-nav" aria-label="Account">
        <ul>
          <li><NavLink to="/account" end>Overview</NavLink></li>
          <li><NavLink to="/account/orders">Orders</NavLink></li>
          <li><NavLink to="/account/addresses">Addresses</NavLink></li>
          <li><NavLink to="/account/settings">Settings</NavLink></li>
          <li><NavLink to="/wishlist">Wishlist</NavLink></li>
          <li><button type="button" className="link-button" onClick={signOut}>Sign out</button></li>
        </ul>
      </nav>
      <div className="account-main"><Outlet /></div>
    </div>
  );
}

function OrderList({ orders }: { orders: Order[] }) {
  return (
    <ul className="order-list">
      {orders.map((o) => (
        <li key={o.id}>
          <div className="order-pictures" aria-hidden="true">
            {o.lines.slice(0, 4).map((l) => (
              <ProductArt key={`${l.productId}-${l.color}`} art={l.art} color={COLORS[l.color]} />
            ))}
          </div>
          <div>
            <h2><Link to={`/account/orders/${o.id}`} className="stretched">Order {o.id}</Link></h2>
            <p className="muted">
              {formatDate(o.placedAt)}, {plural(o.lines.reduce((s, l) => s + l.qty, 0), 'item')}
            </p>
          </div>
          <span className={`status status-${o.status}`}>{o.status === 'confirmed' ? 'Confirmed' : 'Cancelled'}</span>
          <strong>{formatPrice(o.totals.total)}</strong>
        </li>
      ))}
    </ul>
  );
}

const noOrders = (
  <EmptyState title="No orders yet" action={<Link to="/shop" className="button">Shop all products</Link>}>
    Orders you place while signed in show up here.
  </EmptyState>
);

export function AccountOverviewPage() {
  const { user } = useAuth();
  const orders = useMyOrders();
  return (
    <>
      <PageTitle>Your account</PageTitle>
      <h1>Hello, {user!.name.split(' ')[0]}</h1>
      <div className="section-head">
        <h2>Latest order</h2>
        {orders.length > 1 && <Link to="/account/orders">See all {orders.length} orders</Link>}
      </div>
      {orders.length ? <OrderList orders={orders.slice(0, 1)} /> : noOrders}
      <dl className="specs account-facts">
        <div>
          <dt>Email</dt>
          <dd>{user!.email} <Link to="/account/settings">Edit details</Link></dd>
        </div>
        <div>
          <dt>Addresses</dt>
          <dd>{user!.addresses.length ? `${user!.addresses.length} saved` : 'None saved'} <Link to="/account/addresses">Manage addresses</Link></dd>
        </div>
      </dl>
    </>
  );
}

export function OrdersPage() {
  const orders = useMyOrders();
  return (
    <>
      <PageTitle>Orders</PageTitle>
      <h1>Orders</h1>
      {orders.length ? <OrderList orders={orders} /> : noOrders}
    </>
  );
}

function AddressForm({ address, onDone }: { address?: Address; onDone(): void }) {
  const { user, saveAddress } = useAuth();
  const toast = useToast();
  const { id, ...initial } = address ?? { ...emptyAddress, id: undefined, fullName: user!.name, phone: user!.phone };
  const form = useForm<AddressValues>(initial, validateAddress);

  return (
    <form
      noValidate
      className="address-form"
      onSubmit={form.handleSubmit((v) => {
        saveAddress({ ...v, id });
        toast('Address saved');
        onDone();
      })}
    >
      <AddressFields field={form.field} />
      <div className="button-row">
        <button className="button">Save address</button>
        <button type="button" className="button button-outline" onClick={onDone}>Cancel</button>
      </div>
    </form>
  );
}

export function AddressesPage() {
  const { user, removeAddress } = useAuth();
  const toast = useToast();
  /** An address id, "new", or null when no form is open. */
  const [editing, setEditing] = useState<string | null>(null);
  const addresses = user!.addresses;

  return (
    <>
      <PageTitle>Addresses</PageTitle>
      <h1>Addresses</h1>
      {!addresses.length && editing === null && <p>Save an address to fill in checkout faster.</p>}
      <ul className="address-list">
        {addresses.map((a) => (
          <li key={a.id}>
            {editing === a.id ? (
              <AddressForm address={a} onDone={() => setEditing(null)} />
            ) : (
              <>
                <AddressText address={a} />
                <div className="button-row">
                  <button type="button" className="link-button" onClick={() => setEditing(a.id)}>Edit</button>
                  <button type="button" className="link-button" onClick={() => { removeAddress(a.id); toast('Address removed'); }}>Remove</button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
      {editing === 'new' ? (
        <AddressForm onDone={() => setEditing(null)} />
      ) : (
        <button type="button" className="button" onClick={() => setEditing('new')}>Add an address</button>
      )}
    </>
  );
}

export function SettingsPage() {
  const { user, updateProfile, changePassword } = useAuth();
  const toast = useToast();

  const profile = useForm({ name: user!.name, email: user!.email, phone: user!.phone }, (v) => ({
    name: check.required('Enter your name')(v.name),
    email: check.email(v.email),
    phone: v.phone.trim() ? check.phone(v.phone) : undefined,
  }));
  const password = useForm({ current: '', next: '' }, (v) => ({
    current: check.required('Enter your current password')(v.current),
    next: check.password(v.next),
  }));
  const [profileError, setProfileError] = useState<string>();
  const [passwordError, setPasswordError] = useState<string>();

  return (
    <>
      <PageTitle>Settings</PageTitle>
      <h1>Settings</h1>
      <form
        className="narrow-form"
        noValidate
        onSubmit={profile.handleSubmit(async (v) => {
          setProfileError(undefined);
          try {
            await updateProfile(v);
            toast('Details saved');
          } catch (e) {
            setProfileError((e as Error).message);
          }
        })}
      >
        <h2>Your details</h2>
        <FormError>{profileError}</FormError>
        <Field label="Full name" autoComplete="name" {...profile.field('name')} />
        <Field label="Email" type="email" autoComplete="email" {...profile.field('email')} />
        <Field label="Mobile number (optional)" type="tel" autoComplete="tel" {...profile.field('phone')} />
        <button className="button">Save details</button>
      </form>

      <form
        className="narrow-form"
        noValidate
        onSubmit={password.handleSubmit(async (v) => {
          setPasswordError(undefined);
          try {
            await changePassword(v.current, v.next);
            password.reset();
            toast('Password changed');
          } catch (e) {
            setPasswordError((e as Error).message);
          }
        })}
      >
        <h2>Change password</h2>
        <FormError>{passwordError}</FormError>
        <Field label="Current password" type="password" autoComplete="current-password" {...password.field('current')} />
        <Field label="New password" type="password" autoComplete="new-password" hint="At least 8 characters" {...password.field('next')} />
        <button className="button">Change password</button>
      </form>
    </>
  );
}
