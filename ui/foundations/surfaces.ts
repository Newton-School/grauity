import { css } from 'styled-components';

import { media } from './breakpoints';
import { COMPONENT_COLORS, ComponentColor } from './componentColors';
import { cascadeIn } from './keyframes';
import { toMotionTime } from './motion';

export const SURFACES = {
    raised: 'var(--bg-subtle-raised-default, #ffffff)',
    overlay: 'var(--bg-subtle-overlay-default, #ffffff)',
    sunken: 'var(--bg-subtle-sunken-default, #f6f7f9)',
    control: 'var(--bg-subtle-control-default, #ffffff)',
    line: 'var(--border-subtle-surface-default, #e1e5ea)',
    track: 'var(--bg-subtle-track-default, #edeff3)',
};

export const ELEVATIONS = {
    control:
        'var(--elevation-control, 0px 1px 3px rgba(0, 36, 82, 0.1), 0px 0px 0px 0.5px rgba(0, 36, 82, 0.08))',
    card: 'var(--elevation-card, 0px 1px 1px rgba(0, 36, 82, 0.03), 0px 10px 20px -12px rgba(0, 36, 82, 0.08))',
    lift: 'var(--elevation-lift, 0px 8px 16px -6px rgba(0, 36, 82, 0.08), 0px 24px 40px -20px rgba(0, 36, 82, 0.2))',
    popover:
        'var(--elevation-popover, 0px 8px 16px -4px rgba(0, 36, 82, 0.1), 0px 24px 48px -12px rgba(0, 36, 82, 0.18))',
    dialog: 'var(--elevation-dialog, 0px 24px 48px -12px rgba(0, 36, 82, 0.24), 0px 56px 96px -32px rgba(0, 36, 82, 0.32))',
};

export const spacing = (pixels: number) =>
    `var(--spacing-${pixels}px, ${pixels}px)`;

export const radius = (pixels: number) =>
    `calc(${pixels}px * var(--corner-radius-scale, 1))`;

export const surfaceBackdrop = css`
    backdrop-filter: var(--backdrop-filter, none);
`;

export const whenLook = (styles: ReturnType<typeof css>) => css`
    [data-look]:not([data-look='solid']) & {
        ${styles}
    }
`;

export const raisedSurface = css`
    ${surfaceBackdrop}
    corner-shape: var(--corner-shape, round);
    border: 1px solid ${SURFACES.line};
    background: ${SURFACES.raised};
    box-shadow: ${ELEVATIONS.card};
`;

const opaqueSurface = css`
    background: ${SURFACES.raised};
    backdrop-filter: none;
`;

export const glassSurface = css`
    corner-shape: var(--corner-shape, round);
    border: 1px solid ${SURFACES.line};
    background: color-mix(in srgb, ${SURFACES.raised} 68%, transparent);
    box-shadow: ${ELEVATIONS.lift},
        inset 0px 1px 0px color-mix(in srgb, #ffffff 40%, transparent);
    backdrop-filter: blur(20px) saturate(1.6);

    ${media.reducedTransparency} {
        ${opaqueSurface}
    }

    ${media.moreContrast} {
        ${opaqueSurface}
    }

    @supports not (backdrop-filter: blur(1px)) {
        ${opaqueSurface}
    }
`;

export const SOLID_SHEEN =
    'linear-gradient(180deg, rgba(255, 255, 255, 0.13), rgba(255, 255, 255, 0) 32%, rgba(0, 0, 0, 0.07))';

export const solidShadow = (color: string) =>
    `inset 0px 0px 0px var(--solid-ring, 0px) ${color}, inset 0px 1px 0px rgba(255, 255, 255, 0.24), inset 0px 0px 0px 0.5px rgba(0, 0, 0, 0.1), 0px 1px 2px color-mix(in srgb, ${color} 40%, transparent), 0px 6px 12px -6px color-mix(in srgb, ${color} 56%, transparent), 0px 0px var(--solid-glow, 0px) color-mix(in srgb, ${color} var(--solid-glow-strength, 0%), transparent)`;

export const solidFill = (color: string) =>
    `color-mix(in srgb, ${color} var(--alpha-solid, 100%), transparent)`;

export const SOLID_TEXT_GLOW =
    '0px 0px var(--solid-text-glow, 0px) currentColor';

export const solidSurface = (color: string) => css`
    background: ${SOLID_SHEEN}, ${color};
    background: ${SOLID_SHEEN}, ${solidFill(color)};
    color: var(--text-emphasis-white-default, #ffffff);
    box-shadow: ${solidShadow(color)};
`;

export const tintedSurface = (color: ComponentColor) => css`
    background: linear-gradient(
            180deg,
            color-mix(in srgb, ${SURFACES.control} 32%, transparent),
            transparent 64%
        ),
        ${COMPONENT_COLORS[color].subtle};
    color: ${COMPONENT_COLORS[color].text};
    box-shadow: inset 0px 0px 0px 1px
            color-mix(in srgb, ${COMPONENT_COLORS[color].text} 14%, transparent),
        inset 0px 1px 0px rgba(255, 255, 255, 0.16);
`;

export const comfortableTarget = css`
    position: relative;

    &::after {
        content: '';
        position: absolute;
        inset: calc(-1 * var(--spacing-4px, 4px));
    }
`;

export const pressable = css`
    transition: transform var(--motion-release, 400ms ease-out),
        box-shadow var(--motion-control-press, 150ms ease-out),
        background-color var(--motion-control-hover, 100ms ease),
        color var(--motion-control-hover, 100ms ease);

    &:active {
        transform: scale(var(--motion-press-scale, 0.97));
        transition-duration: var(--motion-duration-100ms, 100ms);
        transition-timing-function: var(--motion-ease-enter, ease-out);
    }
`;

export const liftOnHover = css`
    transition: transform var(--motion-lift, 250ms ease-out),
        box-shadow var(--motion-lift, 250ms ease-out),
        background-color var(--motion-control-hover, 100ms ease);

    ${media.hover} {
        &:hover {
            transform: translateY(calc(-0.5 * var(--motion-distance-4px, 4px)));
            box-shadow: ${ELEVATIONS.lift};
        }
    }

    &:active {
        transform: scale(calc((1 + var(--motion-press-scale, 0.97)) / 2));
        transition-duration: var(--motion-duration-100ms, 100ms);
    }
`;

const CASCADE_STEPS = Array.from({ length: 12 }, (_, index) => index + 1);

export const cascade = (selector: string, step = 24) => css`
    ${selector} {
        animation: ${cascadeIn} var(--motion-listitem-enter, 400ms ease-out)
            both;
        animation-delay: ${toMotionTime(CASCADE_STEPS.length * step)};
    }

    ${CASCADE_STEPS.map(
        (position) =>
            css`
                ${selector}:nth-child(${position}) {
                    animation-delay: ${toMotionTime(position * step)};
                }
            `
    )}

    ${media.reducedMotion} {
        ${selector} {
            animation: none;
        }
    }
`;

export const pointerLight = css`
    --light-color: rgba(6, 115, 249, 0.1);
    --light-x: 50%;
    --light-y: 0%;

    &::after {
        content: '';
        position: absolute;
        inset: 0;
        border-radius: inherit;
        background: radial-gradient(
            280px circle at var(--light-x) var(--light-y),
            var(--light-color),
            transparent 72%
        );
        opacity: 0;
        pointer-events: none;
        transition: opacity var(--motion-control-press, 150ms ease-out);
    }

    ${media.hover} {
        &:hover::after {
            opacity: 1;
        }
    }

    ${media.forcedColors} {
        &::after {
            display: none;
        }
    }
`;

export const forcedFill = (fill = 'Highlight') => css`
    ${media.forcedColors} {
        forced-color-adjust: none;
        background: ${fill};
    }
`;

export const focusRing = css`
    outline: 3px solid var(--border-subtle-brand-default, #61a8ff);
`;
