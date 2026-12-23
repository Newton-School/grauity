import React, { forwardRef, useEffect, useId, useRef } from 'react';

import { useControllableState, useMergedRefs } from '../../../hooks';
import { IconButton } from '../Button';
import { Icon } from '../Icon';
import { StyledSearchField, StyledSearchIcon } from './SearchField.styles';
import { SearchFieldProps } from './types';

const CLEAR_BUTTON_STYLE = { width: 24, height: 24 };

const SearchField = forwardRef<HTMLInputElement, SearchFieldProps>(
    (props, ref) => {
        const {
            id,
            name = 'search',
            label,
            ariaLabel = 'Search',
            value: valueProp,
            defaultValue = '',
            onChange,
            onSearch,
            debounceDuration = 300,
            placeholder = 'Search',
            autoComplete = 'off',
            isDisabled = false,
            isReadOnly = false,
            onKeyDown,
            ...rest
        } = props;
        const fallbackId = useId();
        const inputRef = useRef<HTMLInputElement>(null);
        const mergedRef = useMergedRefs(inputRef, ref);
        const timer = useRef<ReturnType<typeof setTimeout>>();
        const latestOnSearch = useRef(onSearch);
        latestOnSearch.current = onSearch;
        const [value, setValue] = useControllableState(
            valueProp,
            defaultValue,
            onChange
        );

        useEffect(() => () => clearTimeout(timer.current), []);

        const search = (nextValue: string, delay: number) => {
            clearTimeout(timer.current);
            if (delay > 0) {
                timer.current = setTimeout(
                    () => latestOnSearch.current?.(nextValue),
                    delay
                );
            } else {
                latestOnSearch.current?.(nextValue);
            }
        };

        const clear = () => {
            setValue('');
            search('', 0);
            inputRef.current?.focus();
        };

        const handleKeyDown = (
            event: React.KeyboardEvent<HTMLInputElement>
        ) => {
            onKeyDown?.(event);
            if (event.nativeEvent.isComposing) {
                return;
            }
            if (event.key === 'Enter') {
                search(value, 0);
            }
            if (event.key === 'Escape' && value && !isReadOnly) {
                event.preventDefault();
                event.stopPropagation();
                clear();
            }
        };

        return (
            <StyledSearchField
                aria-label={label ? undefined : ariaLabel}
                enterKeyHint="search"
                {...rest}
                ref={mergedRef}
                id={id ?? fallbackId}
                name={name}
                label={label}
                type="search"
                inputMode="search"
                placeholder={placeholder}
                autoComplete={autoComplete}
                value={value}
                isDisabled={isDisabled}
                isReadOnly={isReadOnly}
                onChange={(event) => {
                    setValue(event.target.value);
                    search(event.target.value, debounceDuration);
                }}
                onKeyDown={handleKeyDown}
                adornments={{
                    start: (
                        <StyledSearchIcon>
                            <Icon
                                name="search"
                                size="20"
                                color="currentColor"
                            />
                        </StyledSearchIcon>
                    ),
                    end: value && !isDisabled && !isReadOnly && (
                        <IconButton
                            icon="close"
                            iconSize="16"
                            size="extra-small"
                            variant="tertiary"
                            color="neutral"
                            ariaLabel="Clear search"
                            style={CLEAR_BUTTON_STYLE}
                            onClick={clear}
                        />
                    ),
                }}
            />
        );
    }
);

SearchField.displayName = 'SearchField';

export default SearchField;
