export enum TEXT_FIELD_SIZES {
    SMALL = 'small',
    MEDIUM = 'medium',
    LARGE = 'large',
    EXTRA_LARGE = 'extra-large',
}

const getPadding = (height: string, inline: string) =>
    `calc((${height} - 24px) / 2) ${inline}`;

export const TEXT_FIELD_SIZE_STYLE_MAPPING = {
    [TEXT_FIELD_SIZES.SMALL]: {
        padding: getPadding(
            'var(--spacing-32px, 32px)',
            'var(--spacing-8px, 8px)'
        ),
        fontSize: '14px',
        minHeight: 'var(--spacing-32px, 32px)',
    },
    [TEXT_FIELD_SIZES.MEDIUM]: {
        padding: getPadding(
            'var(--spacing-40px, 40px)',
            'var(--spacing-12px, 12px)'
        ),
        fontSize: '14px',
        minHeight: 'var(--spacing-40px, 40px)',
    },
    [TEXT_FIELD_SIZES.LARGE]: {
        padding: getPadding(
            'var(--spacing-48px, 48px)',
            'var(--spacing-16px, 16px)'
        ),
        fontSize: '16px',
        minHeight: 'var(--spacing-48px, 48px)',
    },
    [TEXT_FIELD_SIZES.EXTRA_LARGE]: {
        padding: getPadding(
            'var(--spacing-56px, 56px)',
            'var(--spacing-16px, 16px)'
        ),
        fontSize: '16px',
        minHeight: 'var(--spacing-56px, 56px)',
    },
};
