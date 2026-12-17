import type { AdminFormField } from '@/shared/ui/admin-form';

export const operatorFields = [
  { name: 'name', label: 'Название', kind: 'text', maxLength: 120 },
  { name: 'country', label: 'Страна', kind: 'text', maxLength: 120 },
  { name: 'description', label: 'Описание', kind: 'textarea', maxLength: 3000 },
] as const satisfies readonly AdminFormField[];
