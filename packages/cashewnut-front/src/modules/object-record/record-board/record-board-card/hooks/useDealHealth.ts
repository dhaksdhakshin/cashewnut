import { useMemo } from 'react';

import { type TagColor } from 'cashewnut-ui/components';
import { type IconComponent } from 'cashewnut-ui/display';
import { IconAlertTriangle, IconHeart } from 'cashewnut-ui/display';

type DealHealthStatus = 'active' | 'stale' | 'atRisk' | 'cold';

type DealHealth = {
  status: DealHealthStatus;
  label: string;
  color: TagColor;
  Icon: IconComponent;
  daysIdle: number;
};

const STALE_THRESHOLD_DAYS = 7;
const AT_RISK_THRESHOLD_DAYS = 14;
const COLD_THRESHOLD_DAYS = 30;

const getDaysSince = (date: string | Date): number => {
  const then = new Date(date);
  const now = new Date();
  const diffMs = now.getTime() - then.getTime();

  return Math.floor(diffMs / (1000 * 60 * 60 * 24));
};

export const computeDealHealth = (
  updatedAt: string | Date | undefined,
): DealHealth | null => {
  if (!updatedAt) {
    return null;
  }

  const daysIdle = getDaysSince(updatedAt);

  if (daysIdle < STALE_THRESHOLD_DAYS) {
    return {
      status: 'active',
      label: 'Active',
      color: 'green',
      Icon: IconHeart,
      daysIdle,
    };
  }

  if (daysIdle < AT_RISK_THRESHOLD_DAYS) {
    return {
      status: 'stale',
      label: 'Stale',
      color: 'yellow',
      Icon: IconAlertTriangle,
      daysIdle,
    };
  }

  if (daysIdle < COLD_THRESHOLD_DAYS) {
    return {
      status: 'atRisk',
      label: 'At Risk',
      color: 'orange',
      Icon: IconAlertTriangle,
      daysIdle,
    };
  }

  return {
    status: 'cold',
    label: 'Cold',
    color: 'gray',
    Icon: IconAlertTriangle,
    daysIdle,
  };
};

export const useDealHealth = (
  updatedAt: string | Date | undefined,
): DealHealth | null => {
  return useMemo(() => computeDealHealth(updatedAt), [updatedAt]);
};
