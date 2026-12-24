import React from 'react';

import { ComponentColor } from '../../foundations';
import { type SlotProps } from '../../slots';
import { IconValue } from '../Icon';
import { type EmptyStateSlot } from './slots';

export type EmptyStateVariant = 'default' | 'search' | 'error' | 'loading';

export type EmptyStateSize = 'small' | 'medium';

export interface EmptyStateProps
    extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title' | 'children'>,
        SlotProps<EmptyStateSlot> {
    title?: React.ReactNode;
    description?: React.ReactNode;
    icon?: IconValue;
    illustration?: React.ReactNode;
    actions?: React.ReactNode;
    onRetry?: () => void;
    retryText?: string;
    color?: ComponentColor;
    variant?: EmptyStateVariant;
    size?: EmptyStateSize;
}

export interface StyledEmptyStateProps {
    $size: EmptyStateSize;
}
