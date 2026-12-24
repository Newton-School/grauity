import { styled } from 'styled-components';

import { media } from '../../foundations';

export const StyledPlayIcon = styled.svg`
    display: block;
    flex: none;
    overflow: visible;
    fill: none;
    stroke: currentColor;
    stroke-linecap: round;
    stroke-linejoin: round;

    line {
        transition-property: transform, stroke-dasharray, stroke-dashoffset;
        transition-duration: 300ms;
        transition-timing-function: var(
            --motion-spring-gentle,
            cubic-bezier(0.4, 0, 0, 1)
        );
    }

    ${media.reducedMotion} {
        line {
            transition: none;
        }
    }

    ${media.forcedColors} {
        stroke: CanvasText;
    }
`;
