import { css, styled } from 'styled-components';

import {
    Breakpoint,
    BREAKPOINTS,
    container,
    whenNarrow,
} from '../../foundations';
import {
    GridColumns,
    StyledContainerProps,
    StyledFlexProps,
    StyledGridProps,
} from './types';

const POSITION_MAPPING = {
    start: 'flex-start',
    center: 'center',
    end: 'flex-end',
    stretch: 'stretch',
    baseline: 'baseline',
    between: 'space-between',
};

const COLUMN_STEPS: Breakpoint[] = ['laptop', 'tablet', 'mobile'];

const getEqualColumns = (count: number) => `repeat(${count}, minmax(0, 1fr))`;

const getColumnStyles = (columns: GridColumns) => {
    if (typeof columns === 'number') {
        return `grid-template-columns: ${getEqualColumns(columns)};`;
    }

    const mobile = columns.mobile ?? 1;
    const tablet = columns.tablet ?? mobile;
    const laptop = columns.laptop ?? tablet;
    const desktop = columns.desktop ?? laptop;
    const counts = { mobile, tablet, laptop, desktop };
    const steps = COLUMN_STEPS.filter(
        (breakpoint, index) =>
            counts[breakpoint] !==
            counts[index === 0 ? 'desktop' : COLUMN_STEPS[index - 1]]
    );

    return css`
        grid-template-columns: ${getEqualColumns(desktop)};
        ${steps.map((breakpoint) =>
        whenNarrow(
            breakpoint,
            `grid-template-columns: ${getEqualColumns(counts[breakpoint])};`
        )
    )}
    `;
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

export const StyledContainer = styled.div<StyledContainerProps>`
    ${container.scope}
    box-sizing: border-box;
    width: 100%;
    max-width: ${({ $maxWidth }) =>
        $maxWidth in BREAKPOINTS
            ? `${BREAKPOINTS[$maxWidth as Breakpoint]}px`
            : $maxWidth};
    margin-inline: ${({ $isCentered }) => ($isCentered ? 'auto' : 0)};
    padding-inline: ${({ $padding }) =>
        `var(--spacing-${$padding}, ${$padding})`};
`;
