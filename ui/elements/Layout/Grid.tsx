import React, { forwardRef } from 'react';

import { StyledGrid } from './Layout.styles';
import { GridProps } from './types';

const Grid = forwardRef<HTMLElement, GridProps>(
    (
        {
            gap = '16px',
            align = 'stretch',
            justify = 'stretch',
            columns = 1,
            minColumnWidth,
            ...rest
        },
        ref: React.Ref<any>
    ) => (
        <StyledGrid
            ref={ref}
            $gap={gap}
            $align={align}
            $justify={justify}
            $columns={columns}
            $minColumnWidth={minColumnWidth}
            {...rest}
        />
    )
);

Grid.displayName = 'Grid';

export default Grid;
