import { cache } from 'react';
import { readApi } from '@/shared/api/index.server';
import type { LaunchSite } from '../model/types';

export const getLaunchSites = cache(() => readApi<LaunchSite[]>('/api/launch-sites'));

export const getLaunchSite = cache((id: string) => readApi<LaunchSite>(`/api/launch-sites/${encodeURIComponent(id)}`));
