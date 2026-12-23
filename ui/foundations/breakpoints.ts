export const BREAKPOINTS = {
    mobile: 600,
    tablet: 768,
    laptop: 1024,
    desktop: 1200,
} as const;

export type Breakpoint = keyof typeof BREAKPOINTS;

export const media = {
    upTo: (breakpoint: Breakpoint) =>
        `@media only screen and (max-width: ${BREAKPOINTS[breakpoint]}px)`,
    above: (breakpoint: Breakpoint) =>
        `@media only screen and (min-width: ${BREAKPOINTS[breakpoint] + 1}px)`,
    reducedMotion: '@media (prefers-reduced-motion: reduce)',
    hover: '@media (hover: hover)',
};
