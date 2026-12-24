import React from 'react';

import { type SlotProps } from '../../config';
import { type PageHeaderSlot } from './config';

export interface PageHeaderProps
    extends Omit<React.HTMLAttributes<HTMLElement>, 'title' | 'children'>,
        SlotProps<PageHeaderSlot> {
    title: React.ReactNode;
    description?: React.ReactNode;
    leading?: React.ReactNode;
    meta?: React.ReactNode;
    breadcrumb?: React.ReactNode;
    status?: React.ReactNode;
    actions?: React.ReactNode;
    tabs?: React.ReactNode;
    size?: 'medium' | 'large';
    showDivider?: boolean;
    headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
}
