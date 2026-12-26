import { STATES } from '../config';
import * as check from '../lib/validation';
import type { Address } from '../types';
import { Field } from './ui';
import type { FieldBinding } from './ui';

export type AddressValues = Omit<Address, 'id'>;

export const emptyAddress: AddressValues = {
  fullName: '',
  phone: '',
  line1: '',
  line2: '',
  city: '',
  state: '',
  pin: '',
};

export const validateAddress = (v: AddressValues) => ({
  fullName: check.required('Enter the name of the person receiving this')(v.fullName),
  phone: check.phone(v.phone),
  line1: check.required('Enter a flat, house or building')(v.line1),
  city: check.required('Enter a city')(v.city),
  state: check.required('Choose a state')(v.state),
  pin: check.pin(v.pin),
});

export function AddressFields({ field }: { field(name: keyof AddressValues): FieldBinding }) {
  return (
    <div className="form-grid">
      <Field label="Full name" autoComplete="name" {...field('fullName')} />
      <Field label="Mobile number" type="tel" autoComplete="tel" {...field('phone')} />
      <Field label="Flat, house or building" autoComplete="address-line1" className="span-2" {...field('line1')} />
      <Field label="Street and area (optional)" autoComplete="address-line2" className="span-2" {...field('line2')} />
      <Field label="City" autoComplete="address-level2" {...field('city')} />
      <Field label="PIN code" inputMode="numeric" maxLength={6} autoComplete="postal-code" {...field('pin')} />
      <Field label="State" as="select" autoComplete="address-level1" className="span-2" {...field('state')}>
        <option value="">Choose a state</option>
        {STATES.map((s) => (
          <option key={s}>{s}</option>
        ))}
      </Field>
    </div>
  );
}

export function AddressText({ address }: { address: Address }) {
  return (
    <address>
      <strong>{address.fullName}</strong>
      <br />
      {address.line1}
      {address.line2 && `, ${address.line2}`}
      <br />
      {address.city}, {address.state} {address.pin}
      <br />
      {address.phone}
    </address>
  );
}
