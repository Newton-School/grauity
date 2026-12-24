import { css, styled } from 'styled-components';

import {
    ELEVATIONS,
    focusRing,
    forcedFill,
    media,
    radius,
    spacing,
    SURFACES,
} from '../../foundations';
import { SEGMENTED_CONTROL_SIZES } from './constants';
import { SegmentedControlSize } from './types';

export const StyledSegmentedControl = styled.div<{
    $size: SegmentedControlSize;
    $count: number;
    $fullWidth: boolean;
}>`
    position: relative;
    display: ${({ $fullWidth }) => ($fullWidth ? 'grid' : 'inline-grid')};
    grid-template-columns: repeat(${({ $count }) => $count}, minmax(0, 1fr));
    box-sizing: border-box;
    max-width: 100%;
    height: ${({ $size }) => spacing(SEGMENTED_CONTROL_SIZES[$size].height)};
    padding: 3px;
    border-radius: var(--corner-radius-8px, 8px);
    background: ${SURFACES.track};
    font-family: var(--font-family, 'Mona Sans');
`;

export const StyledSegmentIndicator = styled.span<{
    $count: number;
    $index: number;
    $isDisabled: boolean;
}>`
    position: absolute;
    top: 3px;
    bottom: 3px;
    left: 3px;
    width: calc((100% - 6px) / ${({ $count }) => $count});
    border-radius: ${radius(5)};
    background: ${SURFACES.control};
    box-shadow: ${ELEVATIONS.control};
    opacity: ${({ $isDisabled }) => ($isDisabled ? 0.5 : 1)};
    transform: translateX(${({ $index }) => $index * 100}%);
    pointer-events: none;

    ${forcedFill()}
`;

export const StyledSegmentContent = styled.span<{
    $size: SegmentedControlSize;
}>`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--spacing-6px, 6px);
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    padding: 0 ${({ $size }) => SEGMENTED_CONTROL_SIZES[$size].padding}px;
    font-size: ${({ $size }) => SEGMENTED_CONTROL_SIZES[$size].fontSize};
    font-weight: var(--font-weight-550, 550);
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
        ${focusRing}
    }
`;

export const StyledSegment = styled.label<{
    $isSelected: boolean;
    $isDisabled: boolean;
}>`
    position: relative;
    min-width: 0;
    margin: 0;
    border-radius: ${radius(5)};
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

                ${media.forcedColors} {
                    forced-color-adjust: none;
                    color: HighlightText;
                }
            `;
        }
        return css`
            &:hover {
                color: var(--text-emphasis-primary-default, #16191d);
            }
        `;
    }}
`;
