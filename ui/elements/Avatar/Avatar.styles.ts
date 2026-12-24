import { css, styled } from 'styled-components';

import {
    COMPONENT_COLORS,
    ComponentColor,
    ELEVATIONS,
    media,
    SURFACES,
} from '../../foundations';
import { AVATAR_SIZE_MAPPING } from './constants';
import { StyledAvatarProps, StyledAvatarStatusProps } from './types';

const AVATAR_STATUS_STYLES_MAPPING = {
    online: css`
        border-color: var(--bg-emphasis-success-default, #009965);
        background: var(--bg-emphasis-success-default, #009965);
    `,
    away: css`
        border-color: var(--bg-emphasis-yellow-default, #f59700);
        background: linear-gradient(
            90deg,
            var(--bg-emphasis-yellow-default, #f59700) 50%,
            var(--bg-subtle-primary-default, #ffffff) 50%
        );
    `,
    busy: css`
        border-color: var(--bg-emphasis-error-default, #d22d3a);
        background: linear-gradient(
            var(--bg-emphasis-error-default, #d22d3a) 35%,
            var(--bg-subtle-primary-default, #ffffff) 35% 65%,
            var(--bg-emphasis-error-default, #d22d3a) 65%
        );
    `,
    offline: css`
        border-color: var(--text-emphasis-secondary-default, #5b6271);
        background: var(--bg-subtle-primary-default, #ffffff);
    `,
};

export const StyledAvatar = styled.span<StyledAvatarProps>`
    position: relative;
    display: inline-flex;
    flex-shrink: 0;
    vertical-align: middle;
    border-radius: ${({ $shape }) => ($shape === 'square' ? '24%' : '50%')};

    ${({ $size }) => css`
        width: ${AVATAR_SIZE_MAPPING[$size].diameter};
        height: ${AVATAR_SIZE_MAPPING[$size].diameter};
        font-size: ${AVATAR_SIZE_MAPPING[$size].fontSize};
    `}
`;

export const StyledAvatarContent = styled.span<{ $color?: ComponentColor }>`
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
    overflow: hidden;
    border-radius: inherit;
    background: linear-gradient(
            160deg,
            color-mix(in srgb, ${SURFACES.control} 48%, transparent),
            transparent 56%
        ),
        ${({ $color = 'neutral' }) => COMPONENT_COLORS[$color].subtle};
    color: ${({ $color = 'neutral' }) => COMPONENT_COLORS[$color].text};
    font-family: var(--font-family, 'Mona Sans');
    font-weight: var(--font-weight-550, 550);
    line-height: 1;
    user-select: none;

    &::after {
        content: '';
        position: absolute;
        inset: 0;
        border-radius: inherit;
        box-shadow: inset 0 0 0 1px ${SURFACES.line};
    }
`;

export const StyledAvatarImage = styled.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
`;

export const StyledAvatarStatus = styled.span<StyledAvatarStatusProps>`
    position: absolute;
    right: 0;
    bottom: 0;
    box-sizing: border-box;
    width: 26%;
    min-width: 8px;
    max-width: 16px;
    height: 26%;
    min-height: 8px;
    max-height: 16px;
    border: 2px solid;
    border-radius: 50%;
    box-shadow: 0 0 0 2px var(--bg-subtle-primary-default, #ffffff);

    ${({ $status }) => AVATAR_STATUS_STYLES_MAPPING[$status]}
`;

export const StyledAvatarGroup = styled.div<StyledAvatarProps>`
    display: inline-flex;
    align-items: center;
    isolation: isolate;

    & > * {
        background: var(--bg-subtle-primary-default, #ffffff);
        box-shadow: 0 0 0 2px var(--bg-subtle-primary-default, #ffffff);
        transition: transform var(--motion-release, 400ms ease-out);
    }

    & > * + * {
        margin-left: calc(
            ${({ $size }) => AVATAR_SIZE_MAPPING[$size].diameter} * -0.18
        );
    }

    ${media.hover} {
        & > *:hover {
            z-index: 2;
            transform: translateY(calc(-1 * var(--motion-distance-4px, 4px)))
                scale(1.14);
            box-shadow: 0 0 0 2px var(--bg-subtle-primary-default, #ffffff),
                ${ELEVATIONS.lift};
        }

        & > *:has(+ *:hover) {
            transform: translate(
                    calc(-0.75 * var(--motion-distance-4px, 4px)),
                    calc(-0.25 * var(--motion-distance-4px, 4px))
                )
                scale(1.04);
        }

        & > *:hover + * {
            transform: translate(
                    calc(0.75 * var(--motion-distance-4px, 4px)),
                    calc(-0.25 * var(--motion-distance-4px, 4px))
                )
                scale(1.04);
        }
    }

    ${media.reducedMotion} {
        & > *:nth-child(n) {
            transform: none;
        }
    }
`;
