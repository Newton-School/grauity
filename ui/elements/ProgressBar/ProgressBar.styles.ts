import { css, styled } from 'styled-components';

import {
    COMPONENT_COLORS,
    ComponentColor,
    media,
    popIn,
    radius,
    SURFACES,
} from '../../foundations';
import { PROGRESS_BAR_COLOR_MAPPING } from './constants';
import { ProgressBarColor } from './types';

const SECONDARY = 'var(--text-emphasis-secondary-default, #5b6271)';

export const StyledProgressBar = styled.div`
    display: flex;
    flex-direction: column;
    gap: var(--spacing-8px, 8px);
    width: 100%;
    font-family: var(--font-family, 'Mona Sans');
`;

export const StyledProgressRadial = styled.div`
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    gap: var(--spacing-8px, 8px);
    font-family: var(--font-family, 'Mona Sans');
`;

export const StyledProgressBarHeader = styled.div`
    display: flex;
    align-items: baseline;
    gap: var(--spacing-8px, 8px);
`;

export const StyledProgressBarValue = styled.span`
    margin-left: auto;
`;

export const StyledProgressLane = styled.div<{
    $markerSize: number;
    $hasLabels: boolean;
}>`
    position: relative;
    display: flex;
    align-items: center;
    box-sizing: content-box;
    min-height: ${({ $markerSize }) => $markerSize}px;
    padding-bottom: ${({ $hasLabels }) => ($hasLabels ? 24 : 0)}px;

    & > [role='progressbar'] {
        flex: 1;
        min-width: 0;
    }
`;

const getShift = (position: number) => {
    if (position <= 4) {
        return '0%';
    }
    return position >= 96 ? '-100%' : '-50%';
};

export const StyledMilestone = styled.span<{
    $size: number;
    $isReached: boolean;
    $color: ProgressBarColor;
}>`
    position: absolute;
    top: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    width: ${({ $size }) => $size}px;
    height: ${({ $size }) => $size}px;
    border-radius: 50%;
    background: ${SURFACES.raised};
    box-shadow: inset 0 0 0 1.5px
            var(--border-moderate-primary-default, #c9cfd9),
        0 0 0 2px ${SURFACES.raised};
    color: ${SECONDARY};
    transform: translateX(-50%);
    transition: background-color var(--motion-duration-150ms, 150ms) linear,
        color var(--motion-duration-150ms, 150ms) linear,
        box-shadow var(--motion-duration-150ms, 150ms) linear;

    & > * {
        animation: ${popIn} var(--motion-mark-enter, 300ms ease-out);
    }

    ${({ $isReached, $color }) =>
        $isReached &&
        css`
            background: ${PROGRESS_BAR_COLOR_MAPPING[$color]};
            box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.24),
                0 0 0 2px ${SURFACES.raised};
            color: var(--text-emphasis-white-default, #ffffff);
        `}

    ${media.reducedMotion} {
        transition: none;

        & > * {
            animation: none;
        }
    }
`;

export const StyledMilestoneLabel = styled.span<{
    $position: number;
    $isReached: boolean;
}>`
    position: absolute;
    bottom: 0;
    left: ${({ $position }) => $position}%;
    color: ${({ $isReached }) =>
        $isReached
            ? 'var(--text-emphasis-primary-default, #16191d)'
            : SECONDARY};
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-500, 500);
    line-height: 16px;
    white-space: nowrap;
    transform: translateX(${({ $position }) => getShift($position)});
`;

export const StyledGoal = styled.span<{ $height: number }>`
    position: absolute;
    top: 50%;
    width: 2px;
    height: ${({ $height }) => $height}px;
    margin: ${({ $height }) => $height / -2}px 0 0 -1px;
    border-radius: 1px;
    background: var(--text-emphasis-primary-default, #16191d);
    box-shadow: 0 0 0 2px ${SURFACES.raised};
`;

export const StyledLegend = styled.ul`
    display: flex;
    flex-wrap: wrap;
    gap: var(--spacing-4px, 4px) var(--spacing-16px, 16px);
    margin: 0;
    padding: 0;
    list-style: none;
`;

export const StyledLegendItem = styled.li<{
    $color: ComponentColor;
    $isDimmed: boolean;
}>`
    display: flex;
    align-items: center;
    gap: var(--spacing-6px, 6px);
    margin: 0;
    color: ${SECONDARY};
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-500, 500);
    line-height: 18px;
    opacity: ${({ $isDimmed }) => ($isDimmed ? 0.44 : 1)};
    transition: opacity var(--motion-control-press, 150ms ease-out);

    &::before {
        content: '';
        width: 10px;
        height: 10px;
        border-radius: ${radius(3)};
        background: ${({ $color }) => COMPONENT_COLORS[$color].solid};
    }

    & > strong {
        color: var(--text-emphasis-primary-default, #16191d);
        font-weight: var(--font-weight-550, 550);
    }
`;
