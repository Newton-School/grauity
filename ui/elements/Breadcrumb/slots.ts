import { createSlots } from '../../slots';

export type BreadcrumbSlot = 'expand' | 'item' | 'list' | 'separator' | 'text';

export const { withSlots: withBreadcrumbSlots, useSlot: useBreadcrumbSlot } =
    createSlots<BreadcrumbSlot>('Breadcrumb');
