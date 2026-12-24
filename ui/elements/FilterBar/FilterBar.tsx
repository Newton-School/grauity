import React, {
    forwardRef,
    useCallback,
    useEffect,
    useRef,
    useState,
} from 'react';
import { createPortal } from 'react-dom';

import { useMediaQuery, useMergedRefs } from '../../../hooks';
import { BREAKPOINTS } from '../../foundations';
import BottomSheet from '../BottomSheet';
import Button from '../Button';
import VisuallyHidden from '../VisuallyHidden';
import { configureFilterBar, useFilterBarSlot } from './config';
import { FILTER_BAR_LABELS } from './constants';
import {
    StyledFilterBar,
    StyledFilterBarActions,
    StyledFilterBarActive,
    StyledFilterBarChips,
    StyledFilterBarClear,
    StyledFilterBarControls,
    StyledFilterBarFilters,
    StyledFilterBarSearch,
    StyledFilterSheet,
    StyledFilterSheetActions,
} from './FilterBar.styles';
import FilterChip from './FilterChip';
import { ActiveFilter, FilterBarProps } from './types';

const FilterBar = forwardRef<HTMLDivElement, FilterBarProps>((props, ref) => {
    const {
        search,
        children,
        actions,
        activeFilters = [],
        onRemoveFilter,
        onClearAll,
        renderActiveFilter,
        label = 'Filters',
        icon = 'filter',
        removeIcon = 'close',
        labels,
        ...rest
    } = props;
    const slot = useFilterBarSlot();

    const texts = { ...FILTER_BAR_LABELS, ...labels };
    const count = activeFilters.length;
    const rootRef = useRef<HTMLDivElement>(null);
    const mergedRef = useMergedRefs(rootRef, ref);
    const chipsRef = useRef<HTMLUListElement>(null);
    const nextFocusIndex = useRef<number | null>(null);
    const isMobile = useMediaQuery(`(max-width: ${BREAKPOINTS.mobile}px)`);
    const [isSheetOpen, setIsSheetOpen] = useState(false);
    const [sheetHost, setSheetHost] = useState<HTMLDivElement | null>(null);
    const placeSheetHost = useCallback(
        (sheet: HTMLDivElement | null) => {
            if (sheet && sheetHost) {
                sheet.prepend(sheetHost);
            } else {
                sheetHost?.remove();
            }
        },
        [sheetHost]
    );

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
            setSheetHost(null);
        }
    }, [isMobile]);

    const openSheet = () => {
        if (!sheetHost) {
            const host = document.createElement('div');
            host.style.display = 'contents';
            setSheetHost(host);
        }
        setIsSheetOpen(true);
    };

    const renderFilter = (filter: ActiveFilter, index: number) => {
        const handleRemove = onRemoveFilter
            ? () => {
                nextFocusIndex.current = index;
                onRemoveFilter(filter.id);
            }
            : undefined;

        return renderActiveFilter ? (
            renderActiveFilter(filter, handleRemove)
        ) : (
            <FilterChip
                filter={filter}
                removeLabel={texts.remove(filter)}
                removeIcon={removeIcon}
                onRemove={handleRemove}
            />
        );
    };

    return (
        <StyledFilterBar
            {...slot('root')}
            role="group"
            aria-label={label}
            tabIndex={-1}
            {...rest}
            ref={mergedRef}
        >
            <StyledFilterBarControls {...slot('controls')}>
                {search && (
                    <StyledFilterBarSearch
                        {...slot('search')}
                        $hasActions={Boolean(actions)}
                    >
                        {search}
                    </StyledFilterBarSearch>
                )}
                {isMobile && children ? (
                    <Button
                        variant="secondary"
                        color="neutral"
                        icon={icon}
                        aria-haspopup="dialog"
                        aria-expanded={isSheetOpen}
                        onClick={openSheet}
                    >
                        {count > 0 ? `${label} (${count})` : label}
                    </Button>
                ) : (
                    children && (
                        <StyledFilterBarFilters {...slot('filters')}>
                            {children}
                        </StyledFilterBarFilters>
                    )
                )}
                {actions && (
                    <StyledFilterBarActions {...slot('actions')}>
                        {actions}
                    </StyledFilterBarActions>
                )}
            </StyledFilterBarControls>
            {count > 0 && (
                <StyledFilterBarActive {...slot('active')}>
                    <StyledFilterBarChips
                        {...slot('chips')}
                        ref={chipsRef}
                        role="list"
                        aria-label={texts.activeFilters}
                    >
                        {activeFilters.map((filter, index) => (
                            <li key={filter.id}>
                                {renderFilter(filter, index)}
                            </li>
                        ))}
                    </StyledFilterBarChips>
                    {onClearAll && (
                        <StyledFilterBarClear
                            {...slot('clear')}
                            type="button"
                            onClick={() => {
                                nextFocusIndex.current = 0;
                                onClearAll();
                            }}
                        >
                            {texts.clearAll}
                        </StyledFilterBarClear>
                    )}
                </StyledFilterBarActive>
            )}
            <VisuallyHidden role="status">
                {count > 0 ? texts.count(count) : ''}
            </VisuallyHidden>
            {isMobile && children && (
                <BottomSheet
                    isOpen={isSheetOpen}
                    onClose={() => setIsSheetOpen(false)}
                    title={label}
                    showCloseButton
                >
                    <StyledFilterSheet {...slot('sheet')} ref={placeSheetHost}>
                        <StyledFilterSheetActions {...slot('sheetActions')}>
                            {onClearAll && (
                                <Button
                                    variant="secondary"
                                    color="neutral"
                                    fullWidth
                                    onClick={onClearAll}
                                >
                                    {texts.clearAll}
                                </Button>
                            )}
                            <Button
                                fullWidth
                                onClick={() => setIsSheetOpen(false)}
                            >
                                {texts.showResults}
                            </Button>
                        </StyledFilterSheetActions>
                    </StyledFilterSheet>
                </BottomSheet>
            )}
            {isMobile && sheetHost && createPortal(children, sheetHost)}
        </StyledFilterBar>
    );
});

FilterBar.displayName = 'NSFilterBar';

export default configureFilterBar(FilterBar);
