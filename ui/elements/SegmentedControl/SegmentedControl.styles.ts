import { css, styled } from 'styled-components';

import { SEGMENTED_CONTROL_SIZES } from './constants';
import { SegmentedControlSize } from './types';

export const StyledSegmentedControl = styled.div<{
    $size: SegmentedControlSize;
    $count: number;
    $isFullWidth: boolean;
}>`
    position: relative;
    display: ${({ $isFullWidth }) => ($isFullWidth ? 'grid' : 'inline-grid')};
    grid-template-columns: repeat(${({ $count }) => $count}, minmax(0, 1fr));
    box-sizing: border-box;
    max-width: 100%;
    height: ${({ $size }) => SEGMENTED_CONTROL_SIZES[$size].height}px;
    padding: var(--spacing-4px, 4px);
    border-radius: var(--corner-radius-8px, 8px);
    background: var(--bg-subtle-tertiary-default, #edeff3);
    font-family: var(--font-family, 'Mona Sans');
`;

export const StyledSegmentIndicator = styled.span<{
    $count: number;
    $index: number;
    $isDisabled: boolean;
}>`
    position: absolute;
    top: var(--spacing-4px, 4px);
    bottom: var(--spacing-4px, 4px);
    left: var(--spacing-4px, 4px);
    width: calc(
        (100% - 2 * var(--spacing-4px, 4px)) / ${({ $count }) => $count}
    );
    border-radius: var(--corner-radius-4px, 4px);
    background: var(--bg-subtle-primary-default, #ffffff);
    opacity: ${({ $isDisabled }) => ($isDisabled ? 0.5 : 1)};
    transform: translateX(${({ $index }) => $index * 100}%);
    transition: transform var(--motion-duration-200ms, 200ms)
        var(--motion-ease-move, cubic-bezier(0.4, 0, 0, 1));
    pointer-events: none;

    @media (prefers-reduced-motion: reduce) {
        transition: none;
    }
`;

export const StyledSegmentContent = styled.span<{
    $size: SegmentedControlSize;
}>`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--spacing-4px, 4px);
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    padding: 0 ${({ $size }) => SEGMENTED_CONTROL_SIZES[$size].padding}px;
    font-size: ${({ $size }) => SEGMENTED_CONTROL_SIZES[$size].fontSize};
    font-weight: var(--font-weight-600, 600);
`;

export const StyledSegmentLabel = styled.span`
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`;

export const StyledSegmentInput = styled.input`
    appearance: none;
    position: absolute;
    inset: 0;
    z-index: 1;
    width: 100%;
    height: 100%;
    margin: 0;
    border: 0;
    border-radius: inherit;
    background: transparent;
    cursor: inherit;
    outline: none;

    &:focus-visible {
        outline: 3px solid var(--border-subtle-brand-default, #61a8ff);
    }
`;

export const StyledSegment = styled.label<{
    $isSelected: boolean;
    $isDisabled: boolean;
}>`
    position: relative;
    min-width: 0;
    margin: 0;
    border-radius: var(--corner-radius-4px, 4px);
    color: var(--text-emphasis-secondary-default, #5b6271);
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    transition: color var(--motion-control-hover, 100ms ease);

    ${({ $isSelected, $isDisabled }) => {
        if ($isDisabled) {
            return css`
                color: var(--text-emphasis-primary-disabled, #8c95a6);
                cursor: not-allowed;
            `;
        }
        if ($isSelected) {
            return css`
                color: var(--text-emphasis-brand-default, #0673f9);
            `;
        }
        return css`
            &:hover {
                color: var(--text-emphasis-primary-default, #16191d);
            }
        `;
    }}
`;
