import { css, styled } from 'styled-components';

import { media, spin } from '../../foundations';
import { StyledSpinnerProps } from './types';

const SPINNER_SIZE_MAPPING = {
    small: { diameter: '16px', stroke: '2px' },
    medium: { diameter: '24px', stroke: '3px' },
    large: { diameter: '40px', stroke: '4px' },
};

export const StyledSpinner = styled.span<StyledSpinnerProps>`
    position: relative;
    display: inline-flex;
    flex-shrink: 0;
    vertical-align: middle;
    color: ${({ $color }) => $color};

    ${({ $size }) => css`
        --spinner-stroke: ${SPINNER_SIZE_MAPPING[$size].stroke};
        width: ${SPINNER_SIZE_MAPPING[$size].diameter};
        height: ${SPINNER_SIZE_MAPPING[$size].diameter};
    `}
`;

export const StyledSpinnerRing = styled.span`
    position: absolute;
    inset: 0;
    animation: ${spin} var(--motion-spin, 800ms linear) infinite;

    &::before,
    &::after {
        content: '';
        position: absolute;
        inset: 0;
        border: var(--spinner-stroke) solid currentColor;
        border-radius: 50%;
    }

    &::before {
        opacity: 0.2;
    }

    &::after {
        border-right-color: transparent;
        border-bottom-color: transparent;
        border-left-color: transparent;
    }

    ${media.reducedMotion} {
        animation-duration: var(--motion-duration-3200ms, 3200ms);
    }
`;
