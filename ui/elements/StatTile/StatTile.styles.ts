import { styled } from 'styled-components';

import { STAT_TILE_COLOR_MAPPING } from './constants';
import { StyledStatTileChangeProps, StyledStatTileIconProps } from './types';

export const StyledStatTileLayout = styled.div`
    display: flex;
    align-items: flex-start;
    gap: var(--spacing-12px, 12px);
`;

export const StyledStatTileIcon = styled.span<StyledStatTileIconProps>`
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    border-radius: var(--corner-radius-8px, 8px);

    background: ${({ $color }) => STAT_TILE_COLOR_MAPPING[$color].background};
    color: ${({ $color }) => STAT_TILE_COLOR_MAPPING[$color].text};
`;

export const StyledStatTileText = styled.div`
    display: flex;
    flex-direction: column;
    gap: var(--spacing-2px, 2px);
    min-width: 0;
    overflow-wrap: anywhere;
`;

export const StyledStatTileValue = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--spacing-2px, 2px) var(--spacing-8px, 8px);
    min-height: var(--line-height-24px, 24px);
`;

export const StyledStatTileChange = styled.span<StyledStatTileChangeProps>`
    display: inline-flex;
    align-items: center;
    gap: var(--spacing-2px, 2px);
    color: ${({ $color }) => STAT_TILE_COLOR_MAPPING[$color].text};
`;
