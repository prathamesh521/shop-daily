import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useForm } from '../hooks/useForm';
import { usePersistentState } from '../hooks/usePersistentState';
import { formatDate, plural } from '../lib/format';
import { createId } from '../lib/id';
import { required } from '../lib/validation';
import type { Review } from '../types';
import { Field } from './ui';

function Stars({ rating }: { rating: number }) {
  return (
    <span className="stars" role="img" aria-label={`${rating} out of 5`}>
      {'★'.repeat(Math.round(rating))}
      <span className="stars-off">{'★'.repeat(5 - Math.round(rating))}</span>
    </span>
  );
}

/** Reviews start empty. Each signed-in person can post one per product. */
export function Reviews({ productId }: { productId: string }) {
  const { user } = useAuth();
  const toast = useToast();
  const location = useLocation();
  const [all, setAll] = usePersistentState<Record<string, Review[]>>('reviews', {});
  const [writing, setWriting] = useState(false);

  const reviews = all[productId] ?? [];
  const mine = reviews.find((r) => r.userId === user?.id);
  const average = reviews.reduce((sum, r) => sum + r.rating, 0) / (reviews.length || 1);

  const form = useForm({ rating: '5', text: '' }, (v) => ({ text: required('Write a sentence or two')(v.text) }));

  const handleSubmit = form.handleSubmit(({ rating, text }) => {
    if (!user) return;
    const review: Review = {
      id: createId(),
      userId: user.id,
      author: user.name,
      rating: Number(rating),
      text: text.trim(),
      createdAt: new Date().toISOString(),
    };
    setAll((prev) => ({ ...prev, [productId]: [review, ...(prev[productId] ?? [])] }));
    setWriting(false);
    form.reset();
    toast('Review posted');
  });

  return (
    <section className="section reviews">
      <div className="section-head">
        <h2>Reviews</h2>
        {reviews.length > 0 && (
          <p>
            <Stars rating={average} /> {average.toFixed(1)} from {plural(reviews.length, 'review')}
          </p>
        )}
      </div>

      {reviews.length === 0 && !writing && <p>No reviews yet. If you own this, tell others how it holds up.</p>}

      {!user ? (
        <Link to="/sign-in" state={{ from: location.pathname }} className="button button-outline">
          Sign in to write a review
        </Link>
      ) : mine ? null : writing ? (
        <form onSubmit={handleSubmit} noValidate className="narrow-form">
          <Field label="Rating" as="select" {...form.field('rating')}>
            <option value="5">5 stars</option>
            <option value="4">4 stars</option>
            <option value="3">3 stars</option>
            <option value="2">2 stars</option>
            <option value="1">1 star</option>
          </Field>
          <Field label="Your review" as="textarea" {...form.field('text')} />
          <div className="button-row">
            <button className="button">Post review</button>
            <button type="button" className="button button-outline" onClick={() => setWriting(false)}>
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <button type="button" className="button button-outline" onClick={() => setWriting(true)}>
          Write a review
        </button>
      )}

      <ul className="review-list">
        {reviews.map((r) => (
          <li key={r.id}>
            <Stars rating={r.rating} />
            <p>{r.text}</p>
            <p className="muted">
              {r.author}, {formatDate(r.createdAt)}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
