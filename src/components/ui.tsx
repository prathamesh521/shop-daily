import { useId } from 'react';
import type { ChangeEvent, ReactNode } from 'react';
import { STORE } from '../config';
import { formatPrice } from '../lib/format';

/** Sets the browser tab title. */
export function PageTitle({ children }: { children?: string }) {
  return <title>{children ? `${children} | ${STORE.name}` : `${STORE.name}: things for the home`}</title>;
}

export function Price({ amount, was }: { amount: number; was?: number }) {
  return (
    <span className="price">
      {was ? (
        <>
          <span className="sr-only">Sale price </span>
          <strong className="price-sale">{formatPrice(amount)}</strong>
          <span className="sr-only"> was </span>
          <s>{formatPrice(was)}</s>
        </>
      ) : (
        <strong>{formatPrice(amount)}</strong>
      )}
    </span>
  );
}

export function QtyStepper({
  qty,
  max,
  onChange,
  label,
}: {
  qty: number;
  max: number;
  onChange(qty: number): void;
  label: string;
}) {
  return (
    <div className="stepper" role="group" aria-label={`Quantity of ${label}`}>
      <button type="button" onClick={() => onChange(qty - 1)} disabled={qty <= 1} aria-label="One fewer">
        −
      </button>
      <span aria-live="polite">{qty}</span>
      <button type="button" onClick={() => onChange(qty + 1)} disabled={qty >= max} aria-label="One more">
        +
      </button>
    </div>
  );
}

export function EmptyState({ title, children, action }: { title: string; children: ReactNode; action?: ReactNode }) {
  return (
    <div className="empty">
      <div className="empty-shelf" aria-hidden="true" />
      <h2>{title}</h2>
      <p>{children}</p>
      {action}
    </div>
  );
}

type ControlEvent = ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>;

export interface FieldBinding {
  name: string;
  value: string;
  error?: string;
  onChange(e: ControlEvent): void;
}

interface FieldProps extends FieldBinding {
  label: string;
  hint?: string;
  as?: 'input' | 'select' | 'textarea';
  type?: string;
  autoComplete?: string;
  inputMode?: 'text' | 'numeric' | 'tel' | 'email';
  maxLength?: number;
  className?: string;
  /** <option> elements when `as` is "select". */
  children?: ReactNode;
}

/** Labelled input, select or textarea with an error message tied to it. */
export function Field({ label, hint, error, as = 'input', className = '', children, ...rest }: FieldProps) {
  const id = useId();
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined;
  const control = { id, 'aria-invalid': error ? true : undefined, 'aria-describedby': describedBy, ...rest };

  return (
    <div className={`field ${className}`}>
      <label htmlFor={id}>{label}</label>
      {as === 'select' ? (
        <select {...control}>{children}</select>
      ) : as === 'textarea' ? (
        <textarea rows={5} {...control} />
      ) : (
        <input {...control} />
      )}
      {hint && (
        <p className="field-hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
      {error && (
        <p className="field-error" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}

export function FormError({ children }: { children?: string }) {
  return children ? (
    <p className="form-error" role="alert">
      {children}
    </p>
  ) : null;
}
