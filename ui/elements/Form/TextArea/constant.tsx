import { VARIANTS } from './types';

export enum VARIANTS_SIZES {
    SMALL = 'small',
    MEDIUM = 'medium',
    LARGE = 'large',
    EXTRA_LARGE = 'extra-large',
}

export const TEXT_AREA_SIZE_STYLES_MAPPING: {
    [variant in VARIANTS]: {
        [cssSelector: string]: any;
    };
} = {
    [VARIANTS_SIZES.SMALL]: {
        padding: 'var(--spacing-4px, 4px) var(--spacing-8px, 8px);',
        minHeight: 'var(--spacing-32px, 32px)',
        fontSize: '14px',
    },
    [VARIANTS_SIZES.MEDIUM]: {
        padding: 'var(--spacing-8px, 8px) var(--spacing-12px, 12px)',
        minHeight: 'var(--spacing-40px, 40px)',
        fontSize: '14px',
    },
    [VARIANTS_SIZES.LARGE]: {
        padding: 'var(--spacing-12px, 12px) var(--spacing-16px, 16px)',
        minHeight: 'var(--spacing-48px, 48px)',
        fontSize: '16px',
    },
    [VARIANTS_SIZES.EXTRA_LARGE]: {
        padding: 'var(--spacing-16px, 16px)',
        minHeight: 'var(--spacing-56px, 56px)',
        fontSize: '16px',
    },
};
