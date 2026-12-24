import { css, keyframes, styled } from 'styled-components';

import { media, spin } from '../../foundations';
import { StyledIconProps } from './types';

const move = (transform: string) => keyframes`
    40% { transform: ${transform}; }
`;

const MOVEMENTS = {
    pop: move('scale(1.14)'),
    'nudge-right': move('translateX(16%)'),
    'nudge-left': move('translateX(-16%)'),
    'nudge-up': move('translateY(-16%)'),
    'nudge-down': move('translateY(16%)'),
    turn: keyframes`
        to { transform: rotate(90deg); }
    `,
    swing: keyframes`
        20% { transform: rotate(14deg); }
        45% { transform: rotate(-11deg); }
        70% { transform: rotate(6deg); }
        88% { transform: rotate(-3deg); }
    `,
    shake: keyframes`
        20%, 60% { transform: translateX(-8%); }
        40%, 80% { transform: translateX(8%); }
    `,
    beat: keyframes`
        25% { transform: scale(1.18); }
        45% { transform: scale(0.96); }
        65% { transform: scale(1.1); }
    `,
};

const ICON_TRIGGER =
    ':is(a, button, label, [role="button"], [role="menuitem"], [role="option"], [data-icon-trigger]):hover &';

export const StyledIconFill = styled.i`
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0.2;
    pointer-events: none;
`;

export const StyledIcon = styled.i<StyledIconProps>`
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0;
    line-height: 1em;
    backface-visibility: hidden;
    speak: none;
    text-decoration: inherit;
    opacity: 1;
    text-align: center;

    ${({ $size }) => css`
        font-size: ${$size}px;
    `}

    ${({ $color }) => css`
        color: ${$color};

        &.bordered,
        &.circular {
            box-shadow: 0 0 0 0.1em ${$color} inset;
            height: 1em;
            width: 1em;

            &.inverted {
                color: var(--text-emphasis-white-default, #ffffff);
                background-color: ${$color};
            }
        }

        &.disabled {
            color: ${$color};

            &.bordered,
            &.circular {
                box-shadow: 0 0 0 0.1em ${$color} inset;
                height: 1em;
                width: 1em;

                &.inverted {
                    color: var(--text-emphasis-white-disabled, #f6f7f9);
                    background-color: ${$color};
                }
            }
        }
    `}


    ${({ $isDuotone }) => $isDuotone && 'position: relative;'}

    ${({ $animation }) =>
        $animation &&
        css`
            ${media.hover} {
                ${ICON_TRIGGER} {
                    animation: ${MOVEMENTS[$animation]}
                        var(--motion-duration-600ms, 600ms)
                        var(--motion-ease-enter, ease-out);
                }
            }

            ${media.reducedMotion} {
                ${ICON_TRIGGER} {
                    animation: none;
                }
            }
        `}

    &.loading {
        animation: ${spin} 2s linear infinite;

        ${media.reducedMotion} {
            animation-duration: 6s;
        }
    }

    &.fitted {
        width: auto;
        margin: 0 !important;
    }

    &.horizontally-flipped {
        transform: scaleX(-1);
    }

    &.vertically-flipped {
        transform: scaleY(-1);
    }

    &.clockwise-rotated {
        transform: rotate(90deg);
    }

    &.counterclockwise-rotated {
        transform: rotate(-90deg);
    }

    &.link {
        cursor: pointer;
        opacity: 0.8;
        transition: opacity var(--motion-control-hover, 100ms ease);

        &:hover {
            opacity: 1;
        }
    }

    &.circular {
        border-radius: 50%;
    }
`;
