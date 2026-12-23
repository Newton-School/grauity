import { css, styled } from 'styled-components';

import { Breakpoint, media } from '../../foundations';
import { GridColumns, StyledFlexProps, StyledGridProps } from './types';

const POSITION_MAPPING = {
    start: 'flex-start',
    center: 'center',
    end: 'flex-end',
    stretch: 'stretch',
    baseline: 'baseline',
    between: 'space-between',
};

const COLUMN_STEPS: { breakpoint: Breakpoint; query: string }[] = [
    { breakpoint: 'tablet', query: media.above('mobile') },
    { breakpoint: 'laptop', query: media.above('tablet') },
    { breakpoint: 'desktop', query: media.above('laptop') },
];

const getEqualColumns = (count: number) => `repeat(${count}, minmax(0, 1fr))`;

const getColumnStyles = (columns: GridColumns): string => {
    if (typeof columns === 'number') {
        return `grid-template-columns: ${getEqualColumns(columns)};`;
    }

    const steps = COLUMN_STEPS.filter(({ breakpoint }) => columns[breakpoint]);

    return [
        `grid-template-columns: ${getEqualColumns(columns.mobile ?? 1)};`,
        ...steps.map(({ breakpoint, query }) => {
            const template = getEqualColumns(columns[breakpoint]);
            return `${query} { grid-template-columns: ${template}; }`;
        }),
    ].join('\n');
};

const flexStyles = css<StyledFlexProps>`
    display: flex;
    gap: ${({ $gap }) => `var(--spacing-${$gap}, ${$gap})`};
    align-items: ${({ $align }) => POSITION_MAPPING[$align]};
    justify-content: ${({ $justify }) => POSITION_MAPPING[$justify]};
    min-width: 0;
    box-sizing: border-box;
`;

export const StyledStack = styled.div<StyledFlexProps>`
    ${flexStyles}
    flex-direction: column;
`;

export const StyledInline = styled.div<StyledFlexProps>`
    ${flexStyles}
    flex-wrap: wrap;
`;

export const StyledGrid = styled.div<StyledGridProps>`
    display: grid;
    gap: ${({ $gap }) => `var(--spacing-${$gap}, ${$gap})`};
    align-items: ${({ $align }) => POSITION_MAPPING[$align]};
    justify-items: ${({ $justify }) => POSITION_MAPPING[$justify]};
    min-width: 0;
    box-sizing: border-box;

    ${({ $columns, $minColumnWidth }) =>
        $minColumnWidth
            ? css`
                  grid-template-columns: repeat(
                      auto-fit,
                      minmax(min(100%, ${$minColumnWidth}), 1fr)
                  );
              `
            : getColumnStyles($columns)}
`;
