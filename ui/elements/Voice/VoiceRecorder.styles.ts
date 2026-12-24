import { css, keyframes, styled } from 'styled-components';

import {
    COMPONENT_COLORS,
    ComponentColor,
    ELEVATIONS,
    fadeIn,
    media,
    popIn,
    pulse,
    radius,
    raisedSurface,
    SURFACES,
} from '../../foundations';

const unfold = keyframes`
    from { clip-path: inset(0 0 0 calc(100% - 56px) round 28px); }
    to { clip-path: inset(-24px round 28px); }
`;

export const StyledVoiceRecorder = styled.div<{
    $isCompact: boolean;
    $isOpen: boolean;
    $isUnfolding: boolean;
}>`
    position: relative;
    display: ${({ $isOpen }) => ($isOpen ? 'flex' : 'inline-flex')};
    align-items: center;
    --voice-level: 0;
    gap: var(--spacing-8px, 8px);
    box-sizing: border-box;
    max-width: 100%;
    min-height: 56px;
    color: var(--text-emphasis-primary-default, #16191d);
    font-family: var(--font-family, 'Mona Sans');
    font-size: var(--font-size-14px, 14px);
    font-weight: var(--font-weight-550, 550);
    line-height: 20px;

    ${({ $isOpen }) =>
        $isOpen &&
        css`
            ${raisedSurface}
            width: 100%;
            padding: 5px;
            border-radius: ${radius(28)};
        `}

    ${({ $isUnfolding }) =>
        $isUnfolding &&
        css`
            animation: ${unfold} var(--motion-drawer-enter, 300ms ease-out);
        `}

    ${media.reducedMotion} {
        animation: none;
    }
`;

export const StyledRecorderContent = styled.div<{ $isHinted: boolean }>`
    display: flex;
    flex: 1;
    align-items: center;
    gap: var(--spacing-12px, 12px);
    min-width: 0;
    padding-left: ${({ $isHinted }) =>
        $isHinted ? 'var(--spacing-16px, 16px)' : '0px'};
    animation: ${fadeIn} var(--motion-popover-enter, 150ms ease-out);

    ${media.reducedMotion} {
        animation: none;
    }
`;

export const StyledRecorderWave = styled.div<{ $isQuiet: boolean }>`
    position: relative;
    display: flex;
    flex: 1;
    align-items: center;
    min-width: 0;
    opacity: ${({ $isQuiet }) => ($isQuiet ? 0.4 : 1)};
    transition: opacity var(--motion-lift, 250ms ease-out);
`;

export const StyledRecorderHint = styled.div<{ $color?: ComponentColor }>`
    flex: 0 1 auto;
    min-width: 0;
    color: ${({ $color }) =>
        $color
            ? COMPONENT_COLORS[$color].text
            : 'var(--text-emphasis-secondary-default, #5b6271)'};
`;

export const StyledSlideHint = styled.div<{ $willCancel: boolean }>`
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--spacing-4px, 4px);
    background: linear-gradient(
        90deg,
        transparent,
        ${SURFACES.raised} 24% 76%,
        transparent
    );
    color: ${({ $willCancel }) =>
        $willCancel
            ? COMPONENT_COLORS.error.text
            : 'var(--text-emphasis-secondary-default, #5b6271)'};
    white-space: nowrap;
`;

export const StyledRecorderTime = styled.div`
    display: flex;
    flex: none;
    align-items: center;
    gap: var(--spacing-8px, 8px);
    min-width: 32px;
`;

export const StyledRecorderDot = styled.span<{ $isActive: boolean }>`
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${({ $isActive }) =>
        $isActive
            ? COMPONENT_COLORS.error.solid
            : 'var(--neutral-500, #b2b9c7)'};

    ${({ $isActive }) =>
        $isActive &&
        css`
            animation: ${pulse} var(--motion-pulse, 1600ms ease-in-out) infinite;
        `}

    ${media.reducedMotion} {
        animation: none;
    }
`;

export const StyledRecorderMain = styled.div<{
    $isHeld: boolean;
    $isHoldable: boolean;
}>`
    position: relative;
    display: flex;
    flex: none;
    transition: transform var(--motion-release, 400ms ease-out);
    ${({ $isHoldable }) =>
        $isHoldable &&
        css`
            touch-action: none;
            user-select: none;
            -webkit-user-select: none;
            -webkit-touch-callout: none;
        `}
    ${({ $isHeld }) =>
        $isHeld &&
        css`
            transition: none;
        `}
`;

export const StyledRecorderHalo = styled.span`
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: ${COMPONENT_COLORS.error.solid};
    opacity: 0.18;
    transform: scale(calc(1 + var(--voice-level) * 0.7));
    pointer-events: none;
`;

export const StyledRecorderLimit = styled.svg`
    position: absolute;
    inset: -4px;
    width: calc(100% + 8px);
    height: calc(100% + 8px);
    color: ${COMPONENT_COLORS.error.solid};
    transform: rotate(-90deg);
    pointer-events: none;

    circle {
        fill: none;
        stroke: currentColor;
        stroke-width: 2;
        stroke-linecap: round;
        transition: stroke-dashoffset 1s linear;
    }
`;

export const StyledRecorderLock = styled.span<{ $isClose: boolean }>`
    position: absolute;
    bottom: calc(100% + 12px);
    left: 50%;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--spacing-4px, 4px);
    width: 36px;
    margin-left: -18px;
    padding: var(--spacing-8px, 8px) 0;
    border-radius: var(--corner-radius-full, 9999px);
    background: ${SURFACES.overlay};
    backdrop-filter: var(--backdrop-filter, none);
    color: ${({ $isClose }) =>
        $isClose
            ? COMPONENT_COLORS.brand.text
            : 'var(--text-emphasis-secondary-default, #5b6271)'};
    box-shadow: ${ELEVATIONS.popover}, 0 0 0 1px ${SURFACES.line};
    animation: ${popIn} var(--motion-mark-enter, 300ms ease-out)
        var(--motion-duration-200ms, 200ms) both;

    ${media.reducedMotion} {
        animation: none;
    }
`;
