/* eslint-disable indent */
import { AnimatePresence } from 'framer-motion';
import { debounce } from 'lodash-es';
import React, { useEffect, useId, useMemo, useRef, useState } from 'react';

import { useEscapeKey } from '../../../../hooks';
import { MOTION_DURATIONS } from '../../../foundations';
import DropdownMenu, { BaseItemOptionProps } from '../../DropdownMenu';
import { DROPDOWN_MENU_MAX_HEIGHT } from '../../DropdownMenu/constants';
import {
    defaultSearchMethod,
    getListboxId,
    getOptionsFromBaseDropdownItems,
    getSelectedValuesForDropdownType,
} from '../../DropdownMenu/utils';
import Overlay from '../../Overlay';
import ComboboxTrigger from './ComboboxTrigger';
import { ComboboxMenuLayout, ComboboxProps } from './types';
import { calculateDropdownMenuLayoutForCombobox } from './utils';

/**
 * Comobobox component allows users to select single or multiple items
 * from a filtered list of options, where the list is dynamically updated
 * based on user input.
 *
 * The selected items are displayed as Tag components, and are dismissible.
 */
const Combobox = (props: ComboboxProps) => {
    const {
        menuProps,
        multiple = false,
        items = [],
        value = null,
        onChange = () => {},
        onClose = () => {},
        onTextInputChange,
        applyOnOptionSelectInMultipleMode = true,
        useDefaultSearchMethod = true,
        tagProps = {},
        showActionButtons,
        shouldDismissOnBackspace = false,
    } = props;

    let width;
    let fullWidth;

    if (menuProps) {
        ({ width, fullWidth } = menuProps);
    } else {
        width = '300px';
        fullWidth = true;
    }

    const id = useId();
    const dropdownMenuId = `dropdown-menu-${id}`;

    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [inputText, setInputText] = useState<string>('');
    const [searchText, setSearchText] = useState<string>('');
    const [menuLayout, setMenuLayout] = useState<ComboboxMenuLayout>({
        position: { top: 0, left: 0 },
        maxHeight: DROPDOWN_MENU_MAX_HEIGHT,
        style: {},
    });
    const [selectedOptions, setSelectedOptions] = useState<
        BaseItemOptionProps | BaseItemOptionProps[]
    >(getSelectedValuesForDropdownType(multiple, value));

    const appliedOptions = useRef(selectedOptions);
    const shouldFocusFirstOption = useRef(false);
    const triggerRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const dropdownMenuRef = useRef<HTMLDivElement>(null);

    const visibleItems =
        useDefaultSearchMethod && searchText
            ? defaultSearchMethod(
                  searchText,
                  getOptionsFromBaseDropdownItems(items)
              )
            : items;

    const applyOptions = (
        values: BaseItemOptionProps | BaseItemOptionProps[]
    ) => {
        appliedOptions.current = values;
        setSelectedOptions(values);
    };

    const handleSearchInputChange = (text: string) => {
        setSearchText(text);
        if (typeof onTextInputChange === 'function') {
            onTextInputChange(text);
        }
    };

    const latestSearchHandler = useRef(handleSearchInputChange);

    const handleDebouncedSearchInputChange = useMemo(
        () =>
            debounce((text: string) => latestSearchHandler.current(text), 500),
        []
    );

    const clearInputText = () => {
        handleDebouncedSearchInputChange.cancel();
        setInputText('');
        handleSearchInputChange('');
    };

    const handleDropdownMenuClose = (
        values: BaseItemOptionProps | BaseItemOptionProps[]
    ) => {
        setIsOpen(false);
        onClose(values);
        inputRef?.current?.focus();
    };

    const closeWithoutChange = () => {
        handleDropdownMenuClose(appliedOptions.current);
        clearInputText();
    };

    const focusFirstOption = () => {
        dropdownMenuRef.current
            ?.querySelector<HTMLElement>('[role="option"]:not([disabled])')
            ?.focus();
    };

    const onItemDismissClick = (item: BaseItemOptionProps) => {
        if (multiple) {
            const newSelectedOptions = (
                selectedOptions as BaseItemOptionProps[]
            ).filter((opt) => opt.value !== item.value);
            applyOptions(newSelectedOptions);
            onChange(newSelectedOptions);
        } else {
            applyOptions([]);
            onChange(null);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (
            e.key === 'ArrowDown' &&
            !e.defaultPrevented &&
            !e.nativeEvent.isComposing
        ) {
            e.preventDefault();
            if (isOpen) {
                focusFirstOption();
            } else {
                shouldFocusFirstOption.current = true;
                setIsOpen(true);
            }
        } else if (e.key === 'Tab' && isOpen) {
            closeWithoutChange();
        } else if (
            shouldDismissOnBackspace &&
            e.key === 'Backspace' &&
            !inputText
        ) {
            const selectedOptionsList = Array.isArray(selectedOptions)
                ? selectedOptions
                : [selectedOptions];
            const lastSelectedOption =
                selectedOptionsList[selectedOptionsList.length - 1];
            if (lastSelectedOption) {
                onItemDismissClick(lastSelectedOption);
                setIsOpen(false);
            }
        }
    };

    const handleMenuTabOut = (e: React.KeyboardEvent<HTMLDivElement>) => {
        if (e.shiftKey) {
            e.preventDefault();
            inputRef.current?.focus();
        } else {
            closeWithoutChange();
        }
    };

    useEscapeKey(isOpen, closeWithoutChange);

    useEffect(() => {
        latestSearchHandler.current = handleSearchInputChange;
    });

    useEffect(
        () => () => handleDebouncedSearchInputChange.cancel(),
        [handleDebouncedSearchInputChange]
    );

    useEffect(() => {
        applyOptions(getSelectedValuesForDropdownType(multiple, value));
    }, [value, items, multiple]);

    useEffect(() => {
        setSearchText('');
    }, [items]);

    useEffect(() => {
        setMenuLayout(calculateDropdownMenuLayoutForCombobox(triggerRef));
    }, [selectedOptions, isOpen]);

    useEffect(() => {
        if (isOpen && shouldFocusFirstOption.current) {
            focusFirstOption();
        }
        shouldFocusFirstOption.current = false;
    }, [isOpen]);

    return (
        <AnimatePresence>
            <ComboboxTrigger
                {...props}
                key="combobox-trigger"
                ref={triggerRef}
                inputRef={inputRef}
                onTriggerClick={() => {
                    setIsOpen(!isOpen);
                }}
                selectedItems={selectedOptions}
                onItemDismissClick={onItemDismissClick}
                inputText={inputText}
                onTextInputChange={(text) => {
                    setInputText(text);
                    handleDebouncedSearchInputChange(text);
                    setIsOpen(true);
                }}
                onKeyDown={handleKeyDown}
                isOpen={isOpen}
                listboxId={getListboxId(dropdownMenuId)}
                tagProps={tagProps}
            />
            {isOpen && (
                <Overlay
                    key="combobox-menu-overlay"
                    position={menuLayout.position}
                    shouldFocusOnFirstElement={false}
                    shouldDisableScroll={isOpen}
                    exitAnimationDuration={MOTION_DURATIONS['200ms'] / 1000}
                    onOverlayClick={closeWithoutChange}
                    style={menuLayout.style}
                >
                    <DropdownMenu
                        {...props}
                        id={dropdownMenuId}
                        applyOnOptionSelectInMultipleMode={
                            applyOnOptionSelectInMultipleMode
                        }
                        items={visibleItems}
                        searchable={false}
                        width={
                            fullWidth
                                ? `${
                                      triggerRef.current?.getBoundingClientRect()
                                          .width
                                  }px`
                                : width
                        }
                        maxHeight={`${menuLayout.maxHeight}px`}
                        ref={dropdownMenuRef}
                        onChange={(values) => {
                            applyOptions(values);
                            onChange(values);
                            if (multiple && !showActionButtons) {
                                inputRef?.current?.focus();
                            } else {
                                handleDropdownMenuClose(values);
                            }
                            clearInputText();
                        }}
                        onEscape={() => {}}
                        onTabOut={handleMenuTabOut}
                    />
                </Overlay>
            )}
        </AnimatePresence>
    );
};

export default Combobox;
