import { cache } from 'react';
import { readApi } from '@/shared/api/index.server';
import type { Launch } from '../model/launch';

export const getLaunches = cache(() => readApi<Launch[]>('/api/launches'));

export const getLaunch = cache((id: string) => readApi<Launch>(`/api/launches/${encodeURIComponent(id)}`));
