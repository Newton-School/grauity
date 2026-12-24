import React from 'react';

import { type SlotProps } from '../../config';
import { ComponentColor, IconPlacementProps } from '../../foundations';
import { IconValue } from '../Icon';
import { type RevealListSlot } from './config';

export interface RevealListItem {
    id?: string | number;
    title?: React.ReactNode;
    content?: React.ReactNode;
    preview?: React.ReactNode;
    meta?: React.ReactNode;
    icon?: IconValue;
    color?: ComponentColor;
    revealButtonText?: string;
    confirmMessage?: React.ReactNode;
    confirmText?: string;
    isDisabled?: boolean;
}

export interface RevealListLabels {
    reveal: string;
    cancel: string;
    getItemTitle: (index: number) => string;
    getCount: (revealedCount: number, total: number) => string;
}

export interface RevealListProps
    extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title' | 'children'>,
        IconPlacementProps,
        SlotProps<RevealListSlot> {
    items: RevealListItem[];
    title?: React.ReactNode;
    revealedCount?: number;
    defaultRevealedCount?: number;
    onReveal?: (revealedCount: number) => void;
    icon?: IconValue;
    lockedIcon?: IconValue;
    revealIcon?: IconValue;
    color?: ComponentColor;
    showCount?: boolean;
    showStack?: boolean;
    loading?: boolean;
    isDisabled?: boolean;
    labels?: Partial<RevealListLabels>;
    renderFooter?: (revealedCount: number, total: number) => React.ReactNode;
}
