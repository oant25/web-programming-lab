import { cache } from 'react';
import { readApi } from '@/shared/api/index.server';
import type { Operator } from '../model/types';

export const getOperators = cache(() => readApi<Operator[]>('/api/operators'));

export const getOperator = cache((id: string) => readApi<Operator>(`/api/operators/${encodeURIComponent(id)}`));
