import { css, styled } from 'styled-components';

import { COMPONENT_COLORS, ELEVATIONS, SURFACES } from '../../foundations';
import { StyledKbdProps } from './types';

const KBD_SIZE_MAPPING = {
    small: { cap: 20, fontSize: 11, padding: 5, radius: 4, gap: 3 },
    medium: { cap: 24, fontSize: 12, padding: 7, radius: 4, gap: 3 },
};

export const StyledKbdKey = styled.kbd`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    margin: 0;
    font: inherit;
    white-space: nowrap;
`;

export const StyledKbdSeparator = styled.span`
    padding: 0 2px;
    font-weight: var(--font-weight-450, 450);
`;

const raisedKey = css`
    border: 1px solid ${SURFACES.line};
    border-bottom: 2px solid var(--border-moderate-primary-default, #c9cfd9);
    background: ${SURFACES.control};
    box-shadow: ${ELEVATIONS.control};
    color: var(--text-emphasis-primary-default, #16191d);
    transition: transform var(--motion-release, 400ms ease-out),
        background-color var(--motion-control-press, 150ms ease-out),
        color var(--motion-control-press, 150ms ease-out);

    & > svg {
        margin: 0 -3px;
    }

    &[data-pressed] {
        border-bottom-width: 1px;
        background: ${COMPONENT_COLORS.brand.subtle};
        box-shadow: none;
        color: ${COMPONENT_COLORS.brand.text};
        transform: translateY(1px);
        transition-duration: 0ms;
    }
`;

export const StyledKbd = styled.kbd<StyledKbdProps>`
    position: relative;
    display: inline-flex;
    flex: none;
    align-items: center;
    margin: 0;
    padding: 0;
    border: 0;
    background: none;
    color: var(--text-emphasis-secondary-default, #5b6271);
    font-family: var(--font-family, 'Mona Sans'), system-ui, sans-serif;
    font-weight: var(--font-weight-550, 550);
    line-height: 1;
    vertical-align: middle;
    user-select: none;

    ${({ $size, $variant }) => {
        const { cap, fontSize, padding, radius, gap } = KBD_SIZE_MAPPING[$size];

        return css`
            gap: ${gap}px;
            font-size: ${fontSize}px;

            ${StyledKbdKey} {
                min-width: ${$variant === 'raised' ? cap : 0}px;
                height: ${cap}px;
                padding: 0 ${$variant === 'raised' ? padding - 1 : 0}px;
                border-radius: calc(
                    ${radius}px * var(--corner-radius-scale, 1)
                );

                ${$variant === 'raised' && raisedKey}
            }
        `;
    }}
`;
