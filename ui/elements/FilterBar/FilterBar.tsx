import React, { forwardRef, useEffect, useRef, useState } from 'react';

import { useMediaQuery, useMergedRefs } from '../../../hooks';
import { BREAKPOINTS } from '../../foundations';
import BottomSheet from '../BottomSheet';
import Button from '../Button';
import Chip from '../Chip';
import VisuallyHidden from '../VisuallyHidden';
import {
    StyledFilterBar,
    StyledFilterBarActive,
    StyledFilterBarChips,
    StyledFilterBarControls,
    StyledFilterBarSearch,
    StyledFilterSheet,
    StyledFilterSheetActions,
} from './FilterBar.styles';
import { FilterBarProps } from './types';

const getCountText = (count: number) =>
    `${count} ${count === 1 ? 'filter' : 'filters'} applied`;

const FilterBar = forwardRef<HTMLDivElement, FilterBarProps>((props, ref) => {
    const {
        search,
        children,
        activeFilters = [],
        onRemoveFilter,
        onClearAll,
        label = 'Filters',
        ...rest
    } = props;
    const count = activeFilters.length;
    const rootRef = useRef<HTMLDivElement>(null);
    const mergedRef = useMergedRefs(rootRef, ref);
    const chipsRef = useRef<HTMLUListElement>(null);
    const nextFocusIndex = useRef<number | null>(null);
    const isMobile = useMediaQuery(`(max-width: ${BREAKPOINTS.mobile}px)`);
    const [isSheetOpen, setIsSheetOpen] = useState(false);

    useEffect(() => {
        if (nextFocusIndex.current === null) {
            return;
        }
        const buttons = Array.from(
            chipsRef.current?.querySelectorAll('button') ?? []
        );
        const index = Math.min(nextFocusIndex.current, buttons.length - 1);
        (buttons[index] ?? rootRef.current)?.focus();
        nextFocusIndex.current = null;
    }, [count]);

    useEffect(() => {
        if (!isMobile) {
            setIsSheetOpen(false);
        }
    }, [isMobile]);

    return (
        <StyledFilterBar
            role="group"
            aria-label={label}
            tabIndex={-1}
            {...rest}
            ref={mergedRef}
        >
            <StyledFilterBarControls>
                {search && (
                    <StyledFilterBarSearch>{search}</StyledFilterBarSearch>
                )}
                {isMobile && children ? (
                    <Button
                        variant="secondary"
                        color="neutral"
                        icon="filter"
                        aria-haspopup="dialog"
                        aria-expanded={isSheetOpen}
                        onClick={() => setIsSheetOpen(true)}
                    >
                        {count > 0 ? `${label} (${count})` : label}
                    </Button>
                ) : (
                    children
                )}
            </StyledFilterBarControls>
            {count > 0 && (
                <StyledFilterBarActive>
                    <span aria-hidden="true">{getCountText(count)}</span>
                    <StyledFilterBarChips
                        ref={chipsRef}
                        role="list"
                        aria-label="Applied filters"
                    >
                        {activeFilters.map((filter, index) => (
                            <li key={filter.id}>
                                <Chip
                                    onDismiss={
                                        onRemoveFilter &&
                                        (() => {
                                            nextFocusIndex.current = index;
                                            onRemoveFilter(filter.id);
                                        })
                                    }
                                >
                                    {filter.label}
                                </Chip>
                            </li>
                        ))}
                    </StyledFilterBarChips>
                    {onClearAll && (
                        <Button
                            size="small"
                            variant="tertiary"
                            onClick={() => {
                                nextFocusIndex.current = 0;
                                onClearAll();
                            }}
                        >
                            Clear all
                        </Button>
                    )}
                </StyledFilterBarActive>
            )}
            <VisuallyHidden role="status">
                {count > 0 ? getCountText(count) : ''}
            </VisuallyHidden>
            {isMobile && children && (
                <BottomSheet
                    isOpen={isSheetOpen}
                    onClose={() => setIsSheetOpen(false)}
                    title={label}
                    showCloseButton
                >
                    <StyledFilterSheet>
                        {children}
                        <StyledFilterSheetActions>
                            {onClearAll && (
                                <Button
                                    variant="secondary"
                                    color="neutral"
                                    fullWidth
                                    onClick={onClearAll}
                                >
                                    Clear all
                                </Button>
                            )}
                            <Button
                                fullWidth
                                onClick={() => setIsSheetOpen(false)}
                            >
                                Show results
                            </Button>
                        </StyledFilterSheetActions>
                    </StyledFilterSheet>
                </BottomSheet>
            )}
        </StyledFilterBar>
    );
});

FilterBar.displayName = 'FilterBar';

export default FilterBar;
