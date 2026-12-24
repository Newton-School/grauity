import { grauityIconName, grauityIconSizeName } from '../../core';
import { ComponentColor } from '../../foundations';
import { TypographyVariantType } from '../Typography/types';
import { EmptyStateSize, EmptyStateVariant } from './types';

export const EMPTY_STATE_VARIANT_MAPPING: Record<
    EmptyStateVariant,
    { title: string; icon: grauityIconName; color: ComponentColor }
> = {
    default: {
        title: 'Nothing here yet',
        icon: 'folder-open',
        color: 'brand',
    },
    search: { title: 'No results', icon: 'search', color: 'purple' },
    error: {
        title: 'Something went wrong',
        icon: 'exclamation-triangle',
        color: 'error',
    },
    loading: { title: 'Loading', icon: 'loading', color: 'brand' },
};

export const EMPTY_STATE_SIZE_MAPPING: Record<
    EmptyStateSize,
    {
        padding: string;
        gap: string;
        titleVariant: TypographyVariantType;
        descriptionVariant: TypographyVariantType;
        loaderSize: grauityIconSizeName;
    }
> = {
    small: {
        padding: 'var(--spacing-16px, 16px)',
        gap: 'var(--spacing-12px, 12px)',
        titleVariant: 'paragraph-sb-p3',
        descriptionVariant: 'paragraph-md-p4',
        loaderSize: '24',
    },
    medium: {
        padding: 'var(--spacing-40px, 40px) var(--spacing-24px, 24px)',
        gap: 'var(--spacing-20px, 20px)',
        titleVariant: 'heading-sb-h6',
        descriptionVariant: 'paragraph-md-p3',
        loaderSize: '40',
    },
};
