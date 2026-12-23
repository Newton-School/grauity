import React from 'react';

import { grauityIconName } from '../../core';

export interface NavLinkProps {
    href?: string;
    className: string;
    onClick?: (event: React.MouseEvent<HTMLElement>) => void;
    'aria-current'?: 'page';
    children: React.ReactNode;
}

export type RenderLink = (props: NavLinkProps) => React.ReactNode;

export interface BreadcrumbItem {
    label: React.ReactNode;
    href?: string;
    onClick?: (event: React.MouseEvent<HTMLElement>) => void;
    icon?: grauityIconName;
}

export interface BreadcrumbProps extends React.HTMLAttributes<HTMLElement> {
    items: BreadcrumbItem[];
    maxItems?: number;
    renderLink?: RenderLink;
    ariaLabel?: string;
}
