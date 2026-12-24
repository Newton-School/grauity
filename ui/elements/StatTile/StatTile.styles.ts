import { css, styled } from 'styled-components';

import { SURFACES } from '../../foundations';
import Card from '../Card';
import { STAT_TILE_SIZE_MAPPING } from './constants';
import { StatTileChartPosition, StatTileSize } from './types';

const joinedStyles = css`
    && {
        height: 100%;
        border-color: transparent;
        border-radius: 0;
        background: none;
        box-shadow: 1px 0 0 ${SURFACES.line}, 0 1px 0 ${SURFACES.line};
        backdrop-filter: none;
    }
`;

export const StyledStatTile = styled(Card)<{
    $isJoined: boolean;
    $isBackdrop: boolean;
    $hasReading: boolean;
}>`
    ${({ $isBackdrop }) => $isBackdrop && 'overflow: hidden;'}
    ${({ $hasReading }) =>
        $hasReading &&
        css`
            && > [data-card-action] {
                touch-action: pan-y pinch-zoom;
            }
        `}
    ${({ $isJoined }) => $isJoined && joinedStyles}
`;

export const StyledStatTileLayout = styled.div<{
    $chartPosition: StatTileChartPosition;
}>`
    display: flex;
    flex-direction: ${({ $chartPosition }) =>
        $chartPosition === 'side' ? 'row' : 'column'};
    ${({ $chartPosition }) =>
        $chartPosition === 'side' &&
        css`
            align-items: center;
            gap: var(--spacing-20px, 20px);
        `}
    height: 100%;
    font-family: var(--font-family, 'Mona Sans');
`;

export const StyledStatTileMain = styled.div<{ $isAbove: boolean }>`
    display: flex;
    flex-direction: column;
    min-width: 0;

    ${({ $isAbove }) =>
        $isAbove &&
        css`
            position: relative;
            z-index: 1;
            pointer-events: none;
        `}
`;

export const StyledStatTileHeader = styled.div<{
    $iconPosition: 'left' | 'right';
}>`
    display: flex;
    flex-direction: ${({ $iconPosition }) =>
        $iconPosition === 'left' ? 'row-reverse' : 'row'};
    align-items: center;
    justify-content: ${({ $iconPosition }) =>
        $iconPosition === 'left' ? 'flex-end' : 'space-between'};
    gap: var(--spacing-12px, 12px);
    min-height: 32px;
`;

export const StyledStatTileValue = styled.div<{ $size: StatTileSize }>`
    ${({ $size }) => {
        const { fontSize, lineHeight } = STAT_TILE_SIZE_MAPPING[$size];
        return css`
            min-height: ${lineHeight}px;
            font-size: ${fontSize}px;
            line-height: ${lineHeight}px;
        `;
    }}
    display: flex;
    align-items: center;
    margin-top: var(--spacing-8px, 8px);
    font-weight: var(--font-weight-650, 650);
    overflow-wrap: anywhere;
`;

export const StyledStatTileMeta = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--spacing-4px, 4px) var(--spacing-8px, 8px);
    min-height: 24px;
    margin-top: var(--spacing-8px, 8px);
`;

const CHART_STYLES: Record<StatTileChartPosition, ReturnType<typeof css>> = {
    bottom: css`
        margin-top: auto;
        padding-top: var(--spacing-16px, 16px);
    `,
    side: css`
        flex: 1;
        min-width: 72px;
        max-width: 50%;
        margin-left: auto;
    `,
    backdrop: css`
        margin: auto calc(-1 * var(--card-padding, 0px))
            calc(-1 * var(--card-padding, 0px));
        padding-top: var(--spacing-12px, 12px);
    `,
};

export const StyledStatTileChart = styled.div<{
    $position: StatTileChartPosition;
}>`
    ${({ $position }) => CHART_STYLES[$position]}
`;
