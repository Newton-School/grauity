import { css, keyframes, styled } from 'styled-components';

import {
    COMPONENT_COLORS,
    ComponentColor,
    media,
    SURFACES,
} from '../../foundations';
import { EMPTY_STATE_SIZE_MAPPING } from './constants';
import { StyledEmptyStateProps } from './types';

export const StyledEmptyState = styled.div<StyledEmptyStateProps>`
    text-wrap: pretty;
    display: flex;
    flex-direction: column;
    align-items: center;
    box-sizing: border-box;
    width: 100%;
    gap: ${({ $size }) => EMPTY_STATE_SIZE_MAPPING[$size].gap};
    padding: ${({ $size }) => EMPTY_STATE_SIZE_MAPPING[$size].padding};
    text-align: center;
    outline: none;
`;

export const StyledOrbit = styled.span<{ $color: ComponentColor }>`
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 240px;
    max-width: 100%;
    height: 132px;
    isolation: isolate;

    &::before {
        content: '';
        position: absolute;
        top: 50%;
        left: 50%;
        z-index: -1;
        width: 200px;
        height: 200px;
        margin: -100px 0 0 -100px;
        border-radius: 50%;
        background: radial-gradient(
            closest-side,
            ${({ $color }) => COMPONENT_COLORS[$color].subtle},
            transparent
        );
        opacity: 0.8;
        mask-image: linear-gradient(
            transparent 14%,
            #000 40% 60%,
            transparent 86%
        );
    }
`;

export const StyledOrbitRing = styled.span<{ $diameter: number }>`
    position: absolute;
    top: 50%;
    left: 50%;
    z-index: -1;
    box-sizing: border-box;
    border: 1px solid ${SURFACES.line};
    border-radius: 50%;

    ${({ $diameter }) => css`
        width: ${$diameter}px;
        height: ${$diameter}px;
        margin: ${$diameter / -2}px 0 0 ${$diameter / -2}px;
        mask-image: linear-gradient(
            transparent ${50 - 6600 / $diameter}%,
            #000 calc(50% - 32px) calc(50% + 32px),
            transparent ${50 + 6600 / $diameter}%
        );
    `}
`;

const arrive = keyframes`
    from {
        opacity: 0;
        transform: rotate(var(--orbit-start));
    }
`;

export const StyledOrbitPath = styled.span<{ $turn: number }>`
    --orbit-start: ${({ $turn }) => ($turn > 0 ? -72 : 56)}deg;

    position: absolute;
    top: 50%;
    left: 50%;
    width: 0;
    height: 0;
    transform: rotate(calc(var(--tilt-x, 0) * ${({ $turn }) => $turn}deg));
    transition: transform 600ms var(--motion-ease-enter, ease-out);
    animation: ${arrive} 800ms var(--motion-spring-gentle, ease-out);

    ${media.reducedMotion} {
        animation: none;
        transition: none;
    }
`;

export const StyledOrbitCore = styled.span`
    display: flex;
    transform: translate(
        calc(var(--tilt-x, 0) * 4px),
        calc(var(--tilt-y, 0) * 4px)
    );
    transition: transform 400ms var(--motion-ease-enter, ease-out);

    ${media.reducedMotion} {
        transform: none;
    }
`;

export const StyledOrbitBody = styled.span<{
    $color: ComponentColor;
    $size: number;
    $x: number;
    $y: number;
}>`
    position: absolute;
    border-radius: 50%;

    ${({ $color, $size, $x, $y }) => css`
        width: ${$size}px;
        height: ${$size}px;
        margin: ${$y - $size / 2}px 0 0 ${$x - $size / 2}px;
        background: radial-gradient(
                circle at 32% 28%,
                rgba(255, 255, 255, 0.5),
                transparent 62%
            ),
            ${COMPONENT_COLORS[$color].solid};
    `}
`;

export const StyledEmptyStateActions = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: var(--spacing-8px, 8px);
`;

export const StyledEmptyStateText = styled.div`
    display: flex;
    flex-direction: column;
    gap: var(--spacing-6px, 6px);
    max-width: 400px;
    overflow-wrap: anywhere;
    text-wrap: balance;
`;
