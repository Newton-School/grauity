import { StatusListStatus, StatusListStatusConfig } from './types';

export const STATUS_LIST_STATUSES: Record<
    StatusListStatus,
    StatusListStatusConfig
> = {
    success: { label: 'Success', icon: 'check', color: 'success' },
    error: { label: 'Failed', icon: 'close', color: 'error' },
    warning: {
        label: 'Warning',
        icon: 'exclamation-triangle-filled',
        color: 'warning',
    },
    running: { label: 'Running', icon: undefined, color: 'brand' },
    pending: { label: 'Pending', icon: 'clock', color: 'neutral' },
    locked: { label: 'Locked', icon: 'lock', color: 'neutral' },
};

export const STATUS_ORDER: StatusListStatus[] = [
    'success',
    'running',
    'warning',
    'error',
    'locked',
    'pending',
];
