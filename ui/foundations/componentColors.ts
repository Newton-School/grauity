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
}

export const COMPONENT_COLORS: Record<ComponentColor, ComponentColorValues> = {
    neutral: {
        solid: 'var(--neutral-700, #5b6271)',
        subtle: 'var(--bg-subtle-tertiary-default, #edeff3)',
        text: 'var(--text-emphasis-secondary-default, #5b6271)',
    },
    brand: {
        solid: 'var(--bg-emphasis-brand-default, #0673f9)',
        subtle: 'var(--bg-subtle-brand-default, #e5f1ff)',
        text: 'var(--text-emphasis-brand-default, #0673f9)',
    },
    success: {
        solid: 'var(--bg-emphasis-success-default, #009965)',
        subtle: 'var(--bg-subtle-success-default, #d9fced)',
        text: 'var(--text-emphasis-success-default, #007a51)',
    },
    warning: {
        solid: 'var(--bg-emphasis-warning-default, #f37216)',
        subtle: 'var(--bg-subtle-warning-default, #fff1e5)',
        text: 'var(--text-emphasis-warning-default, #de5a02)',
    },
    error: {
        solid: 'var(--bg-emphasis-error-default, #d22d3a)',
        subtle: 'var(--bg-subtle-error-default, #ffe5e7)',
        text: 'var(--text-emphasis-error-default, #d22d3a)',
    },
    yellow: {
        solid: 'var(--bg-emphasis-yellow-default, #f59700)',
        subtle: 'var(--bg-subtle-yellow-default, #fff3d6)',
        text: 'var(--text-emphasis-yellow-default, #d17300)',
    },
    purple: {
        solid: 'var(--bg-emphasis-purple-default, #6138d3)',
        subtle: 'var(--bg-subtle-purple-default, #f5e5ff)',
        text: 'var(--text-emphasis-purple-default, #6138d3)',
    },
};
