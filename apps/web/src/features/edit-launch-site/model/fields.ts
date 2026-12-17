import type { AdminFormField } from '@/shared/ui/admin-form';

export const launchSiteFields = [
  { name: 'name', label: 'Название', kind: 'text', maxLength: 120 },
  { name: 'location', label: 'Местоположение', kind: 'text', maxLength: 160 },
  { name: 'description', label: 'Описание', kind: 'textarea', maxLength: 3000 },
] as const satisfies readonly AdminFormField[];
