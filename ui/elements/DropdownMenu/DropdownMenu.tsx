/* eslint-disable indent */
import { debounce } from 'lodash-es';
import React, { forwardRef, useEffect, useMemo, useRef, useState } from 'react';

import GrauityLazyMotion from '../../../common/motion';
import { handleKeyboardInteractionInListViews } from '../../../common/utils';
import { useClickAway, useMergedRefs } from '../../../hooks';
import DropdownMenuFooter from './components/DropdownMenuFooter';
import DropdownMenuHeader from './components/DropdownMenuHeader';
import DropdownMenuOption from './components/DropdownMenuOption';
import DropdownMenuSubHeader from './components/DropdownMenuSubHeader';
import DropdownSearchBox from './components/DropdownSearchBox';
import { DROPDOWN_MENU_MAX_HEIGHT, FRAMER_MOTION_PROPS } from './constants';
import {
    StyledDropdownMenu,
    StyledDropdownMenuBody,
    StyledDropdownMenuDivider,
    StyledDropdownMenuEmptyState,
    StyledDropdownMenuHeaderSubtext,
    StyledDropdownOptionsContainer,
} from './DropdownMenu.styles';
import {
    BaseItemOptionProps,
    BaseItemProps,
    BaseItemType,
    DropdownMenuProps,
} from './types';
import {
    defaultSearchMethod,
    getEnabledOptionIndexes,
    getItemKey,
    getListboxId,
    getOptionsFromBaseDropdownItems,
    getSelectedValuesForDropdownType,
    getTabStops,
    isDropdownMenuItemNavigable,
    isEnabledOption,
    scrollToFirstMarkedItem,
} from './utils';

const DropdownMenu = forwardRef<HTMLDivElement, DropdownMenuProps>(
    (props, ref) => {
        const {
            showHeader = true,
            title = 'Select',
            overline = '',
            subtext = '',
            customHeader = null,
            searchable = false,
            searchPlaceholder = 'Search',
            searchIcon = 'search',
            onSearchInputChange = null,
            multiple = false,
            items = [],
            showActionButtons = false,
            showClearAllButton = true,
            clearAllButtonText = 'Clear All',
            applyButtonText = 'Apply',
            onClearAll = () => {},
            onChange = () => {},
            onEscape,
            onTabOut,
            onScrollToBottom = () => {},
            className = null,
            styles = {},
            value = null,
            width = '300px',
            maxHeight = `${DROPDOWN_MENU_MAX_HEIGHT}px`,
            applyOnOptionSelectInMultipleMode = false,
            id,
            emptyStateMessage = 'No options available',
        } = props;

        const selectedValues = getSelectedValuesForDropdownType(
            multiple,
            value
        );

        const [selectedOptions, setSelectedOptions] =
            useState<BaseItemOptionProps[]>(selectedValues);
        const [searchText, setSearchText] = useState('');
        const [activeIndex, setActiveIndex] = useState(-1);

        const options = useMemo(
            () => getOptionsFromBaseDropdownItems(items),
            [items]
        );
        const visibleItems: BaseItemProps[] = searchText
            ? defaultSearchMethod(searchText, options)
            : items;
        const enabledOptionIndexes = getEnabledOptionIndexes(visibleItems);
        const isSelected = (item: BaseItemProps) =>
            item.type === BaseItemType.OPTION &&
            selectedOptions.some((option) => option.value === item.value);
        const tabStopIndex = isDropdownMenuItemNavigable(
            visibleItems[activeIndex]
        )
            ? activeIndex
            : enabledOptionIndexes.find((index) =>
                  isSelected(visibleItems[index])
              ) ?? enabledOptionIndexes[0];

        const dropdownMenuRef = useRef<HTMLDivElement>(null);
        const mergedRef = useMergedRefs(ref, dropdownMenuRef);
        const searchRef = useRef<HTMLInputElement>(null);
        const itemRefs = useRef<(HTMLDivElement | HTMLButtonElement | null)[]>(
            []
        );

        const handleClearAll = () => {
            setSelectedOptions([]);
            onClearAll();
        };

        const handleApply = (customValues: BaseItemOptionProps[] = null) => {
            let finalValues: BaseItemOptionProps[] = [];
            if (Array.isArray(customValues)) {
                finalValues = customValues;
            } else {
                finalValues = selectedOptions;
            }

            if (multiple) {
                onChange(finalValues);
            } else if (finalValues.length > 0) {
                onChange(finalValues[0]);
            }
        };

        const handleClickOption = (clickedValue: BaseItemOptionProps) => {
            if (multiple) {
                const newSelectedOptions =
                    selectedOptions.findIndex(
                        (option) => option.value === clickedValue.value
                    ) !== -1
                        ? selectedOptions.filter(
                              (option) => option.value !== clickedValue.value
                          )
                        : [...selectedOptions, clickedValue];
                setSelectedOptions(newSelectedOptions);
                if (!showActionButtons && applyOnOptionSelectInMultipleMode) {
                    handleApply(newSelectedOptions);
                }
            } else {
                setSelectedOptions([clickedValue]);
                if (!showActionButtons) {
                    handleApply([clickedValue]);
                }
            }
        };

        const handleMenuBodyScroll = (e: React.UIEvent<HTMLDivElement>) => {
            const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
            if (Math.abs(scrollHeight - scrollTop - clientHeight) < 1) {
                onScrollToBottom();
            }
        };

        const handleSearchInputChange = (searchValue: string) => {
            if (!searchable) {
                return;
            }
            if (typeof onSearchInputChange === 'function') {
                onSearchInputChange(searchValue);
            } else {
                setSearchText(searchValue);
            }
        };

        const latestSearchHandler = useRef(handleSearchInputChange);

        const handleDebouncedSearchInputChange = useMemo(
            () =>
                debounce(
                    (searchValue: string) =>
                        latestSearchHandler.current(searchValue),
                    500
                ),
            []
        );

        const focusItem = (index: number) => {
            itemRefs.current[index]?.focus();
        };

        const moveFocus = (fromIndex: number, step: 1 | -1) => {
            let index = fromIndex + step;
            while (
                visibleItems[index] &&
                !isDropdownMenuItemNavigable(visibleItems[index])
            ) {
                index += step;
            }
            if (visibleItems[index]) {
                focusItem(index);
            } else if (searchable) {
                searchRef.current?.focus();
            } else {
                focusItem(visibleItems.findIndex(isDropdownMenuItemNavigable));
            }
        };

        const handleItemKeyDown = (
            event: React.KeyboardEvent<any>,
            index: number
        ) => {
            if (event.key === 'Tab' || (event.key === 'Escape' && onEscape)) {
                return;
            }
            if (event.key === 'Home' || event.key === 'End') {
                event.preventDefault();
                focusItem(
                    enabledOptionIndexes[
                        event.key === 'Home'
                            ? 0
                            : enabledOptionIndexes.length - 1
                    ]
                );
                return;
            }
            handleKeyboardInteractionInListViews(
                event,
                () => moveFocus(index, 1),
                () => moveFocus(index, -1),
                () => {
                    const item = visibleItems[index];
                    if (isEnabledOption(item)) {
                        handleClickOption(item);
                    }
                },
                handleApply
            );
        };

        const handleMenuKeyDown = (
            event: React.KeyboardEvent<HTMLDivElement>
        ) => {
            if (event.key === 'Escape' && onEscape) {
                event.preventDefault();
                onEscape();
                return;
            }
            if (event.key !== 'Tab') {
                return;
            }
            const tabStops = getTabStops(event.currentTarget);
            const lastTabStop = event.shiftKey
                ? tabStops[0]
                : tabStops[tabStops.length - 1];
            if (event.target !== lastTabStop) {
                return;
            }
            if (
                multiple &&
                !showActionButtons &&
                !applyOnOptionSelectInMultipleMode
            ) {
                handleApply();
            }
            onTabOut?.(event);
        };

        useEffect(() => {
            latestSearchHandler.current = handleSearchInputChange;
        });

        useEffect(
            () => () => handleDebouncedSearchInputChange.cancel(),
            [handleDebouncedSearchInputChange]
        );

        useEffect(() => {
            if (items.length > 0) {
                scrollToFirstMarkedItem(items, itemRefs);
            }
        }, [items]);

        useClickAway(dropdownMenuRef, () => {
            if (multiple && !showActionButtons) {
                handleApply();
            }
        });

        return (
            <GrauityLazyMotion>
                <StyledDropdownMenu
                    className={className}
                    style={styles}
                    ref={mergedRef}
                    $width={width}
                    $maxHeight={maxHeight}
                    role="menu"
                    id={id}
                    onKeyDown={handleMenuKeyDown}
                    {...FRAMER_MOTION_PROPS}
                >
                    <DropdownMenuHeader
                        showHeader={showHeader}
                        overline={overline}
                        title={title}
                        subtext={subtext}
                        customHeader={customHeader}
                    />
                    <StyledDropdownMenuBody>
                        <DropdownSearchBox
                            searchRef={searchRef}
                            searchable={searchable}
                            searchPlaceholder={searchPlaceholder}
                            searchIcon={searchIcon}
                            onSearchInputChange={
                                handleDebouncedSearchInputChange
                            }
                            onKeyDown={(event) => handleItemKeyDown(event, -1)}
                        />

                        <StyledDropdownOptionsContainer
                            role="listbox"
                            id={id && getListboxId(id)}
                            aria-label={title}
                            aria-multiselectable={multiple || undefined}
                            onScroll={handleMenuBodyScroll}
                        >
                            {visibleItems.map((item, index) => {
                                const itemProps = {
                                    tabIndex: index === tabStopIndex ? 0 : -1,
                                    onFocus: () => setActiveIndex(index),
                                    onKeyDown: (
                                        event: React.KeyboardEvent<any>
                                    ) => handleItemKeyDown(event, index),
                                };
                                if (item.type === BaseItemType.SUB_HEADER) {
                                    return (
                                        <DropdownMenuSubHeader
                                            key={getItemKey(item, index)}
                                            itemRef={(el) => {
                                                itemRefs.current[index] = el;
                                            }}
                                            {...itemProps}
                                            {...item}
                                        />
                                    );
                                }
                                if (item.type === BaseItemType.DIVIDER) {
                                    return (
                                        <StyledDropdownMenuDivider
                                            key={getItemKey(item, index)}
                                        />
                                    );
                                }
                                if (item.type === BaseItemType.OPTION) {
                                    return (
                                        <DropdownMenuOption
                                            key={getItemKey(item, index)}
                                            optionRef={(el) => {
                                                itemRefs.current[index] = el;
                                            }}
                                            multiple={multiple}
                                            selected={isSelected(item)}
                                            onClick={() =>
                                                handleClickOption(item)
                                            }
                                            {...itemProps}
                                            {...item}
                                        />
                                    );
                                }
                                return null;
                            })}

                            {!searchText && items.length === 0 && (
                                <StyledDropdownMenuEmptyState>
                                    <StyledDropdownMenuHeaderSubtext>
                                        {emptyStateMessage}
                                    </StyledDropdownMenuHeaderSubtext>
                                </StyledDropdownMenuEmptyState>
                            )}
                        </StyledDropdownOptionsContainer>
                    </StyledDropdownMenuBody>
                    <DropdownMenuFooter
                        multiple={multiple}
                        showActionButtons={showActionButtons}
                        showClearAllButton={showClearAllButton}
                        clearAllButtonText={clearAllButtonText}
                        applyButtonText={applyButtonText}
                        handleClearAll={handleClearAll}
                        handleApply={handleApply}
                    />
                </StyledDropdownMenu>
            </GrauityLazyMotion>
        );
    }
);

export default DropdownMenu;
