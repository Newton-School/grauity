import { styled } from 'styled-components';

import { media, toMotionTime } from '../../foundations';

export const StyledMorphIcon = styled.svg<{ $duration: number }>`
    display: block;
    flex: none;
    overflow: visible;
    fill: none;
    stroke: currentColor;
    stroke-linecap: round;
    stroke-linejoin: round;

    & > line {
        transition-property: transform, stroke-dasharray, stroke-dashoffset,
            stroke-width;
        transition-duration: ${({ $duration }) => toMotionTime($duration)};
        transition-timing-function: var(
            --motion-spring-gentle,
            cubic-bezier(0.4, 0, 0, 1)
        );
    }

    ${media.reducedMotion} {
        & > line {
            transition: none;
        }
    }

    ${media.forcedColors} {
        stroke: CanvasText;
    }
`;
