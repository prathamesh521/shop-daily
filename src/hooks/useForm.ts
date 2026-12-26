import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';

type Values = Record<string, string>;
type Errors<T> = Partial<Record<keyof T, string>>;

/**
 * Small form helper for text fields. Errors show on submit, then clear as the
 * person fixes each field. The first invalid field gets focus.
 */
export function useForm<T extends Values>(initial: T, validate: (values: T) => Errors<T>) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<Errors<T>>({});

  const setValue = (name: keyof T, value: string) => {
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((e) => ({ ...e, [name]: undefined }));
  };

  /** Spread onto <Field>. */
  const field = (name: keyof T & string) => ({
    name,
    value: values[name] as string,
    error: errors[name],
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setValue(name, e.target.value),
  });

  const handleSubmit = (onValid: (values: T) => void) => (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const found = validate(values);
    setErrors(found);
    if (Object.values(found).some(Boolean)) {
      // Focus in page order, once the error messages have rendered.
      requestAnimationFrame(() => form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }
    onValid(values);
  };

  const reset = (next: T = initial) => {
    setValues(next);
    setErrors({});
  };

  return { values, errors, setErrors, setValue, field, handleSubmit, reset };
}
