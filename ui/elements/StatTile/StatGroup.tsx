import React, { forwardRef, useMemo, useState } from 'react';
import { css, styled } from 'styled-components';

import { createConfigurable, type SlotProps } from '../../config';
import { radius, raisedSurface } from '../../foundations';
import { Grid, type GridProps } from '../Layout';
import { StatGroupContext } from './StatGroupContext';

type StatGroupSlot = 'grid';

export interface StatGroupProps
    extends Omit<GridProps, 'as' | 'classNames' | 'styles'>,
        SlotProps<StatGroupSlot> {
    variant?: 'separate' | 'joined';
    shouldSyncHover?: boolean;
    ariaLabel?: string;
}

const { configure, useSlot } = createConfigurable<StatGroupSlot>('StatGroup');

const StyledStatGroup = styled.div<{ $isJoined: boolean }>`
    ${({ $isJoined }) =>
        $isJoined &&
        css`
            ${raisedSurface}
            overflow: hidden;
            border-radius: ${radius(12)};
        `}
`;

const StyledStatGrid = styled(Grid)<{ $isJoined: boolean }>`
    ${({ $isJoined }) => $isJoined && 'margin: 0 -1px -1px 0;'}
`;

const StatGroup = forwardRef<HTMLDivElement, StatGroupProps>((props, ref) => {
    const {
        variant = 'separate',
        columns,
        minColumnWidth = columns ? undefined : '220px',
        gap = '16px',
        align,
        justify,
        shouldSyncHover = true,
        ariaLabel,
        children,
        ...rest
    } = props;
    const slot = useSlot();

    const [position, setPosition] = useState<number | null>(null);
    const isJoined = variant === 'joined';
    const context = useMemo(
        () => ({ isJoined, isSynced: shouldSyncHover, position, setPosition }),
        [isJoined, shouldSyncHover, position]
    );

    return (
        <StyledStatGroup
            {...slot('root')}
            ref={ref}
            role={ariaLabel ? 'group' : undefined}
            aria-label={ariaLabel}
            {...rest}
            $isJoined={isJoined}
        >
            <StyledStatGrid
                {...slot('grid')}
                columns={columns}
                minColumnWidth={minColumnWidth}
                gap={isJoined ? '0px' : gap}
                align={align}
                justify={justify}
                $isJoined={isJoined}
            >
                <StatGroupContext.Provider value={context}>
                    {children}
                </StatGroupContext.Provider>
            </StyledStatGrid>
        </StyledStatGroup>
    );
});

StatGroup.displayName = 'NSStatGroup';

export default configure(StatGroup);
