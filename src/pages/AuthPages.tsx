import { useState } from 'react';
import type { ReactNode } from 'react';
import { Link, Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { ProductArt } from '../components/ProductArt';
import { Field, FormError, PageTitle } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { COLORS } from '../data/catalog';
import { useForm } from '../hooks/useForm';
import * as check from '../lib/validation';

/** Wrap routes that need an account. Remembers where the person was going. */
export function RequireAuth() {
  const { user } = useAuth();
  const { pathname } = useLocation();
  return user ? <Outlet /> : <Navigate to="/sign-in" state={{ from: pathname }} replace />;
}

/** Runs an async action and exposes its error message and busy state. */
function useSubmit() {
  const [error, setError] = useState<string>();
  const [busy, setBusy] = useState(false);
  const run = async (action: () => Promise<void>) => {
    setBusy(true);
    setError(undefined);
    try {
      await action();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong. Try again.');
    } finally {
      setBusy(false);
    }
  };
  return { error, busy, run };
}

function AuthShell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="wrap page auth">
      <PageTitle>{title}</PageTitle>
      <div className="auth-form">
        <h1>{title}</h1>
        {children}
      </div>
      <div className="auth-picture" aria-hidden="true">
        <ProductArt art="cabinet" color={COLORS['Rani pink']} />
        <ProductArt art="stool" color={COLORS.Marigold} />
        <ProductArt art="planter" color={COLORS.Sky} />
      </div>
    </div>
  );
}

function useReturnPath() {
  const from = (useLocation().state as { from?: string } | null)?.from;
  return from ?? '/account';
}

export function SignInPage() {
  const { user, signIn } = useAuth();
  const from = useReturnPath();
  const { error, busy, run } = useSubmit();
  const form = useForm({ email: '', password: '' }, (v) => ({
    email: check.email(v.email),
    password: check.required('Enter your password')(v.password),
  }));

  // Also handles the redirect after signing in.
  if (user) return <Navigate to={from} replace />;

  return (
    <AuthShell title="Sign in">
      <form onSubmit={form.handleSubmit((v) => run(() => signIn(v.email, v.password)))} noValidate>
        <FormError>{error}</FormError>
        <Field label="Email" type="email" autoComplete="email" {...form.field('email')} />
        <Field label="Password" type="password" autoComplete="current-password" {...form.field('password')} />
        <p><Link to="/forgot-password">Forgot your password?</Link></p>
        <button className="button button-wide" disabled={busy}>Sign in</button>
      </form>
      <p>New here? <Link to="/sign-up" state={{ from }}>Create an account</Link></p>
    </AuthShell>
  );
}

export function SignUpPage() {
  const { user, signUp } = useAuth();
  const from = useReturnPath();
  const { error, busy, run } = useSubmit();
  const form = useForm({ name: '', email: '', password: '', confirm: '' }, (v) => ({
    name: check.required('Enter your name')(v.name),
    email: check.email(v.email),
    password: check.password(v.password),
    confirm: v.confirm === v.password ? undefined : 'The passwords do not match',
  }));

  if (user) return <Navigate to={from} replace />;

  return (
    <AuthShell title="Create an account">
      <p className="notice">Demo store: your account stays in this browser. Don’t reuse a real password.</p>
      <form onSubmit={form.handleSubmit((v) => run(() => signUp(v)))} noValidate>
        <FormError>{error}</FormError>
        <Field label="Full name" autoComplete="name" {...form.field('name')} />
        <Field label="Email" type="email" autoComplete="email" {...form.field('email')} />
        <Field label="Password" type="password" autoComplete="new-password" hint="At least 8 characters" {...form.field('password')} />
        <Field label="Confirm password" type="password" autoComplete="new-password" {...form.field('confirm')} />
        <button className="button button-wide" disabled={busy}>Create account</button>
      </form>
      <p>Already have an account? <Link to="/sign-in" state={{ from }}>Sign in</Link></p>
    </AuthShell>
  );
}

export function ForgotPasswordPage() {
  const { accountExists, resetPassword } = useAuth();
  const { error, busy, run } = useSubmit();
  const [email, setEmail] = useState<string | null>(null);
  const toast = useToast();
  const navigate = useNavigate();

  const emailForm = useForm({ email: '' }, (v) => ({ email: check.email(v.email) }));
  const passwordForm = useForm({ password: '', confirm: '' }, (v) => ({
    password: check.password(v.password),
    confirm: v.confirm === v.password ? undefined : 'The passwords do not match',
  }));

  const findAccount = emailForm.handleSubmit((v) =>
    run(async () => {
      if (!(await accountExists(v.email))) throw new Error('No account uses that email. Check it, or create an account.');
      setEmail(v.email);
    }),
  );

  const savePassword = passwordForm.handleSubmit((v) =>
    run(async () => {
      await resetPassword(email!, v.password);
      toast('Password changed. Sign in with the new one.');
      navigate('/sign-in');
    }),
  );

  return (
    <AuthShell title="Reset your password">
      <FormError>{error}</FormError>
      {email === null ? (
        <form onSubmit={findAccount} noValidate key="email">
          <Field label="Email" type="email" autoComplete="email" {...emailForm.field('email')} />
          <button className="button button-wide" disabled={busy}>Continue</button>
        </form>
      ) : (
        <form onSubmit={savePassword} noValidate key="password">
          {/* A live store must email a one-time link here instead of going straight to this step. */}
          <p className="notice">Demo store: a live site would email a link to {email} before this step.</p>
          <Field label="New password" type="password" autoComplete="new-password" hint="At least 8 characters" {...passwordForm.field('password')} />
          <Field label="Confirm new password" type="password" autoComplete="new-password" {...passwordForm.field('confirm')} />
          <button className="button button-wide" disabled={busy}>Change password</button>
        </form>
      )}
      <p><Link to="/sign-in">Back to sign in</Link></p>
    </AuthShell>
  );
}
