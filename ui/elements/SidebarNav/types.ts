import React from 'react';

import { grauityIconName } from '../../core';
import { RenderLink } from '../Breadcrumb/types';

export interface SidebarNavItem {
    id: string;
    label: string;
    icon?: grauityIconName;
    href?: string;
    onClick?: (event: React.MouseEvent<HTMLElement>) => void;
    badge?: string | number;
    isDisabled?: boolean;
    items?: SidebarNavItem[];
}

export interface SidebarNavGroup {
    id: string;
    label?: string;
    items: SidebarNavItem[];
}

export interface SidebarNavProps
    extends Omit<React.HTMLAttributes<HTMLElement>, 'children'> {
    groups: SidebarNavGroup[];
    activeItemId?: string;
    isCollapsed?: boolean;
    renderLink?: RenderLink;
    ariaLabel?: string;
}

export interface SidebarNavContextValue {
    activeItemId?: string;
    isCollapsed: boolean;
    renderLink: RenderLink;
}
