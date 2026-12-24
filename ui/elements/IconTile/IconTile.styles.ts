import { css, styled } from 'styled-components';

import {
    COMPONENT_COLORS,
    ELEVATIONS,
    radius,
    solidSurface,
    SURFACES,
    tintedSurface,
} from '../../foundations';
import { ICON_TILE_SIZE_MAPPING } from './constants';
import { StyledIconTileProps } from './types';

const VARIANT_STYLES = {
    subtle: css<StyledIconTileProps>`
        ${({ $color }) => tintedSurface($color)}
    `,
    solid: css<StyledIconTileProps>`
        ${({ $color }) => solidSurface(COMPONENT_COLORS[$color].solid)}
    `,
    raised: css<StyledIconTileProps>`
        background: ${SURFACES.overlay};
        color: ${({ $color }) => COMPONENT_COLORS[$color].text};
        box-shadow: inset 0 0 0 1px ${SURFACES.line}, ${ELEVATIONS.lift};
    `,
};

export const StyledIconTile = styled.span<StyledIconTileProps>`
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    transition: background-color var(--motion-control-press, 150ms ease-out),
        color var(--motion-control-press, 150ms ease-out);

    ${({ $size, $shape }) => css`
        width: ${ICON_TILE_SIZE_MAPPING[$size].box};
        height: ${ICON_TILE_SIZE_MAPPING[$size].box};
        border-radius: ${$shape === 'circle'
        ? '50%'
        : radius(ICON_TILE_SIZE_MAPPING[$size].radius)};
    `}

    ${({ $variant }) => VARIANT_STYLES[$variant]}
`;
