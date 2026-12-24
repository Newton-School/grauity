import { styled } from 'styled-components';

import {
    COMPONENT_COLORS,
    ComponentColor,
    focusRing,
    media,
    pressable,
    SURFACES,
} from '../../foundations';

const StyledQuietButton = styled.button<{
    $size?: number;
    $color?: ComponentColor;
}>`
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    width: ${({ $size = 40 }) => $size}px;
    height: ${({ $size = 40 }) => $size}px;
    padding: 0;
    border: none;
    border-radius: 50%;
    background: transparent;
    color: ${({ $color = 'neutral' }) => COMPONENT_COLORS[$color].text};
    cursor: pointer;
    outline: none;
    -webkit-tap-highlight-color: transparent;
    ${pressable}

    ${media.hover} {
        &:hover:not(:disabled) {
            background: ${SURFACES.track};
        }
    }

    &:focus-visible {
        ${focusRing}
    }

    &:disabled {
        color: var(--text-emphasis-primary-disabled, #8c95a6);
        cursor: not-allowed;
        transform: none;
    }
`;

export default StyledQuietButton;
