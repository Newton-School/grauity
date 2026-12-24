import React from 'react';

import { type SlotProps } from '../../config';
import { ComponentColor } from '../../foundations';
import { RenderLink } from '../Breadcrumb/types';
import { IconValue } from '../Icon';
import { type SidebarNavSlot } from './config';

export interface SidebarNavItem {
    id: string;
    label: string;
    icon?: IconValue;
    href?: string;
    onClick?: (event: React.MouseEvent<HTMLElement>) => void;
    badge?: string | number;
    badgeColor?: ComponentColor;
    suffix?: React.ReactNode;
    isDisabled?: boolean;
    items?: SidebarNavItem[];
}

export interface SidebarNavGroup {
    id: string;
    label?: string;
    action?: React.ReactNode;
    items: SidebarNavItem[];
}

export interface SidebarNavProps
    extends Omit<React.HTMLAttributes<HTMLElement>, 'children'>,
        SlotProps<SidebarNavSlot> {
    groups: SidebarNavGroup[];
    activeItemId?: string;
    isCollapsed?: boolean;
    variant?: 'plain' | 'raised';
    header?: React.ReactNode;
    footer?: React.ReactNode;
    expandIcon?: IconValue;
    renderLink?: RenderLink;
    ariaLabel?: string;
}

export interface SidebarNavContextValue {
    activeItemId?: string;
    isCollapsed: boolean;
    renderLink: RenderLink;
    expandIcon: IconValue;
}
