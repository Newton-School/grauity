import { css, keyframes, styled } from 'styled-components';

import {
    COMPONENT_COLORS,
    ComponentColor,
    focusRing,
    IconAlign,
    iconLayout,
    IconPosition,
    media,
    radius,
    raisedSurface,
    SURFACES,
} from '../../foundations';

const SECONDARY = 'var(--text-emphasis-secondary-default, #5b6271)';
const STACK_STEP = 8;

interface StyledIconPlacementProps {
    $iconPosition: IconPosition;
    $iconAlign: IconAlign;
}

export const StyledRevealList = styled.div`
    display: flex;
    flex-direction: column;
    gap: var(--spacing-12px, 12px);
    color: var(--text-emphasis-primary-default, #16191d);
    font-family: var(--font-family, 'Mona Sans', sans-serif);
    font-size: var(--font-size-14px, 14px);
    font-weight: var(--font-weight-500, 500);
    line-height: var(--line-height-22px, 22px);
`;

export const StyledRevealHeader = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: var(--spacing-4px, 4px) var(--spacing-12px, 12px);
`;

export const StyledRevealTitle = styled.div`
    font-size: var(--font-size-16px, 16px);
    font-weight: var(--font-weight-550, 550);
    line-height: 24px;
`;

export const StyledRevealCount = styled.div`
    margin-left: auto;
    color: ${SECONDARY};
`;

export const StyledRevealItems = styled.ol`
    display: flex;
    flex-direction: column;
    gap: var(--spacing-8px, 8px);
    margin: 0;
    padding: 0;
    list-style: none;
`;

export const StyledRevealItem = styled.li<StyledIconPlacementProps>`
    ${raisedSurface}
    ${({ $iconPosition, $iconAlign }) => iconLayout($iconPosition, $iconAlign)}
    gap: var(--spacing-12px, 12px);
    margin: 0;
    padding: var(--spacing-16px, 16px);
    border-radius: ${radius(12)};
    outline: none;

    &:focus-visible {
        ${focusRing}
    }
`;

export const StyledRevealBody = styled.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    overflow-wrap: anywhere;

    pre {
        overflow-x: auto;
    }
`;

export const StyledRevealItemHeader = styled.div<StyledIconPlacementProps>`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: ${({ $iconPosition, $iconAlign }) =>
        $iconPosition === 'top' ? $iconAlign : 'flex-start'};
    gap: 0 var(--spacing-12px, 12px);
    min-height: ${({ $iconPosition, $iconAlign }) =>
        $iconPosition !== 'top' && $iconAlign === 'start' ? 32 : 0}px;
`;

export const StyledRevealItemTitle = styled.span`
    font-weight: var(--font-weight-550, 550);
`;

export const StyledRevealMeta = styled.span`
    margin-left: auto;
    color: ${SECONDARY};
    font-size: var(--font-size-12px, 12px);
`;

const sharpen = keyframes`
    from {
        filter: blur(var(--motion-distance-8px, 8px));
        opacity: 0;
        transform: translateY(calc(-1 * var(--motion-distance-4px, 4px)));
    }
    60% { opacity: 1; }
`;

const sweep = keyframes`
    from { transform: translateX(-110%) skewX(-16deg); }
    to { transform: translateX(210%) skewX(-16deg); }
`;

export const StyledRevealContent = styled.div<{ $isNew: boolean }>`
    position: relative;
    color: ${SECONDARY};

    ${({ $isNew }) =>
        $isNew &&
        css`
            animation: ${sharpen} var(--motion-listitem-enter, 400ms ease-out);
            overflow: hidden;

            &::after {
                content: '';
                position: absolute;
                inset: 0 auto 0 0;
                width: 50%;
                background: linear-gradient(
                    90deg,
                    transparent,
                    color-mix(in srgb, ${SURFACES.raised} 80%, transparent),
                    transparent
                );
                transform: translateX(210%);
                animation: ${sweep} var(--motion-highlight, 600ms ease-out);
                pointer-events: none;
            }
        `}

    ${media.reducedMotion} {
        animation: none;

        &::after {
            display: none;
        }
    }
`;

export const StyledRevealStack = styled.div<{ $depth: number }>`
    position: relative;
    margin-bottom: ${({ $depth }) => $depth * STACK_STEP}px;
    isolation: isolate;
`;

export const StyledRevealStackCard = styled.span<{ $level: number }>`
    position: absolute;
    right: ${({ $level }) => $level * 14}px;
    bottom: ${({ $level }) => $level * -STACK_STEP}px;
    left: ${({ $level }) => $level * 14}px;
    z-index: ${({ $level }) => -$level};
    box-sizing: border-box;
    height: 40px;
    border: 1px solid ${SURFACES.line};
    border-radius: ${radius(12)};
    background: ${SURFACES.sunken};
    box-shadow: 0 1px 2px rgba(22, 25, 29, 0.05);
    opacity: ${({ $level }) => 1.2 - $level * 0.3};
`;

export const StyledRevealNext = styled.div<{
    $color: ComponentColor;
    $isConfirming: boolean;
}>`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--spacing-12px, 12px);
    box-sizing: border-box;
    min-height: 64px;
    padding: 13px 17px;
    border-radius: ${radius(12)};
    background: ${({ $color, $isConfirming }) =>
        $isConfirming ? COMPONENT_COLORS[$color].subtle : SURFACES.raised};
    background: ${({ $color, $isConfirming }) =>
        $isConfirming ? COMPONENT_COLORS[$color].wash : SURFACES.raised};
    box-shadow: inset 0 0 0 1px ${SURFACES.line},
        0 1px 2px rgba(22, 25, 29, 0.05);
    outline: none;
    transition: background-color var(--motion-control-press, 150ms ease-out);

    &:focus-visible {
        ${focusRing}
    }
`;

export const StyledRevealNextMain = styled.div<StyledIconPlacementProps>`
    ${({ $iconPosition, $iconAlign }) => iconLayout($iconPosition, $iconAlign)}
    flex: 1 1 220px;
    gap: var(--spacing-12px, 12px);
    min-width: 0;
`;

export const StyledRevealNextText = styled.div`
    flex: 1;
    min-width: 0;
    overflow-wrap: anywhere;
`;

export const StyledRevealPreview = styled.div`
    color: ${SECONDARY};
    font-size: var(--font-size-12px, 12px);
    line-height: 18px;
`;

export const StyledRevealActions = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--spacing-8px, 8px);
    margin-left: auto;
`;
