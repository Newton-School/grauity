import React from 'react';
import { grauityIconName } from 'ui/core';

export type EmptyStateVariant = 'default' | 'error' | 'search';

export type EmptyStateSize = 'small' | 'medium';

export interface EmptyStateProps
    extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title' | 'children'> {
    title: React.ReactNode;
    description?: React.ReactNode;
    icon?: grauityIconName | null;
    illustration?: React.ReactNode;
    actions?: React.ReactNode;
    variant?: EmptyStateVariant;
    size?: EmptyStateSize;
}

export interface StyledEmptyStateProps {
    $size: EmptyStateSize;
}

export interface StyledEmptyStateIconProps {
    $size: EmptyStateSize;
    $variant: EmptyStateVariant;
}
