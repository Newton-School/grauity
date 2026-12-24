import { grauityIconName } from '../../core';
import { ComponentColor } from '../../foundations';
import { TypographyVariantType } from '../Typography/types';
import { EmptyStateSize, EmptyStateVariant } from './types';

export const EMPTY_STATE_ICON_MAPPING: Record<
    EmptyStateVariant,
    grauityIconName
> = {
    default: 'folder-open',
    error: 'exclamation-triangle',
    search: 'search',
};

export const EMPTY_STATE_COLOR_MAPPING: Record<
    EmptyStateVariant,
    ComponentColor
> = {
    default: 'brand',
    error: 'error',
    search: 'purple',
};

export const EMPTY_STATE_SIZE_MAPPING: Record<
    EmptyStateSize,
    {
        padding: string;
        gap: string;
        titleVariant: TypographyVariantType;
        descriptionVariant: TypographyVariantType;
    }
> = {
    small: {
        padding: 'var(--spacing-16px, 16px)',
        gap: 'var(--spacing-12px, 12px)',
        titleVariant: 'paragraph-sb-p3',
        descriptionVariant: 'paragraph-md-p4',
    },
    medium: {
        padding: 'var(--spacing-40px, 40px) var(--spacing-24px, 24px)',
        gap: 'var(--spacing-20px, 20px)',
        titleVariant: 'heading-sb-h6',
        descriptionVariant: 'paragraph-md-p3',
    },
};
