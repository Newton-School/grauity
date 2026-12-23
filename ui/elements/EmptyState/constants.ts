import { grauityIconName, grauityIconSizeName } from 'ui/core';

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

export const EMPTY_STATE_SIZE_MAPPING: Record<
    EmptyStateSize,
    {
        padding: string;
        gap: string;
        iconBox: string;
        iconSize: grauityIconSizeName;
        titleVariant: TypographyVariantType;
        descriptionVariant: TypographyVariantType;
    }
> = {
    small: {
        padding: 'var(--spacing-16px, 16px)',
        gap: 'var(--spacing-8px, 8px)',
        iconBox: '32px',
        iconSize: '20',
        titleVariant: 'paragraph-sb-p3',
        descriptionVariant: 'paragraph-md-p4',
    },
    medium: {
        padding: 'var(--spacing-40px, 40px) var(--spacing-24px, 24px)',
        gap: 'var(--spacing-16px, 16px)',
        iconBox: '56px',
        iconSize: '28',
        titleVariant: 'heading-sb-h6',
        descriptionVariant: 'paragraph-md-p3',
    },
};
