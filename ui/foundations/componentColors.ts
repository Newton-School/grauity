export type ComponentColor =
    | 'neutral'
    | 'brand'
    | 'success'
    | 'warning'
    | 'error'
    | 'yellow'
    | 'purple';

interface ComponentColorValues {
    solid: string;
    subtle: string;
    text: string;
    line: string;
    wash: string;
    strongText: string;
}

const COLORS: Record<
    ComponentColor,
    Omit<ComponentColorValues, 'wash' | 'strongText'>
> = {
    neutral: {
        solid: 'var(--neutral-700, #5b6271)',
        subtle: 'var(--bg-subtle-tertiary-default, #edeff3)',
        text: 'var(--text-emphasis-secondary-default, #5b6271)',
        line: 'var(--border-subtle-primary-default, #e1e5ea)',
    },
    brand: {
        solid: 'var(--bg-emphasis-brand-default, #0673f9)',
        subtle: 'var(--bg-subtle-brand-default, #e5f1ff)',
        text: 'var(--text-emphasis-brand-default, #0673f9)',
        line: 'var(--border-subtle-brand-default, #61a8ff)',
    },
    success: {
        solid: 'var(--bg-emphasis-success-default, #009965)',
        subtle: 'var(--bg-subtle-success-default, #d9fced)',
        text: 'var(--text-emphasis-success-default, #007a51)',
        line: 'var(--border-subtle-success-default, #acf7d3)',
    },
    warning: {
        solid: 'var(--bg-emphasis-warning-default, #f37216)',
        subtle: 'var(--bg-subtle-warning-default, #fff1e5)',
        text: 'var(--text-emphasis-warning-default, #de5a02)',
        line: 'var(--border-subtle-warning-default, #ffd2ba)',
    },
    error: {
        solid: 'var(--bg-emphasis-error-default, #d22d3a)',
        subtle: 'var(--bg-subtle-error-default, #ffe5e7)',
        text: 'var(--text-emphasis-error-default, #d22d3a)',
        line: 'var(--border-subtle-error-default, #fbbbbf)',
    },
    yellow: {
        solid: 'var(--bg-emphasis-yellow-default, #f59700)',
        subtle: 'var(--bg-subtle-yellow-default, #fff3d6)',
        text: 'var(--text-emphasis-yellow-default, #d17300)',
        line: 'var(--border-subtle-yellow-default, #ffd580)',
    },
    purple: {
        solid: 'var(--bg-emphasis-purple-default, #6138d3)',
        subtle: 'var(--bg-subtle-purple-default, #f5e5ff)',
        text: 'var(--text-emphasis-purple-default, #6138d3)',
        line: 'var(--border-subtle-purple-default, #cebcfe)',
    },
};

const withWash = (color: ComponentColor): ComponentColorValues => ({
    ...COLORS[color],
    wash: `color-mix(in srgb, ${COLORS[color].solid} 12%, var(--bg-subtle-raised-default, #ffffff))`,
    strongText: `color-mix(in srgb, ${COLORS[color].text} 76%, var(--text-emphasis-primary-default, #16191d))`,
});

export const COMPONENT_COLORS: Record<ComponentColor, ComponentColorValues> = {
    neutral: withWash('neutral'),
    brand: withWash('brand'),
    success: withWash('success'),
    warning: withWash('warning'),
    error: withWash('error'),
    yellow: withWash('yellow'),
    purple: withWash('purple'),
};
