import type { Metadata } from 'next';

export { PlanetsPage as default } from '@/_pages/planets';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Планеты',
};
