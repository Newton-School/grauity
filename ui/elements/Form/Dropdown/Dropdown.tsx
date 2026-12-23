/* eslint-disable indent */
import { AnimatePresence } from 'framer-motion';
import React, { useEffect, useId, useRef, useState } from 'react';

import { useEscapeKey } from '../../../../hooks';
import { MOTION_DURATIONS } from '../../../foundations';
import DropdownMenu, { BaseItemOptionProps } from '../../DropdownMenu';
import { DROPDOWN_MENU_MAX_HEIGHT } from '../../DropdownMenu/constants';
import {
    getListboxId,
    getSelectedValuesForDropdownType,
} from '../../DropdownMenu/utils';
import Overlay from '../../Overlay';
import DropdownTrigger from './DropdownTrigger';
import { DropdownProps } from './types';
import { calculateDropdownMenuPosition, focusDropdownTrigger } from './utils';

const Dropdown = (props: DropdownProps) => {
    const {
        menuProps,
        multiple = false,
        items = [],
        value = null,
        onChange = () => {},
        onClose = () => {},
        showActionButtons = false,
        id,
    } = props;

    let width;
    let fullWidth;

    if (menuProps) {
        ({ width, fullWidth } = menuProps);
    } else {
        width = '300px';
        fullWidth = true;
    }

    const generatedId = useId();
    const dropdownMenuId = id ?? `dropdown-menu-${generatedId}`;

    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [dropdownMenuHeight, setDropdownMenuHeight] = useState(
        DROPDOWN_MENU_MAX_HEIGHT
    );
    const [selectedOptions, setSelectedOptions] = useState<
        BaseItemOptionProps | BaseItemOptionProps[]
    >(getSelectedValuesForDropdownType(multiple, value));

    const appliedOptions = useRef(selectedOptions);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const dropdownMenuRef = useRef<HTMLDivElement>(null);

    const applyOptions = (
        values: BaseItemOptionProps | BaseItemOptionProps[]
    ) => {
        appliedOptions.current = values;
        setSelectedOptions(values);
    };

    const handleDropdownMenuClose = (
        values: BaseItemOptionProps | BaseItemOptionProps[]
    ) => {
        setIsOpen(false);
        if (Array.isArray(values) && !multiple) {
            onClose(values[0] ?? null);
        } else {
            onClose(values);
        }
        focusDropdownTrigger(triggerRef.current);
    };

    const closeWithoutChange = () =>
        handleDropdownMenuClose(appliedOptions.current);

    useEscapeKey(isOpen, closeWithoutChange);

    useEffect(() => {
        applyOptions(getSelectedValuesForDropdownType(multiple, value));
    }, [value, items, multiple]);

    useEffect(() => {
        if (isOpen && dropdownMenuRef.current) {
            setDropdownMenuHeight(dropdownMenuRef.current.clientHeight);
        }
    }, [isOpen]);

    return (
        <AnimatePresence>
            <DropdownTrigger
                {...props}
                key="dropdown-trigger"
                ref={triggerRef}
                onTriggerClick={() => {
                    setIsOpen(!isOpen);
                }}
                selectedValues={selectedOptions}
                multiple={multiple}
                isOpen={isOpen}
                listboxId={getListboxId(dropdownMenuId)}
            />
            {isOpen && (
                <Overlay
                    key="dropdown-menu-overlay"
                    position={calculateDropdownMenuPosition(
                        triggerRef,
                        dropdownMenuHeight
                    )}
                    shouldFocusOnFirstElement
                    shouldDisableScroll={isOpen}
                    exitAnimationDuration={MOTION_DURATIONS['200ms'] / 1000}
                    onOverlayClick={closeWithoutChange}
                >
                    <DropdownMenu
                        {...props}
                        id={dropdownMenuId}
                        width={
                            fullWidth
                                ? `${
                                      triggerRef.current?.getBoundingClientRect()
                                          .width
                                  }px`
                                : width
                        }
                        ref={dropdownMenuRef}
                        onChange={(values) => {
                            applyOptions(values);
                            onChange(values);
                            if (!multiple || showActionButtons) {
                                handleDropdownMenuClose(values);
                            }
                        }}
                        onEscape={() => {}}
                        onTabOut={closeWithoutChange}
                    />
                </Overlay>
            )}
        </AnimatePresence>
    );
};

export default Dropdown;
