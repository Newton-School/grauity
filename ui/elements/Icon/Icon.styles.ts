import { css, styled } from 'styled-components';

import { media, spin } from '../../foundations';
import { StyledIconProps } from './types';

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
