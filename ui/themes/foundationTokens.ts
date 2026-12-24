export const motionTokens = `
    --motion-duration-0ms: 0ms;
    --motion-duration-50ms: 50ms;
    --motion-duration-100ms: 100ms;
    --motion-duration-150ms: 150ms;
    --motion-duration-200ms: 200ms;
    --motion-duration-250ms: 250ms;
    --motion-duration-300ms: 300ms;
    --motion-duration-400ms: 400ms;
    --motion-duration-600ms: 600ms;
    --motion-duration-800ms: 800ms;
    --motion-duration-1600ms: 1600ms;
    --motion-duration-3200ms: 3200ms;

    --motion-ease-enter: cubic-bezier(0.23, 1, 0.32, 1);
    --motion-ease-exit: cubic-bezier(0.6, 0, 0.8, 0.6);
    --motion-ease-move: cubic-bezier(0.4, 0, 0, 1);
    --motion-ease-hover: cubic-bezier(0.25, 0.1, 0.25, 1);
    --motion-ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);

    --motion-spring-standard: linear(0, 0.023, 0.081, 0.16, 0.248, 0.339, 0.428, 0.511, 0.588, 0.656, 0.716, 0.768, 0.813, 0.85, 0.881, 0.907, 0.928, 0.945, 0.959, 0.969, 0.978, 0.984, 0.989, 0.993, 1);
    --motion-spring-gentle: linear(0, 0.038, 0.131, 0.249, 0.376, 0.499, 0.611, 0.707, 0.788, 0.853, 0.904, 0.942, 0.969, 0.989, 1.002, 1.009, 1.013, 1.015, 1.015, 1.014, 1.012, 1.01, 1.008, 1.007, 1);
    --motion-spring-celebrate: linear(0, 0.061, 0.206, 0.388, 0.572, 0.738, 0.874, 0.974, 1.04, 1.078, 1.094, 1.093, 1.082, 1.065, 1.048, 1.031, 1.017, 1.006, 0.998, 0.994, 0.992, 0.991, 0.992, 0.993, 1);

    --motion-listitem-hover: 50ms cubic-bezier(0.25, 0.1, 0.25, 1);
    --motion-control-hover: 100ms cubic-bezier(0.25, 0.1, 0.25, 1);
    --motion-control-press: 150ms cubic-bezier(0.23, 1, 0.32, 1);
    --motion-popover-enter: 150ms cubic-bezier(0.23, 1, 0.32, 1);
    --motion-popover-exit: 100ms cubic-bezier(0.6, 0, 0.8, 0.6);
    --motion-modal-enter: 250ms cubic-bezier(0.23, 1, 0.32, 1);
    --motion-modal-exit: 200ms cubic-bezier(0.6, 0, 0.8, 0.6);
    --motion-drawer-enter: 300ms cubic-bezier(0.32, 0.72, 0, 1);
    --motion-drawer-exit: 200ms cubic-bezier(0.6, 0, 0.8, 0.6);
    --motion-disclosure-enter: 200ms cubic-bezier(0.4, 0, 0, 1);
    --motion-disclosure-exit: 150ms cubic-bezier(0.4, 0, 0, 1);
    --motion-progress: 400ms cubic-bezier(0.4, 0, 0, 1);
    --motion-glide: 300ms linear(0, 0.038, 0.131, 0.249, 0.376, 0.499, 0.611, 0.707, 0.788, 0.853, 0.904, 0.942, 0.969, 0.989, 1.002, 1.009, 1.013, 1.015, 1.015, 1.014, 1.012, 1.01, 1.008, 1.007, 1);
    --motion-release: 400ms linear(0, 0.061, 0.206, 0.388, 0.572, 0.738, 0.874, 0.974, 1.04, 1.078, 1.094, 1.093, 1.082, 1.065, 1.048, 1.031, 1.017, 1.006, 0.998, 0.994, 0.992, 0.991, 0.992, 0.993, 1);
    --motion-lift: 250ms cubic-bezier(0.23, 1, 0.32, 1);
    --motion-mark-enter: 300ms linear(0, 0.061, 0.206, 0.388, 0.572, 0.738, 0.874, 0.974, 1.04, 1.078, 1.094, 1.093, 1.082, 1.065, 1.048, 1.031, 1.017, 1.006, 0.998, 0.994, 0.992, 0.991, 0.992, 0.993, 1);
    --motion-mark-exit: 150ms cubic-bezier(0.6, 0, 0.8, 0.6);
    --motion-listitem-enter: 400ms cubic-bezier(0.23, 1, 0.32, 1);
    --motion-chart-enter: 600ms cubic-bezier(0.4, 0, 0, 1);
    --motion-highlight: 600ms cubic-bezier(0.23, 1, 0.32, 1);
    --motion-spin: 800ms linear;
    --motion-shimmer: 1600ms ease-in-out;
    --motion-pulse: 1600ms ease-in-out;
    --motion-breathe: 3200ms ease-in-out;
    --backdrop-filter: none;
    --alpha-solid: 100%;
    --solid-ring: 0px;
    --solid-glow: 0px;
    --solid-glow-strength: 0%;
    --solid-text-glow: 0px;

    --motion-press-scale: 0.97;
    --motion-popover-scale: 0.96;
    --motion-modal-scale: 0.95;
    --motion-distance-4px: 4px;
    --motion-distance-8px: 8px;
    --motion-distance-16px: 16px;
`;

export const reducedMotionTokens = `
    --motion-press-scale: 1;
    --motion-popover-scale: 1;
    --motion-modal-scale: 1;
    --motion-distance-4px: 0px;
    --motion-distance-8px: 0px;
    --motion-distance-16px: 0px;
    --motion-progress: 0ms linear;
    --motion-glide: 0ms linear;
    --motion-release: 0ms linear;
    --motion-lift: 0ms linear;
    --motion-mark-enter: 0ms linear;
    --motion-mark-exit: 0ms linear;
    --motion-listitem-enter: 0ms linear;
    --motion-chart-enter: 0ms linear;
    --motion-highlight: 0ms linear;
`;

export const LIGHT_ELEVATION = {
    control:
        '0px 1px 1px rgba(0, 36, 82, 0.06), 0px 1px 3px rgba(0, 36, 82, 0.1), 0px 0px 0px 0.5px rgba(0, 36, 82, 0.08)',
    card: '0px 1px 1px rgba(0, 36, 82, 0.03), 0px 3px 6px -2px rgba(0, 36, 82, 0.04), 0px 10px 20px -12px rgba(0, 36, 82, 0.08)',
    lift: '0px 1px 2px rgba(0, 36, 82, 0.04), 0px 8px 16px -6px rgba(0, 36, 82, 0.08), 0px 24px 40px -20px rgba(0, 36, 82, 0.2)',
    popover:
        '0px 1px 2px rgba(0, 36, 82, 0.05), 0px 8px 16px -4px rgba(0, 36, 82, 0.1), 0px 24px 48px -12px rgba(0, 36, 82, 0.18)',
    floating:
        '0px 2px 4px rgba(0, 36, 82, 0.05), 0px 16px 32px -8px rgba(0, 36, 82, 0.16), 0px 40px 72px -24px rgba(0, 36, 82, 0.24)',
    dialog: '0px 2px 4px rgba(0, 36, 82, 0.06), 0px 24px 48px -12px rgba(0, 36, 82, 0.24), 0px 56px 96px -32px rgba(0, 36, 82, 0.32)',
};

export const DARK_ELEVATION: typeof LIGHT_ELEVATION = {
    control:
        '0px 1px 2px rgba(0, 0, 0, 0.5), inset 0px 1px 0px rgba(255, 255, 255, 0.12)',
    card: '0px 1px 2px rgba(0, 0, 0, 0.4), 0px 12px 24px -16px rgba(0, 0, 0, 0.6), inset 0px 1px 0px rgba(255, 255, 255, 0.05)',
    lift: '0px 4px 8px -2px rgba(0, 0, 0, 0.5), 0px 24px 40px -16px rgba(0, 0, 0, 0.8), inset 0px 1px 0px rgba(255, 255, 255, 0.09)',
    popover:
        '0px 4px 8px rgba(0, 0, 0, 0.32), 0px 24px 48px -8px rgba(0, 0, 0, 0.72), inset 0px 1px 0px rgba(255, 255, 255, 0.06)',
    floating:
        '0px 8px 16px rgba(0, 0, 0, 0.4), 0px 40px 72px -16px rgba(0, 0, 0, 0.8), inset 0px 1px 0px rgba(255, 255, 255, 0.07)',
    dialog: '0px 8px 16px rgba(0, 0, 0, 0.4), 0px 56px 96px -24px rgba(0, 0, 0, 0.88), inset 0px 1px 0px rgba(255, 255, 255, 0.07)',
};

export const LIGHT_SURFACE = {
    'bg-subtle-raised-default': 'var(--neutral-0, #ffffff)',
    'bg-subtle-overlay-default': 'var(--neutral-0, #ffffff)',
    'bg-subtle-sunken-default': 'var(--neutral-100, #f6f7f9)',
    'bg-subtle-control-default': 'var(--neutral-0, #ffffff)',
    'border-subtle-surface-default': 'var(--neutral-300, #e1e5ea)',
    'bg-subtle-track-default': 'var(--neutral-200, #edeff3)',
};

export const DARK_SURFACE: typeof LIGHT_SURFACE = {
    'bg-subtle-raised-default': 'var(--neutral-900, #16191d)',
    'bg-subtle-overlay-default': 'var(--neutral-900, #16191d)',
    'bg-subtle-sunken-default': 'var(--neutral-1000, #0b0c0e)',
    'bg-subtle-control-default': 'var(--neutral-750, #30363d)',
    'border-subtle-surface-default': 'var(--neutral-750, #30363d)',
    'bg-subtle-track-default': 'var(--neutral-800, #23282f)',
};

export const LIGHT_CONTRAST_TOKENS = `
    --border-subtle-surface-default: var(--neutral-600, #8c95a6);
    --bg-subtle-track-default: var(--neutral-400, #c9cfd9);
    --border-subtle-brand-default: var(--brand-600, #005ed1);
`;

export const DARK_CONTRAST_TOKENS = `
    --border-subtle-surface-default: var(--neutral-500, #b2b9c7);
    --bg-subtle-track-default: var(--neutral-700, #5b6271);
    --border-subtle-brand-default: var(--brand-300, #61a8ff);
`;
