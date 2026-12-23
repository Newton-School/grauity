import { ProgressBarColor, ProgressBarSize } from './types';

export const PROGRESS_BAR_HEIGHT_MAPPING: Record<ProgressBarSize, string> = {
    small: '4px',
    medium: '8px',
    large: '12px',
};

export const PROGRESS_BAR_COLOR_MAPPING: Record<ProgressBarColor, string> = {
    brand: 'var(--bg-emphasis-brand-default, #0673f9)',
    success: 'var(--bg-emphasis-success-default, #009965)',
    warning: 'var(--bg-emphasis-warning-default, #f37216)',
    error: 'var(--bg-emphasis-error-default, #d22d3a)',
    yellow: 'var(--bg-emphasis-yellow-default, #f59700)',
    purple: 'var(--bg-emphasis-purple-default, #6138d3)',
};
