import React from 'react';
import { styled } from 'styled-components';

import { draw, media } from '../../foundations';

const MARK_PATHS = {
    check: 'M5.5 12.6 10 17 18.5 7.6',
    minus: 'M6 12h12',
    close: 'M7 7l10 10M17 7 7 17',
};

interface DrawnMarkProps {
    name: keyof typeof MARK_PATHS;
    size?: number;
    strokeWidth?: number;
    delay?: number;
}

const StyledDrawnMark = styled.svg<{ $delay: number }>`
    display: block;
    flex: none;
    overflow: visible;
    fill: none;
    stroke: currentColor;
    stroke-linecap: round;
    stroke-linejoin: round;

    & > path {
        stroke-dasharray: 1;
        animation: ${draw} var(--motion-duration-250ms, 250ms)
            ${({ $delay }) => $delay}ms var(--motion-ease-move, ease-out) both;
    }

    ${media.reducedMotion} {
        & > path {
            animation: none;
        }
    }
`;

const DrawnMark = ({
    name,
    size = 16,
    strokeWidth = 2.5,
    delay = 0,
}: DrawnMarkProps) => (
    <StyledDrawnMark
        viewBox="0 0 24 24"
        width={size}
        height={size}
        strokeWidth={strokeWidth}
        aria-hidden="true"
        data-mark={name}
        $delay={delay}
    >
        <path d={MARK_PATHS[name]} pathLength={1} />
    </StyledDrawnMark>
);

export default DrawnMark;
