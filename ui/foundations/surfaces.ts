import { css } from 'styled-components';

import { media } from './media';

export const SURFACES = {
    raised: 'var(--bg-subtle-raised-default, #ffffff)',
    line: 'var(--border-subtle-primary-default, #e1e5ea)',
    track: 'var(--bg-subtle-tertiary-default, #edeff3)',
};

export const ELEVATIONS = {
    card: 'var(--elevation-card, 0px 1px 1px rgba(0, 36, 82, 0.03), 0px 10px 20px -12px rgba(0, 36, 82, 0.08))',
    lift: 'var(--elevation-lift, 0px 8px 16px -6px rgba(0, 36, 82, 0.08), 0px 24px 40px -20px rgba(0, 36, 82, 0.2))',
    popover:
        'var(--elevation-popover, 0px 8px 16px -4px rgba(0, 36, 82, 0.1), 0px 24px 48px -12px rgba(0, 36, 82, 0.18))',
};

export const raisedSurface = css`
    border: 1px solid ${SURFACES.line};
    background: ${SURFACES.raised};
    box-shadow: ${ELEVATIONS.card};
`;

const SOLID_SHEEN =
    'linear-gradient(180deg, rgba(255, 255, 255, 0.13), rgba(255, 255, 255, 0) 32%, rgba(0, 0, 0, 0.07))';

export const solidSurface = (color: string) => css`
    background: ${SOLID_SHEEN}, ${color};
    color: var(--text-emphasis-white-default, #ffffff);
    box-shadow: inset 0px 1px 0px rgba(255, 255, 255, 0.24),
        inset 0px 0px 0px 0.5px rgba(0, 0, 0, 0.1),
        0px 1px 2px color-mix(in srgb, ${color} 40%, transparent),
        0px 6px 12px -6px color-mix(in srgb, ${color} 56%, transparent);
`;

export const pressable = css`
    transition: transform 400ms var(--motion-spring-bouncy, ease-out),
        box-shadow 150ms var(--motion-ease-enter, ease-out),
        background-color 100ms ease, color 100ms ease;

    &:active {
        transform: scale(0.97);
        transition-duration: 100ms;
        transition-timing-function: var(--motion-ease-enter, ease-out);
    }

    ${media.reducedMotion} {
        &:active {
            transform: none;
        }
    }
`;

export const focusRing = css`
    outline: 2px solid var(--border-emphasis-brand-default, #0673f9);
`;
