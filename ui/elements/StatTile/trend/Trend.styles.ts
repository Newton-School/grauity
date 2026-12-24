import { css, keyframes, styled } from 'styled-components';

import {
    COMPONENT_COLORS,
    ComponentColor,
    forcedFill,
    media,
    popIn,
    radius,
    SURFACES,
} from '../../../foundations';
import { DOT_ROWS } from '../constants';

const SECONDARY = 'var(--text-emphasis-secondary-default, #5b6271)';

const reveal = keyframes`
    from { clip-path: inset(-8px 100% -8px 0); }
    to { clip-path: inset(-8px -8px -8px 0); }
`;

export const StyledSparkline = styled.div<{
    $height: number;
    $isBackdrop: boolean;
}>`
    position: relative;
    container-type: size;
    height: ${({ $height }) => $height}px;
    margin-right: ${({ $isBackdrop }) => ($isBackdrop ? 0 : 4)}px;
    touch-action: pan-y pinch-zoom;
`;

export const StyledSparklineCanvas = styled.div`
    height: 100%;
    animation: ${reveal} var(--motion-chart-enter, 600ms ease) both;

    svg {
        display: block;
        width: 100%;
        height: 100%;
        overflow: visible;
    }

    ${media.reducedMotion} {
        animation: none;
    }
`;

export const StyledSparklineDotPosition = styled.span`
    position: absolute;
    top: 0;
    left: 0;
    pointer-events: none;
    transition: transform var(--motion-control-press, 150ms ease-out);

    ${media.reducedMotion} {
        transition: none;
    }
`;

export const StyledSparklineDot = styled.span<{
    $color: string;
    $isHovered: boolean;
}>`
    position: absolute;
    width: 8px;
    height: 8px;
    margin: -4px 0 0 -4px;
    border-radius: 50%;
    background: ${({ $color }) => $color};
    box-shadow: 0 0 0 3px ${SURFACES.raised};
    animation: ${popIn} var(--motion-mark-enter, 300ms ease-out)
        var(--motion-duration-400ms, 400ms) both;

    &::after {
        content: '';
        position: absolute;
        inset: -6px;
        border-radius: 50%;
        background: ${({ $color }) => $color};
        opacity: ${({ $isHovered }) => ($isHovered ? 0.2 : 0)};
        transform: scale(${({ $isHovered }) => ($isHovered ? 1 : 0.4)});
        transition: opacity var(--motion-control-press, 150ms ease-out),
            transform var(--motion-release, 400ms ease-out);
    }

    ${media.reducedMotion} {
        animation: none;
        transition: none;
    }
`;

export const StyledSparklineLabel = styled.span<{
    $edge: 'start' | 'end' | null;
}>`
    position: absolute;
    bottom: calc(100% + 6px);
    z-index: 1;
    display: flex;
    gap: var(--spacing-6px, 6px);
    padding: 0 var(--spacing-8px, 8px);
    border-radius: ${radius(4)};
    background: var(--bg-subtle-invert-primary-default, #0b0c0e);
    color: var(--text-emphasis-invert-primary-default, #ffffff);
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-550, 550);
    line-height: 24px;
    white-space: nowrap;
    pointer-events: none;
    transform: translateX(
        ${({ $edge }) =>
        ({ start: '-8px', end: 'calc(-100% + 8px)', none: '-50%' }[
            $edge ?? 'none'
        ])}
    );

    & > span {
        opacity: 0.64;
    }
`;

export const StyledPreviousLine = styled.path`
    fill: none;
    stroke: ${SECONDARY};
    stroke-width: 1.5;
    stroke-dasharray: 2 4;
    stroke-linecap: round;
    opacity: 0.72;
`;

const grow = keyframes`
    from { transform: scaleY(0); }
`;

export const StyledBars = styled.div<{ $count: number }>`
    display: flex;
    gap: ${({ $count }) => ($count > 20 ? 2 : 3)}px;
    height: 100%;
`;

export const StyledBarColumn = styled.span`
    position: relative;
    flex: 1;
    min-width: 0;
    max-width: 24px;
    margin: 0 auto;
`;

export const StyledBar = styled.span<{
    $color: ComponentColor;
    $isDown: boolean;
    $isDimmed: boolean;
}>`
    position: absolute;
    inset: auto 0 auto;
    min-height: 2px;
    border-radius: ${({ $isDown }) =>
        $isDown
            ? css`1px 1px ${radius(4)} ${radius(4)}`
            : css`
                  ${radius(4)} ${radius(4)} 1px 1px
              `};
    background: ${({ $color }) => COMPONENT_COLORS[$color].solid};
    opacity: ${({ $isDimmed }) => ($isDimmed ? 0.32 : 1)};
    transform-origin: ${({ $isDown }) => ($isDown ? 'top' : 'bottom')};
    transition: opacity var(--motion-control-press, 150ms ease-out),
        height var(--motion-progress, 400ms ease),
        bottom var(--motion-progress, 400ms ease);
    animation: ${grow} var(--motion-chart-enter, 600ms ease) backwards;

    ${media.reducedMotion} {
        animation: none;
        transition: none;
    }

    ${forcedFill()}
`;

export const StyledPreviousMark = styled.span`
    position: absolute;
    inset: auto -1px auto;
    height: 2px;
    margin-bottom: -1px;
    border-radius: 1px;
    background: ${SECONDARY};
    box-shadow: 0 0 0 1px ${SURFACES.raised};
`;

const climb = keyframes`
    from { clip-path: inset(100% 0 0 0); }
`;

const dotPattern = css<{ $dotsPerValue: number }>`
    background-size: ${({ $dotsPerValue }) => 100 / $dotsPerValue}%
        ${100 / DOT_ROWS}%;
`;

export const StyledDots = styled.span<{ $dotsPerValue: number }>`
    position: relative;
    flex: 1;
    min-width: 0;
    background-image: radial-gradient(
        circle closest-side,
        ${SURFACES.track} 72%,
        transparent 84%
    );
    ${dotPattern}
`;

export const StyledDotsFill = styled.span<{
    $dotsPerValue: number;
    $color: ComponentColor;
    $isDimmed: boolean;
}>`
    position: absolute;
    inset: 0;
    background-image: radial-gradient(
        circle closest-side,
        ${({ $color }) => COMPONENT_COLORS[$color].solid} 72%,
        transparent 84%
    );
    ${dotPattern}
    opacity: ${({ $isDimmed }) => ($isDimmed ? 0.32 : 1)};
    transition: opacity var(--motion-control-press, 150ms ease-out),
        clip-path var(--motion-duration-400ms, 400ms) steps(${DOT_ROWS});
    animation: ${climb} var(--motion-duration-400ms, 400ms) steps(${DOT_ROWS})
        backwards;

    ${media.reducedMotion} {
        animation: none;
        transition: none;
    }

    ${media.forcedColors} {
        forced-color-adjust: none;
    }
`;

export const StyledGoalLine = styled.span`
    position: absolute;
    inset: auto 0 auto;
    border-top: 1.5px dashed ${SECONDARY};
    pointer-events: none;
`;

export const StyledGoalLabel = styled.span<{ $isAtEnd: boolean }>`
    position: absolute;
    bottom: 2px;
    ${({ $isAtEnd }) => ($isAtEnd ? 'right' : 'left')}: 0;
    color: ${SECONDARY};
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-500, 500);
    line-height: 16px;
    white-space: nowrap;
`;
