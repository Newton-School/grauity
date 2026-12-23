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
`;

export const LIGHT_ELEVATION = {
    raised: '0px 1px 4px 0px rgba(51, 51, 51, 0.12)',
    popover: '0px 0px 24px 0px rgba(0, 0, 0, 0.12)',
    floating: '0px 8px 48px 0px rgba(0, 0, 0, 0.16)',
    dialog: '0px 8px 24px rgba(0, 0, 0, 0.25)',
};

export const DARK_ELEVATION: typeof LIGHT_ELEVATION = {
    raised: '0px 1px 4px 0px rgba(0, 0, 0, 0.4)',
    popover: '0px 0px 24px 0px rgba(0, 0, 0, 0.48)',
    floating: '0px 8px 48px 0px rgba(0, 0, 0, 0.56)',
    dialog: '0px 8px 24px rgba(0, 0, 0, 0.64)',
};
