'use client';

import Link from 'next/link';
import { useActionState, useId } from 'react';
import type { AdminFormState } from '@/shared/lib/admin-form';
import type { AdminFormField } from '../model/types';
import styles from './admin-form.module.scss';

interface AdminFormProps {
  saveAction: (state: AdminFormState, data: FormData) => Promise<AdminFormState>;
  fields: readonly AdminFormField[];
  initialValues: Record<string, string>;
  listHref: string;
  editing: boolean;
}

export function AdminForm({ saveAction, fields, initialValues, listHref, editing }: AdminFormProps) {
  const [state, formAction, pending] = useActionState(saveAction, {
    values: initialValues,
    fieldErrors: {},
  });
  const prefix = useId();

  return (
    <form action={formAction} className={styles.form} aria-busy={pending}>
      {state.error && <p className={styles.error} role="alert">{state.error}</p>}
      <fieldset className={styles.fields} disabled={pending}>
        {fields.map((field) => {
          const id = `${prefix}-${field.name}`;
          const message = state.fieldErrors[field.name];
          const attributes = {
            id,
            name: field.name,
            defaultValue: state.values[field.name] ?? '',
            required: true,
            'aria-invalid': Boolean(message),
            'aria-describedby': message ? `${id}-error` : undefined,
          };

          return (
            <div className={styles.field} key={field.name}>
              <label htmlFor={id}>{field.label}</label>
              {renderControl(field, attributes)}
              {message && <p id={`${id}-error`} className={styles.error}>{message}</p>}
            </div>
          );
        })}
      </fieldset>
      <div className={styles.actions}>
        <button type="submit" disabled={pending}>
          {pending ? 'Сохранение…' : editing ? 'Сохранить' : 'Добавить'}
        </button>
        <Link href={listHref}>Отмена</Link>
      </div>
    </form>
  );
}

function renderControl(field: AdminFormField, attributes: {
  id: string;
  name: string;
  defaultValue: string;
  required: boolean;
  'aria-invalid': boolean;
  'aria-describedby': string | undefined;
}) {
  switch (field.kind) {
    case 'text':
      return <input {...attributes} type="text" maxLength={field.maxLength} />;
    case 'textarea':
      return <textarea {...attributes} rows={5} maxLength={field.maxLength} />;
    case 'datetime-local':
      return <input {...attributes} type="datetime-local" step="0.001" />;
    case 'select':
      return (
        <select key={attributes.defaultValue} {...attributes}>
          <option value="" disabled>Выберите значение</option>
          {field.options.map(({ value, label }) => <option value={value} key={value}>{label}</option>)}
        </select>
      );
  }
}
