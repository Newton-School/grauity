import { styled } from 'styled-components';

import {
    COMPONENT_COLORS,
    ComponentColor,
    focusRing,
    forcedFill,
    media,
    SURFACES,
} from '../../foundations';

export const StyledStepNumber = styled.span`
    font-family: var(--font-family, 'Mona Sans');
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-650, 650);
    line-height: 1;
`;

export const StyledStepButton = styled.button`
    padding: 0;
    border: none;
    background: none;
    color: inherit;
    font: inherit;
    letter-spacing: inherit;
    text-align: inherit;
    cursor: pointer;
    outline: none;
    transition: color var(--motion-control-hover, 100ms ease);

    &::after {
        content: '';
        position: absolute;
        inset: 0 var(--spacing-8px, 8px) 0 0;
        z-index: 2;
        border-radius: var(--corner-radius-8px, 8px);
    }

    ${media.hover} {
        &:hover {
            color: ${COMPONENT_COLORS.brand.text};
        }
    }

    &:focus-visible::after {
        ${focusRing}
    }
`;

export const StyledStepperCompact = styled.div`
    display: flex;
    align-items: center;
    gap: var(--spacing-12px, 12px);
    font-family: var(--font-family, 'Mona Sans');
`;

export const StyledStepperCompactText = styled.div`
    flex: 1;
    min-width: 0;
    overflow-wrap: anywhere;
`;

export const StyledStepperCount = styled.div`
    flex: none;
    align-self: flex-start;
    color: var(--text-emphasis-secondary-default, #5b6271);
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-500, 500);
    font-variant-numeric: tabular-nums;
    line-height: 26px;
`;

export const StyledStepperTrack = styled.div`
    display: flex;
    gap: var(--spacing-4px, 4px);
    margin-top: var(--spacing-12px, 12px);
`;

export const StyledStepperSegment = styled.span`
    position: relative;
    flex: 1;
    min-width: 0;
    height: 6px;
    margin: 0;
    padding: 0;
    border: none;
    border-radius: var(--corner-radius-full, 9999px);
    background: ${SURFACES.track};
    outline: none;

    &:is(button) {
        cursor: pointer;

        &::after {
            content: '';
            position: absolute;
            inset: -10px 0;
        }
    }

    &:focus-visible {
        ${focusRing}
    }
`;

export const StyledStepperBar = styled.span<{
    $isReached: boolean;
    $color: ComponentColor;
}>`
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: ${({ $color }) => COMPONENT_COLORS[$color].solid};
    clip-path: inset(
        0 ${({ $isReached }) => ($isReached ? 0 : 100)}% 0 0 round 9999px
    );
    transition: clip-path var(--motion-progress, 400ms ease),
        background-color var(--motion-progress, 400ms ease);

    ${media.reducedMotion} {
        transition: none;
    }

    ${forcedFill()}
`;
