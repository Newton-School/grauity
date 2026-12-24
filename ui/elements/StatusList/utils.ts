import { ComponentColor } from '../../foundations';
import { STATUS_LIST_STATUSES, STATUS_ORDER } from './constants';
import {
    StatusListItem,
    StatusListStatus,
    StatusListStatusConfig,
    StatusListStatusOverrides,
} from './types';

const countStatus = (items: StatusListItem[], status: StatusListStatus) =>
    items.filter((item) => item.status === status).length;

export const isRunning = (items: StatusListItem[]) =>
    countStatus(items, 'running') > 0;

export const getDefaultSummary = (items: StatusListItem[]) => {
    const running = countStatus(items, 'running');
    const text = `${countStatus(items, 'success')} of ${items.length} done`;
    return running > 0 ? `${text}, ${running} running` : text;
};

export const getStatusConfig = (
    { status, statusLabel, icon, color }: StatusListItem,
    overrides?: StatusListStatusOverrides
): StatusListStatusConfig => {
    const config = { ...STATUS_LIST_STATUSES[status], ...overrides?.[status] };
    return {
        label: statusLabel ?? config.label,
        icon: icon === undefined ? config.icon : icon,
        color: color ?? config.color,
    };
};

export const getSegments = (
    items: StatusListItem[],
    overrides?: StatusListStatusOverrides
): { status: StatusListStatus; count: number; color: ComponentColor }[] =>
    STATUS_ORDER.map((status) => ({
        status,
        count: countStatus(items, status),
        color: overrides?.[status]?.color ?? STATUS_LIST_STATUSES[status].color,
    })).filter(({ count }) => count > 0);

export const hasDetails = ({ details, content }: StatusListItem) =>
    Boolean(content) || details?.length > 0;
