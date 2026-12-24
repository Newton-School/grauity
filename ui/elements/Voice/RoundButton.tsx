import { css, styled } from 'styled-components';

import {
    COMPONENT_COLORS,
    ComponentColor,
    focusRing,
    pressable,
    solidSurface,
    SURFACES,
} from '../../foundations';

const StyledRoundButton = styled.button<{
    $size: number;
    $color: ComponentColor;
}>`
    position: relative;
    z-index: 1;
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    width: ${({ $size }) => $size}px;
    height: ${({ $size }) => $size}px;
    padding: 0;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    outline: none;
    -webkit-tap-highlight-color: transparent;
    ${pressable}
    ${({ $color }) => solidSurface(COMPONENT_COLORS[$color].solid)}

    &:focus-visible {
        ${focusRing}
        outline-offset: 2px;
    }

    &:disabled {
        background: ${SURFACES.track};
        color: var(--text-emphasis-primary-disabled, #8c95a6);
        box-shadow: none;
        cursor: not-allowed;
        transform: none;
    }

    ${({ $size }) =>
        $size < 40 &&
        css`
            &::after {
                content: '';
                position: absolute;
                inset: ${($size - 40) / 2}px;
            }
        `}
`;

export default StyledRoundButton;
