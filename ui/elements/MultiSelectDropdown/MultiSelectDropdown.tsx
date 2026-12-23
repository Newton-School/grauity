import { debounce } from 'lodash-es';
import React, {
    forwardRef,
    useEffect,
    useId,
    useMemo,
    useRef,
    useState,
} from 'react';

import { useClickAway } from '../../../hooks';
import { Icon } from '../Icon';
import PopOver from '../PopOver';
import DropdownListItem from './DropdownListItem';
import {
    StyledApplyButton,
    StyledDropdownContainer,
    StyledDropdownHeader,
    StyledDropdownHeaderTitle,
    StyledDropdownList,
    StyledDropdownSearchContainer,
    StyledDropdownSearchInput,
    StyledDropdownTriggerWrapper,
    StyledDropdownWrapper,
} from './MultiSelectDropdown.styles';
import { DropdownOption, MultiSelectDropdownProps } from './types';

/**
 * @deprecated This component is deprecated and will be removed in future releases.
 * - Use the `Dropdown` component instead.
 * @see {@link https://grauity.newtonschool.co/?path=/docs/elements-form-dropdown--docs}
 */
const MultiSelectDropdown = forwardRef<
    HTMLSelectElement,
    MultiSelectDropdownProps
>((props, ref) => {
    const {
        noOptionSelctedText = 'Select',
        options = new Set([]),
        shouldEnableSearch = true,
        onSearchInputChange = () => {},
        searchPlaceholder = 'Search',
        shouldEnableAllSelected = true,
        defaultAllSelected = false,
        allOptionText = 'All',
        onOptionsChange = () => {},
        triggerComponent,
        className = '',
    } = props;

    const [isOpened, setIsOpened] = useState(false);
    const [searchInput, setSearchInput] = useState('');
    const [allOptionsSelected, setAllOptionsSelected] =
        useState(defaultAllSelected);
    const [selectedOptionsIds, setSelectedOptionsIds] = useState<
        Record<string, boolean>
    >({});

    const triggerRef = useRef<any>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const isOptionSelected = (option: DropdownOption) =>
        allOptionsSelected || !!selectedOptionsIds[option.id];

    const getAllOptionsIds = (isSelected: boolean): Record<string, boolean> =>
        Object.fromEntries(
            Array.from(options).map((option) => [option.id, isSelected])
        );

    const clickOnOption = (option: DropdownOption) => {
        setAllOptionsSelected(false);
        setSelectedOptionsIds({
            ...(allOptionsSelected
                ? getAllOptionsIds(true)
                : selectedOptionsIds),
            [option.id]: !isOptionSelected(option),
        });
    };

    const clickOnAllOptionsSelect = () => {
        setAllOptionsSelected(!allOptionsSelected);
        setSelectedOptionsIds(getAllOptionsIds(!allOptionsSelected));
    };

    const handleApply = () => {
        const selectedOptions = new Set(
            Array.from(options).filter(isOptionSelected)
        );
        onOptionsChange(selectedOptions);
        setIsOpened(false);
    };

    const latestSearchCallback = useRef(onSearchInputChange);

    const debouncedSearchCallback = useMemo(
        () =>
            debounce(
                (value: string) => latestSearchCallback.current(value),
                500
            ),
        []
    );

    useEffect(() => {
        latestSearchCallback.current = onSearchInputChange;
    }, [onSearchInputChange]);

    useEffect(
        () => () => debouncedSearchCallback.cancel(),
        [debouncedSearchCallback]
    );

    const getHeaderTitle = (): string => {
        if (allOptionsSelected) {
            return allOptionText;
        }
        const selectedOptions = Array.from(options)
            .filter((option) => selectedOptionsIds[option.id])
            .map((option) => option.label);
        if (selectedOptions.length === 0) {
            return noOptionSelctedText;
        }
        if (selectedOptions.length === 1) {
            return selectedOptions[0];
        }
        return `${selectedOptions.length} selected`;
    };

    useEffect(() => {
        setAllOptionsSelected(defaultAllSelected);
    }, [defaultAllSelected]);

    useClickAway(dropdownRef, () => setIsOpened(false));

    const id = useId();

    return (
        <StyledDropdownWrapper
            ref={ref}
            data-testid="testid-multiselectdropdown-wrapper"
            className={className}
        >
            {triggerComponent && (
                <StyledDropdownTriggerWrapper
                    ref={triggerRef}
                    onClick={() => setIsOpened(true)}
                >
                    {triggerComponent}
                </StyledDropdownTriggerWrapper>
            )}
            {!triggerComponent && (
                <StyledDropdownHeader
                    role="combobox"
                    tabIndex={0}
                    aria-labelledby={`multi-select-dropdown-label-${id}`}
                    aria-expanded={isOpened}
                    aria-controls={`multi-select-dropdown-list-${id}`}
                    aria-haspopup="listbox"
                    ref={triggerRef}
                    onClick={() => setIsOpened(!isOpened)}
                >
                    <StyledDropdownHeaderTitle
                        id={`multi-select-dropdown-label-${id}`}
                    >
                        <span>{getHeaderTitle()}</span>
                    </StyledDropdownHeaderTitle>
                    <Icon name={isOpened ? 'chevron-up' : 'chevron-down'} />
                </StyledDropdownHeader>
            )}
            <PopOver
                isOpen={isOpened}
                triggerRef={triggerRef}
                onClose={() => setIsOpened(false)}
                disableBackgroundScroll
                shouldCloseOnOutsideClick
                width={`${triggerRef.current?.getBoundingClientRect().width}px`}
            >
                <StyledDropdownContainer ref={dropdownRef}>
                    {shouldEnableSearch && (
                        <StyledDropdownSearchContainer>
                            <Icon name="search" />
                            <StyledDropdownSearchInput
                                role="searchbox"
                                placeholder={searchPlaceholder}
                                value={searchInput}
                                onChange={(e) => {
                                    debouncedSearchCallback(e.target.value);
                                    setSearchInput(e.target.value);
                                }}
                            />
                        </StyledDropdownSearchContainer>
                    )}
                    <StyledDropdownList
                        role="listbox"
                        id={`multi-select-dropdown-list-${id}`}
                    >
                        {shouldEnableAllSelected && (
                            <DropdownListItem
                                displayText={allOptionText}
                                onClickFn={clickOnAllOptionsSelect}
                                isSelected={allOptionsSelected}
                            />
                        )}
                        {Array.from(options || []).map((option, index) => (
                            <DropdownListItem
                                key={option.id}
                                displayText={option.label}
                                onClickFn={() => clickOnOption(option)}
                                isSelected={isOptionSelected(option)}
                                autoFocus={
                                    selectedOptionsIds[option.id] || index === 0
                                }
                            />
                        ))}
                    </StyledDropdownList>
                    <StyledApplyButton
                        onClick={handleApply}
                        data-testid="testid-multiselectdropdown-submitbutton"
                    >
                        Apply
                    </StyledApplyButton>
                </StyledDropdownContainer>
            </PopOver>
        </StyledDropdownWrapper>
    );
});

export default MultiSelectDropdown;
