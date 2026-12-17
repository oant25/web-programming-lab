import type { LaunchSite } from '@/entities/launch-site/@x/launch';
import type { Operator } from '@/entities/operator/@x/launch';

type LaunchStatus = 'PLANNED' | 'SUCCESS' | 'PARTIAL_FAILURE' | 'FAILED' | 'CANCELLED';

export const launchStatusLabels: Record<LaunchStatus, string> = {
  PLANNED: 'Запланирован',
  SUCCESS: 'Успешный запуск',
  PARTIAL_FAILURE: 'Частичная неудача',
  FAILED: 'Неудачный запуск',
  CANCELLED: 'Отменён',
};

export interface Launch {
  id: string;
  name: string;
  launchDate: string;
  status: LaunchStatus;
  rocket: string;
  description: string;
  launchSiteId: string;
  operatorId: string;
  launchSite: LaunchSite;
  operator: Operator;
}
