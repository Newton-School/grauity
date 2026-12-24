export const isMotionReduced = (element?: Element | null) => {
    if (typeof window === 'undefined') {
        return true;
    }
    const isReducedBySystem =
        window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ??
        false;
    return (
        isReducedBySystem ||
        (!!element &&
            getComputedStyle(element)
                .getPropertyValue('--motion-distance-4px')
                .trim() === '0px')
    );
};
