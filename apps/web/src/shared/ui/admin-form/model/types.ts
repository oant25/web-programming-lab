export type AdminFormField = { name: string; label: string } & (
  | { kind: 'text' | 'textarea'; maxLength: number }
  | { kind: 'datetime-local' }
  | { kind: 'select'; options: readonly { value: string; label: string }[] }
);
