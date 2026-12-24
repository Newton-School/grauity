import { css, keyframes, styled } from 'styled-components';

import {
    COMPONENT_COLORS,
    focusRing,
    media,
    radius,
    settle,
    spacing,
    SURFACES,
} from '../../foundations';
import { ROW_PADDING, TOGGLE_SIZE, TREE_VIEW_SIZES } from './constants';
import { TreeViewSize } from './types';

const rowIn = keyframes`
    from {
        opacity: 0;
        transform: translateY(calc(-1 * var(--motion-distance-4px, 4px)));
    }
`;

export const StyledTreeView = styled.div`
    display: flex;
    flex-direction: column;
    min-width: 0;
    color: var(--text-emphasis-primary-default, #16191d);
    font-family: var(--font-family, 'Mona Sans');
`;

export const StyledTreeActions = styled.span`
    display: flex;
    align-items: center;
    gap: var(--spacing-2px, 2px);
    transition: opacity var(--motion-control-hover, 100ms ease);

    ${media.hover} {
        visibility: hidden;
        opacity: 0;
    }
`;

export const StyledTreeBadge = styled.span<{ $isPlain: boolean }>`
    display: flex;
    align-items: center;
    color: var(--text-emphasis-secondary-default, #5b6271);
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-550, 550);
    line-height: 20px;
    transition: opacity var(--motion-control-hover, 100ms ease);

    ${({ $isPlain }) =>
        $isPlain &&
        css`
            padding: 0 var(--spacing-6px, 6px);
            border-radius: ${radius(4)};
            background: ${SURFACES.track};
        `}
`;

export const StyledTreeEnd = styled.span`
    display: flex;
    flex: none;
    align-items: center;
    gap: var(--spacing-4px, 4px);
    margin-left: auto;

    ${media.hover} {
        display: grid;

        & > * {
            grid-area: 1 / 1;
            justify-self: end;
        }
    }
`;

export const StyledTreeSurface = styled.div<{
    $level: number;
    $size: TreeViewSize;
    $isTinted?: boolean;
    $isDisabled?: boolean;
}>`
    display: flex;
    flex: 1;
    align-items: center;
    gap: var(--spacing-4px, 4px);
    box-sizing: border-box;
    min-width: 0;
    border-radius: var(--corner-radius-8px, 8px);
    background: var(--tree-view-row-background, none);

    ${({ $level, $size }) => {
        const { height, indent, fontSize } = TREE_VIEW_SIZES[$size];

        return css`
            min-height: ${spacing(height)};
            padding: 0 var(--spacing-8px, 8px) 0
                ${ROW_PADDING + ($level - 1) * indent}px;
            font-size: ${fontSize};
        `;
    }}

    ${({ $isTinted }) =>
        $isTinted &&
        css`
            background: ${COMPONENT_COLORS.brand.subtle};
            background: ${COMPONENT_COLORS.brand.wash};
        `}

    ${({ $isDisabled }) =>
        $isDisabled &&
        css`
            color: var(--text-emphasis-primary-disabled, #8c95a6);
        `}
`;

export const StyledTreeRow = styled.div<{
    $level: number;
    $size: TreeViewSize;
    $showGuides: boolean;
    $isAnimated: boolean;
}>`
    position: relative;
    display: flex;
    padding: 1px 0;
    outline: none;
    cursor: default;
    user-select: none;
    -webkit-tap-highlight-color: transparent;

    &[tabindex] {
        cursor: pointer;
    }

    &[tabindex][aria-disabled='true'] {
        cursor: not-allowed;
    }

    &:focus-visible {
        z-index: 1;
    }

    &:focus-visible > ${StyledTreeSurface} {
        ${focusRing}
        outline-offset: -2px;
    }

    ${media.hover} {
        &[tabindex]:hover:not([aria-disabled='true']) {
            --tree-view-row-background: ${SURFACES.track};
        }

        &:hover ${StyledTreeActions}, &:focus-within ${StyledTreeActions} {
            visibility: visible;
            opacity: 1;
        }

        &:hover ${StyledTreeBadge}:not(:last-child),
        &:focus-within ${StyledTreeBadge}:not(:last-child) {
            opacity: 0;
        }
    }

    ${({ $showGuides, $level, $size }) => {
        const { indent } = TREE_VIEW_SIZES[$size];

        return (
            $showGuides &&
            $level > 1 &&
            css`
                &::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    bottom: 0;
                    left: ${ROW_PADDING + TOGGLE_SIZE / 2}px;
                    width: ${($level - 2) * indent + 1}px;
                    background: repeating-linear-gradient(
                        90deg,
                        ${SURFACES.line} 0 1px,
                        transparent 1px ${indent}px
                    );
                    pointer-events: none;
                }
            `
        );
    }}

    ${({ $isAnimated }) =>
        $isAnimated &&
        css`
            animation: ${rowIn} var(--motion-disclosure-enter, 200ms ease-out);

            ${media.reducedMotion} {
                animation: none;
            }
        `}
`;

export const StyledTreeToggle = styled.span<{ $isExpanded?: boolean }>`
    display: flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: ${TOGGLE_SIZE}px;
    height: ${TOGGLE_SIZE}px;
    border-radius: ${radius(4)};
    color: var(--text-emphasis-secondary-default, #5b6271);
    transition: color var(--motion-control-hover, 100ms ease);

    ${media.hover} {
        &:not(:empty):hover {
            color: var(--text-emphasis-primary-default, #16191d);
        }
    }

    [tabindex][aria-disabled='true'] & {
        color: inherit;
    }

    & > * {
        transform: rotate(${({ $isExpanded }) => ($isExpanded ? 90 : 0)}deg);
        transition: transform var(--motion-disclosure-enter, 200ms ease);
    }

    ${media.reducedMotion} {
        & > * {
            transition: none;
        }
    }
`;

export const StyledTreeCheckbox = styled.span<{ $isSelected: boolean }>`
    display: flex;
    flex: none;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    width: 18px;
    height: 18px;
    margin-right: var(--spacing-6px, 6px);
    border: 1.5px solid var(--border-moderate-primary-default, #c9cfd9);
    border-radius: ${radius(4)};
    background: ${SURFACES.raised};
    color: var(--text-emphasis-white-default, #ffffff);

    ${({ $isSelected }) =>
        $isSelected &&
        css`
            border-color: transparent;
            background: var(--bg-emphasis-brand-default, #0673f9);

            & > * {
                animation: ${settle} var(--motion-mark-enter, 300ms ease-out);

                ${media.reducedMotion} {
                    animation: none;
                }
            }
        `}
`;

export const StyledTreeContent = styled.span`
    display: flex;
    flex: 1;
    align-items: center;
    gap: var(--spacing-8px, 8px);
    min-width: 0;
`;

export const StyledTreeIcon = styled.span`
    display: flex;
    flex: none;
    color: var(--text-emphasis-secondary-default, #5b6271);

    &:empty {
        display: none;
    }

    [aria-selected='true'] & {
        color: ${COMPONENT_COLORS.brand.text};
    }

    [aria-disabled='true'] & {
        color: inherit;
    }
`;

export const StyledTreeLabel = styled.span`
    min-width: 0;
    font-weight: var(--font-weight-550, 550);
    line-height: 20px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`;

export const StyledTreeStatus = styled.span`
    color: var(--text-emphasis-secondary-default, #5b6271);
    font-weight: var(--font-weight-450, 450);
    line-height: 20px;
`;

export const StyledTreeRetry = styled.button`
    margin: 0;
    padding: 0 var(--spacing-8px, 8px);
    border: 0;
    border-radius: ${radius(4)};
    background: ${SURFACES.track};
    color: var(--text-emphasis-primary-default, #16191d);
    font: inherit;
    font-weight: var(--font-weight-550, 550);
    line-height: 24px;
    cursor: pointer;
    outline: none;

    &:focus-visible {
        ${focusRing}
    }
`;
