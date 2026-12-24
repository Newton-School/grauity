import React from 'react';

import { type SlotProps } from '../../slots';
import { IconValue } from '../Icon';
import { type BreadcrumbSlot } from './slots';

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
    icon?: IconValue;
}

export interface BreadcrumbProps
    extends React.HTMLAttributes<HTMLElement>,
        SlotProps<BreadcrumbSlot> {
    items: BreadcrumbItem[];
    variant?: 'path' | 'back';
    maxItems?: number;
    renderLink?: RenderLink;
    getExpandLabel?: (hiddenCount: number) => string;
    ariaLabel?: string;
}
