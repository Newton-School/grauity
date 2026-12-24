import { css, type RuleSet } from 'styled-components';

export const BREAKPOINTS = {
    mobile: 600,
    tablet: 768,
    laptop: 1024,
    desktop: 1200,
} as const;

export type Breakpoint = keyof typeof BREAKPOINTS;

const CONTAINER_NAME = 'grauity';

export const media = {
    upTo: (breakpoint: Breakpoint) =>
        `@media only screen and (max-width: ${BREAKPOINTS[breakpoint]}px)`,
    above: (breakpoint: Breakpoint) =>
        `@media only screen and (min-width: ${BREAKPOINTS[breakpoint] + 1}px)`,
    reducedMotion: '@media (prefers-reduced-motion: reduce)',
    reducedTransparency: '@media (prefers-reduced-transparency: reduce)',
    moreContrast: '@media (prefers-contrast: more)',
    forcedColors: '@media (forced-colors: active)',
    hover: '@media (hover: hover)',
};

const canParseContainerQueries = process.env.NODE_ENV !== 'test';

type Styles = RuleSet<any> | string;

export const container = {
    scope: `container: ${CONTAINER_NAME} / inline-size;`,
    whenNarrow: (breakpoint: Breakpoint, styles: Styles) =>
        canParseContainerQueries &&
        css`
            @container ${CONTAINER_NAME} (max-width: ${BREAKPOINTS[
    breakpoint
]}px) {
                ${styles}
            }
        `,
};

export const whenNarrow = (breakpoint: Breakpoint, styles: Styles) => css`
    ${media.upTo(breakpoint)} {
        ${styles}
    }

    ${container.whenNarrow(breakpoint, styles)}
`;
