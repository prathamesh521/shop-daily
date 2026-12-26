import { useState } from 'react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Field, PageTitle } from '../components/ui';
import { STORE } from '../config';
import { useAuth } from '../context/AuthContext';
import { useForm } from '../hooks/useForm';
import { formatPrice } from '../lib/format';
import * as check from '../lib/validation';

function TextPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="wrap page prose">
      <PageTitle>{title}</PageTitle>
      <h1>{title}</h1>
      {children}
    </div>
  );
}

export function AboutPage() {
  return (
    <TextPage title={`About ${STORE.name}`}>
      <p className="lede">
        An almirah is the cupboard that holds everything: the good plates, the winter blankets, the biscuit tin with
        sewing thread in it.
      </p>
      <p>
        We sell the things that end up inside one, and the things that live around it. Each product has to be useful
        every week, easy to clean, and good enough to leave out on the counter.
      </p>
      <p>
        Most come in three or four colours. We use the same colours across the shop, so a kettle and a stool bought a
        year apart still match.
      </p>
      <p><Link to="/shop" className="button">Shop all products</Link></p>
    </TextPage>
  );
}

export function HelpPage() {
  const { standard, express } = STORE.delivery;
  const questions: [string, ReactNode][] = [
    ['How much is delivery?', `Standard delivery costs ${formatPrice(standard.fee)}, and is free on orders of ${formatPrice(STORE.freeDeliveryFrom)} or more. Express costs ${formatPrice(express.fee)}.`],
    ['How long does it take?', `Standard takes about ${standard.days} days and express about ${express.days}. The date is shown when you place the order.`],
    ['Can I return something?', 'Yes, within 14 days of delivery, unused and in its box. We refund the way you paid.'],
    ['It arrived damaged. What now?', <>Send a photo through the <Link to="/contact">contact page</Link> within 48 hours. We will send another one or refund you.</>],
    ['Can I cancel an order?', <>If you ordered while signed in, open it from <Link to="/account/orders">your orders</Link> and press “Cancel order”.</>],
    ['Do I need an account?', 'No. You can check out as a guest. An account saves your addresses and keeps your orders in one place.'],
  ];
  return (
    <TextPage title="Delivery and returns">
      {questions.map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
      <p>Something else? <Link to="/contact">Contact us</Link>.</p>
    </TextPage>
  );
}

export function ContactPage() {
  const { user } = useAuth();
  const [done, setDone] = useState(false);
  const form = useForm({ name: user?.name ?? '', email: user?.email ?? '', message: '' }, (v) => ({
    name: check.required('Enter your name')(v.name),
    email: check.email(v.email),
    message: check.required('Write your message')(v.message),
  }));

  return (
    <TextPage title="Contact us">
      <p>Write to <a href={`mailto:${STORE.supportEmail}`}>{STORE.supportEmail}</a> or use the form. Include your order number if you have one.</p>
      {done ? (
        <p className="notice" role="status">
          The form works, but this demo has nowhere to send it. Connect it to your backend in src/pages/InfoPages.tsx.
        </p>
      ) : (
        // Send the values to your backend here.
        <form className="narrow-form" onSubmit={form.handleSubmit(() => setDone(true))} noValidate>
          <Field label="Name" autoComplete="name" {...form.field('name')} />
          <Field label="Email" type="email" autoComplete="email" {...form.field('email')} />
          <Field label="Message" as="textarea" {...form.field('message')} />
          <button className="button">Send message</button>
        </form>
      )}
    </TextPage>
  );
}

export function PrivacyPage() {
  return (
    <TextPage title="Privacy">
      <p className="notice">Placeholder text. Replace it with your own policy before launch.</p>
      <h2>What this demo stores</h2>
      <p>Your account, addresses, cart, wishlist, orders and reviews are saved in this browser only. Nothing is sent to a server.</p>
      <h2>Payment details</h2>
      <p>Card numbers and UPI IDs are checked for format and then discarded. Only the last four digits of a card are kept with the order.</p>
      <h2>Deleting your data</h2>
      <p>Clear this site’s data in your browser settings to remove everything.</p>
    </TextPage>
  );
}

export function TermsPage() {
  return (
    <TextPage title="Terms">
      <p className="notice">Placeholder text. Replace it with your own terms before launch.</p>
      <h2>Demo store</h2>
      <p>This site shows how a shop could work. Products are not for sale, no payment is taken and nothing is shipped.</p>
      <h2>Prices</h2>
      <p>Prices are examples and include tax.</p>
    </TextPage>
  );
}
