import React from 'react';

import { type SlotProps } from '../../config';
import { ComponentColor } from '../../foundations';
import { IconValue } from '../Icon';
import { type EmptyStateSlot } from './config';

export type EmptyStateVariant = 'default' | 'error' | 'search';

export type EmptyStateSize = 'small' | 'medium';

export interface EmptyStateProps
    extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title' | 'children'>,
        SlotProps<EmptyStateSlot> {
    title: React.ReactNode;
    description?: React.ReactNode;
    icon?: IconValue;
    illustration?: React.ReactNode;
    actions?: React.ReactNode;
    shouldFollowPointer?: boolean;
    color?: ComponentColor;
    variant?: EmptyStateVariant;
    size?: EmptyStateSize;
}

export interface StyledEmptyStateProps {
    $size: EmptyStateSize;
}
