import { createContext, useContext } from 'react';
import type { ReactNode } from 'react';
import type { Address, User } from '../types';
import { usePersistentState } from '../hooks/usePersistentState';
import { createId } from '../lib/id';

/*
 * DEMO ONLY. Accounts live in this browser's localStorage, passwords included,
 * so the whole journey works without a server. Before going live, replace the
 * bodies of these functions with calls to your backend. They are already
 * async, so the pages that use them do not need to change.
 */
interface StoredUser extends User {
  password: string;
}

interface AuthValue {
  user: User | null;
  signUp(input: { name: string; email: string; password: string }): Promise<void>;
  signIn(email: string, password: string): Promise<void>;
  signOut(): void;
  accountExists(email: string): Promise<boolean>;
  resetPassword(email: string, password: string): Promise<void>;
  changePassword(current: string, next: string): Promise<void>;
  updateProfile(patch: Pick<User, 'name' | 'email' | 'phone'>): Promise<void>;
  saveAddress(address: Omit<Address, 'id'> & { id?: string }): void;
  removeAddress(id: string): void;
}

const AuthContext = createContext<AuthValue | null>(null);
const normalise = (email: string) => email.trim().toLowerCase();

export function AuthProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = usePersistentState<StoredUser[]>('users', []);
  const [sessionId, setSessionId] = usePersistentState<string | null>('session', null);

  const current = users.find((u) => u.id === sessionId) ?? null;
  const findByEmail = (email: string) => users.find((u) => u.email === normalise(email));

  const updateUser = (id: string, change: (u: StoredUser) => StoredUser) =>
    setUsers((all) => all.map((u) => (u.id === id ? change(u) : u)));

  const requireUser = () => {
    if (!current) throw new Error('Sign in to continue');
    return current;
  };

  const value: AuthValue = {
    user: current,

    async signUp({ name, email, password }) {
      if (findByEmail(email)) throw new Error('An account with this email already exists. Sign in instead.');
      const user: StoredUser = {
        id: createId(),
        name: name.trim(),
        email: normalise(email),
        phone: '',
        addresses: [],
        password,
      };
      setUsers((all) => [...all, user]);
      setSessionId(user.id);
    },

    async signIn(email, password) {
      const user = findByEmail(email);
      if (!user || user.password !== password) throw new Error('That email and password do not match an account.');
      setSessionId(user.id);
    },

    signOut: () => setSessionId(null),

    accountExists: async (email) => Boolean(findByEmail(email)),

    async resetPassword(email, password) {
      const user = findByEmail(email);
      if (!user) throw new Error('No account uses that email.');
      updateUser(user.id, (u) => ({ ...u, password }));
    },

    async changePassword(currentPassword, next) {
      const user = requireUser();
      if (user.password !== currentPassword) throw new Error('Your current password is not correct.');
      updateUser(user.id, (u) => ({ ...u, password: next }));
    },

    async updateProfile(patch) {
      const user = requireUser();
      const clash = findByEmail(patch.email);
      if (clash && clash.id !== user.id) throw new Error('Another account already uses that email.');
      updateUser(user.id, (u) => ({
        ...u,
        name: patch.name.trim(),
        email: normalise(patch.email),
        phone: patch.phone.trim(),
      }));
    },

    saveAddress({ id, ...address }) {
      updateUser(requireUser().id, (u) => ({
        ...u,
        addresses: id
          ? u.addresses.map((a) => (a.id === id ? { ...address, id } : a))
          : [...u.addresses, { ...address, id: createId() }],
      }));
    },

    removeAddress(id) {
      updateUser(requireUser().id, (u) => ({ ...u, addresses: u.addresses.filter((a) => a.id !== id) }));
    },
  };

  return <AuthContext value={value}>{children}</AuthContext>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
