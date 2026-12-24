import { css, styled } from 'styled-components';

import { PROGRESS_BAR_COLOR_MAPPING } from '../constants';
import { ProgressBarColor } from '../types';

export const lineGlow = css`
    filter: drop-shadow(
        0 0 var(--solid-glow, 0px)
            color-mix(
                in srgb,
                var(--progress-color) var(--solid-glow-strength, 0%),
                transparent
            )
    );
`;

export const StyledRadial = styled.div<{
    $color: ProgressBarColor;
    $width: number;
    $height: number;
}>`
    --progress-color: ${({ $color }) => PROGRESS_BAR_COLOR_MAPPING[$color]};

    position: relative;
    flex: none;
    width: ${({ $width }) => $width}px;
    height: ${({ $height }) => $height}px;

    svg {
        display: block;
        overflow: visible;
        fill: none;
    }
`;

export const StyledRadialContent = styled.div<{ $fontSize: number }>`
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    color: var(--text-emphasis-primary-default, #16191d);
    font-size: ${({ $fontSize }) => $fontSize}px;
    font-weight: var(--font-weight-650, 650);
    line-height: 1.1;
    text-align: center;
`;

const getPoint = (center: number, radius: number, angle: number) => {
    const radians = ((angle - 90) * Math.PI) / 180;
    return {
        x: center + radius * Math.cos(radians),
        y: center + radius * Math.sin(radians),
    };
};

export const getArc = (
    center: number,
    radius: number,
    from: number,
    to: number
) => {
    const start = getPoint(center, radius, from);
    const end = getPoint(center, radius, to);
    return `M${start.x.toFixed(2)},${start.y.toFixed(
        2
    )} A${radius},${radius} 0 ${to - from > 180 ? 1 : 0} 1 ${end.x.toFixed(
        2
    )},${end.y.toFixed(2)}`;
};
