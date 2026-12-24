export const isMotionReduced = () =>
    typeof window === 'undefined' ||
    (window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false);
