import React from 'react';

import EmptyState from '../EmptyState';
import Placeholder from '../Placeholder';
import { StyledEmpty, StyledSkeletonRow } from './CommandPalette.styles';
import { useCommandPaletteSlot } from './config';
import { SKELETON_WIDTHS } from './constants';
import {
    CommandPaletteContext,
    CommandPaletteLabels,
    CommandPaletteProps,
} from './types';

interface CommandPaletteEmptyProps {
    context: CommandPaletteContext;
    emptyState: CommandPaletteProps['emptyState'];
    loading: boolean;
    labels: CommandPaletteLabels;
}

const CommandPaletteEmpty = ({
    context,
    emptyState,
    loading,
    labels,
}: CommandPaletteEmptyProps) => {
    const slot = useCommandPaletteSlot();

    const search = context.search.trim();

    if (loading) {
        return (
            <StyledEmpty {...slot('empty')} $loading aria-hidden="true">
                {SKELETON_WIDTHS.map((width) => (
                    <StyledSkeletonRow {...slot('skeletonRow')} key={width}>
                        <Placeholder
                            width="32px"
                            height="32px"
                            borderRadius="var(--corner-radius-8px, 8px)"
                        />
                        <Placeholder
                            width={width}
                            height="12px"
                            borderRadius="var(--corner-radius-4px, 4px)"
                        />
                    </StyledSkeletonRow>
                ))}
            </StyledEmpty>
        );
    }

    if (emptyState !== undefined) {
        return (
            <StyledEmpty {...slot('empty')} $loading={false}>
                {typeof emptyState === 'function'
                    ? emptyState(context)
                    : emptyState}
            </StyledEmpty>
        );
    }

    return (
        <StyledEmpty {...slot('empty')} $loading={false}>
            <EmptyState
                size="small"
                variant="search"
                title={labels.emptyTitle(search)}
                description={search ? labels.emptyDescription : undefined}
            />
        </StyledEmpty>
    );
};

export default CommandPaletteEmpty;
