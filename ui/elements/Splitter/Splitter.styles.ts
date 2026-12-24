import { css, styled } from 'styled-components';

import {
    COMPONENT_COLORS,
    container,
    ELEVATIONS,
    focusRing,
    media,
    radius,
    raisedSurface,
    scaleIn,
    SURFACES,
} from '../../foundations';
import { SplitterOrientation, SplitterVariant } from './types';

const PANEL_ONLY_PROPS = new Set([
    'defaultSize',
    'minSize',
    'maxSize',
    'isCollapsible',
    'collapsedSize',
    'onCollapsedChange',
]);

const SPRING =
    'var(--motion-duration-300ms, 300ms) var(--motion-spring-standard, cubic-bezier(0.4, 0, 0, 1))';

const FRAME_CORNERS = {
    horizontal: { first: '11px 0 0 11px', last: '0 11px 11px 0' },
    vertical: { first: '11px 11px 0 0', last: '0 0 11px 11px' },
};

export const StyledSplitter = styled.div<{
    $orientation: SplitterOrientation;
    $variant: SplitterVariant;
}>`
    display: flex;
    flex-direction: ${({ $orientation }) =>
        $orientation === 'horizontal' ? 'row' : 'column'};
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    min-width: 0;
    min-height: 0;
    color: var(--text-emphasis-primary-default, #16191d);
    font-family: var(--font-family, 'Mona Sans');

    ${({ $variant, $orientation }) =>
        $variant === 'framed' &&
        css`
            ${raisedSurface}
            border-radius: var(--corner-radius-12px, 12px);

            & > :first-child {
                border-radius: ${FRAME_CORNERS[$orientation].first};
            }

            & > :last-child {
                border-radius: ${FRAME_CORNERS[$orientation].last};
            }
        `}
`;

export const StyledSplitterPanel = styled.div.withConfig({
    shouldForwardProp: (prop) => !PANEL_ONLY_PROPS.has(prop),
})<{ $showSurface: boolean }>`
    ${container.scope}
    position: relative;
    flex: 1 1 0;
    box-sizing: border-box;
    min-width: 0;
    min-height: 0;
    overflow: auto;

    &:focus-visible {
        ${focusRing}
        outline-offset: -3px;
    }

    ${({ $showSurface }) =>
        $showSurface &&
        css`
            ${raisedSurface}
            border-radius: var(--corner-radius-12px, 12px);
        `}
`;

export const StyledSplitterGrip = styled.span<{
    $orientation: SplitterOrientation;
    $hasIcon: boolean;
    $isDragging: boolean;
}>`
    position: absolute;
    top: 50%;
    left: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    pointer-events: none;
    transform: translate(-50%, -50%);
    transition: scale ${SPRING},
        background-color var(--motion-control-press, 150ms ease-out),
        color var(--motion-control-press, 150ms ease-out),
        opacity var(--motion-control-press, 150ms ease-out);

    ${media.reducedMotion} {
        transition: none;
    }

    ${({ $orientation, $hasIcon }) => {
        const thickness = $hasIcon ? 16 : 4;
        const length = $hasIcon ? 28 : 32;
        return $orientation === 'horizontal'
            ? `width: ${thickness}px; height: ${length}px;`
            : `width: ${length}px; height: ${thickness}px;`;
    }}

    ${({ $hasIcon }) =>
        $hasIcon
            ? css`
                  border-radius: ${radius(4)};
                  background: ${SURFACES.control};
                  box-shadow: inset 0 0 0 1px ${SURFACES.line},
                      ${ELEVATIONS.control};
                  color: var(--text-emphasis-secondary-default, #5b6271);
              `
            : css`
                  border-radius: var(--corner-radius-2px, 2px);
                  background: var(--text-emphasis-secondary-default, #5b6271);
                  opacity: 0.45;
              `}

    ${({ $isDragging }) =>
        $isDragging &&
        css`
            background: ${COMPONENT_COLORS.brand.solid};
            color: var(--text-emphasis-white-default, #ffffff);
            opacity: 1;
            scale: 1.2;
        `}
`;

export const StyledSplitterSteps = styled.span<{
    $orientation: SplitterOrientation;
}>`
    position: absolute;
    top: 50%;
    left: 50%;
    z-index: 1;
    display: flex;
    flex-direction: ${({ $orientation }) =>
        $orientation === 'horizontal' ? 'row' : 'column'};
    gap: var(--spacing-2px, 2px);
    padding: var(--spacing-3px, 3px);
    border-radius: var(--corner-radius-8px, 8px);
    background: ${SURFACES.overlay};
    backdrop-filter: var(--backdrop-filter, none);
    box-shadow: 0 0 0 1px ${SURFACES.line}, ${ELEVATIONS.lift};
    translate: -50% -50%;
    animation: ${scaleIn} var(--motion-popover-enter, 150ms ease)
        var(--motion-duration-200ms, 200ms) backwards;
`;

export const StyledSplitterStep = styled.button`
    display: flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    padding: 0;
    border: 0;
    border-radius: ${radius(5)};
    background: transparent;
    color: var(--text-emphasis-secondary-default, #5b6271);
    cursor: pointer;
    transition: background-color var(--motion-control-hover, 100ms ease),
        color var(--motion-control-hover, 100ms ease);
    -webkit-tap-highlight-color: transparent;

    &:hover {
        background: ${SURFACES.track};
        color: var(--text-emphasis-primary-default, #16191d);
    }

    &:active:not(:disabled) {
        transform: scale(var(--motion-press-scale, 0.97));
    }

    &:disabled {
        background: transparent;
        color: var(--text-emphasis-primary-disabled, #8c95a6);
        cursor: not-allowed;
        opacity: 0.5;
    }
`;

const LINE_INSETS = {
    horizontal: '0 calc((100% - 2px) / 2)',
    vertical: 'calc((100% - 2px) / 2) 0',
};

const getHitAreaInset = ({
    $orientation,
    $hitArea,
}: {
    $orientation: SplitterOrientation;
    $hitArea: number;
}) => {
    const reach = `calc((100% - ${$hitArea}px) / 2)`;
    return $orientation === 'horizontal' ? `0 ${reach}` : `${reach} 0`;
};

export const StyledSplitterSeparator = styled.div<{
    $orientation: SplitterOrientation;
    $hasLine: boolean;
    $hitArea: number;
    $isDragging: boolean;
    $isDisabled: boolean;
}>`
    position: absolute;
    inset: 0;
    border-radius: var(--corner-radius-2px, 2px);
    background: ${({ $hasLine }) => ($hasLine ? SURFACES.line : 'transparent')};
    outline: none;

    &::before {
        content: '';
        position: absolute;
        inset: ${getHitAreaInset};
    }

    &::after {
        content: '';
        position: absolute;
        inset: ${({ $orientation }) => LINE_INSETS[$orientation]};
        border-radius: 1px;
        background: ${COMPONENT_COLORS.brand.solid};
        opacity: ${({ $isDragging }) => ($isDragging ? 1 : 0)};
        pointer-events: none;
        transition: opacity var(--motion-control-press, 150ms ease-out);
    }

    &:focus-visible {
        ${focusRing}
    }

    ${({ $isDragging, $isDisabled }) =>
        !$isDragging &&
        !$isDisabled &&
        css`
            ${media.hover} {
                &:hover::after {
                    opacity: 0.45;
                    transition-delay: 80ms;
                }
            }
        `}
`;

export const StyledSplitterSlot = styled.span`
    position: absolute;
    top: 50%;
    left: 50%;
    display: flex;
    transform: translate(-50%, -50%);
`;

export const StyledSplitterHandle = styled.div<{
    $gap: string;
    $cursor: string;
}>`
    position: relative;
    z-index: 1;
    flex: 0 0 ${({ $gap }) => $gap};
    cursor: ${({ $cursor }) => $cursor};
    touch-action: none;
    -webkit-tap-highlight-color: transparent;

    ${media.hover} {
        &:hover > ${StyledSplitterGrip} {
            scale: 1.2;
        }
    }
`;
