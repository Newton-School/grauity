import React from 'react';

import { type SlotProps } from '../../config';
import { IconValue } from '../Icon';
import { type BreadcrumbSlot } from './config';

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
    maxItems?: number;
    renderLink?: RenderLink;
    separator?: IconValue;
    expandIcon?: IconValue;
    getExpandLabel?: (hiddenCount: number) => string;
    ariaLabel?: string;
}
