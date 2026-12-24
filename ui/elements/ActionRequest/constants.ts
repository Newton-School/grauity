import {
    ActionRequestLabels,
    ActionRequestStatus,
    ActionRequestStatusConfig,
} from './types';

export const ACTION_REQUEST_LABELS: ActionRequestLabels = {
    approve: 'Allow',
    deny: 'Deny',
    edit: 'Edit',
    remember: 'Do not ask again',
    showDetails: 'Show details',
    hideDetails: 'Hide details',
    status: {
        pending: 'Needs your approval',
        running: 'In progress',
        approved: 'Allowed',
        denied: 'Denied',
        failed: 'Failed',
    },
};

export const ACTION_REQUEST_STATUSES: Record<
    ActionRequestStatus,
    ActionRequestStatusConfig
> = {
    pending: { icon: undefined, color: 'neutral' },
    running: { icon: undefined, color: 'neutral' },
    approved: { icon: 'check', color: 'success' },
    denied: { icon: 'close', color: 'neutral' },
    failed: { icon: 'exclamation-triangle', color: 'error' },
};
