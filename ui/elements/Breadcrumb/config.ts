import { createConfigurable } from '../../config';

export type BreadcrumbSlot = 'expand' | 'item' | 'list' | 'separator' | 'text';

export const { configure: configureBreadcrumb, useSlot: useBreadcrumbSlot } =
    createConfigurable<BreadcrumbSlot>('Breadcrumb');
