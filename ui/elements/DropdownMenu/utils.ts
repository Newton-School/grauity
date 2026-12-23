import React from 'react';

import { BaseItemOptionProps, BaseItemProps, BaseItemType } from './types';

/**
 * Filters the given array of `BaseItemProps` and returns only the items of type `BaseItemType.OPTION`.
 *
 * @param items - An array of `BaseItemProps` to filter.
 * @returns An array of `BaseItemOptionProps` containing only the items of type `BaseItemType.OPTION`.
 */
export function getOptionsFromBaseDropdownItems(
    items: BaseItemProps[]
): BaseItemOptionProps[] {
    return items.filter(
        (item) => item.type === BaseItemType.OPTION
    ) as BaseItemOptionProps[];
}

/**
 * Filters the provided options based on the search value.
 *
 * This function performs a case-insensitive search on the `label` and `description`
 * properties of each option in the provided array. It returns an array of options
 * that match the search value.
 *
 * @param searchValue - The value to search for within the options.
 * @param options - An array of options to filter. Each option should have `label` and `description` properties.
 * @returns An array of options that match the search value.
 */
export function defaultSearchMethod(
    searchValue: string,
    options: BaseItemOptionProps[]
): BaseItemOptionProps[] {
    return options.filter(
        (option) =>
            option.label?.toLowerCase().includes(searchValue.toLowerCase()) ||
            option.description
                ?.toLowerCase()
                .includes(searchValue.toLowerCase())
    );
}

export const getSelectedValuesForDropdownType = (
    multiple: boolean,
    value: BaseItemOptionProps | BaseItemOptionProps[]
): BaseItemOptionProps[] => {
    if (!value) {
        return [];
    }
    if (multiple) {
        return value as BaseItemOptionProps[];
    }
    return [value as BaseItemOptionProps];
};

export const getListboxId = (menuId: string) => `${menuId}-listbox`;

export const getItemKey = (item: BaseItemProps, index: number) =>
    `${item.type}-${item.type === BaseItemType.OPTION ? item.value : index}`;

export function isEnabledOption(
    item?: BaseItemProps
): item is BaseItemOptionProps {
    return item?.type === BaseItemType.OPTION && !item.disabled;
}

export function isDropdownMenuItemNavigable(item?: BaseItemProps): boolean {
    return isEnabledOption(item) || item?.type === BaseItemType.SUB_HEADER;
}

export function getEnabledOptionIndexes(items: BaseItemProps[]): number[] {
    return items
        .map((item, index) => (isEnabledOption(item) ? index : -1))
        .filter((index) => index !== -1);
}

const TAB_STOP_SELECTOR =
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]';

export function getTabStops(container: HTMLElement): HTMLElement[] {
    return Array.from(
        container.querySelectorAll<HTMLElement>(TAB_STOP_SELECTOR)
    ).filter((element) => element.tabIndex >= 0);
}

/**
 * Scrolls to the first item with scrollToOnOpen property set to true
 *
 * @param items - Array of items to search through
 * @param refs - Ref array containing DOM elements for each item
 * @param delay - Optional delay before scrolling (default: 100ms)
 */
export function scrollToFirstMarkedItem(
    items: BaseItemProps[],
    refs: React.MutableRefObject<(HTMLDivElement | HTMLButtonElement | null)[]>,
    delay: number = 100
): void {
    const itemIndex = items.findIndex((item) => item.scrollToOnOpen === true);

    if (itemIndex !== -1) {
        setTimeout(() => {
            const targetRef = refs.current[itemIndex];
            if (targetRef) {
                targetRef.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                    inline: 'nearest',
                });
            }
        }, delay);
    }
}
