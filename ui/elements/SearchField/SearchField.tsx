import React, { forwardRef, useEffect, useId, useRef } from 'react';

import { useControllableState, useHotkey, useMergedRefs } from '../../../hooks';
import { isComposing } from '../../helpers';
import { IconButton } from '../Button';
import { IconSlot } from '../Icon';
import Kbd from '../Kbd';
import Spinner from '../Spinner';
import { configureSearchField, useSearchFieldSlot } from './config';
import {
    StyledSearchField,
    StyledSearchIcon,
    StyledSearchShortcut,
} from './SearchField.styles';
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
            icon = 'search',
            clearIcon = 'close',
            clearLabel = 'Clear search',
            loading = false,
            loadingLabel = 'Searching',
            shortcut,
            placeholder = 'Search',
            autoComplete = 'off',
            isDisabled = false,
            isReadOnly = false,
            onKeyDown,
            ...rest
        } = props;
        const slot = useSearchFieldSlot();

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

        const isEditable = !isDisabled && !isReadOnly;

        useHotkey(isDisabled ? undefined : shortcut, () => {
            inputRef.current?.focus();
            inputRef.current?.select();
        });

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
            if (isComposing(event)) {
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

        const renderEnd = () => {
            if (value) {
                return (
                    isEditable && (
                        <IconButton
                            icon={clearIcon}
                            iconSize="16"
                            size="extra-small"
                            variant="tertiary"
                            color="neutral"
                            ariaLabel={clearLabel}
                            style={CLEAR_BUTTON_STYLE}
                            onClick={clear}
                        />
                    )
                );
            }
            return (
                shortcut?.length > 0 &&
                !isDisabled && (
                    <StyledSearchShortcut {...slot('shortcut')}>
                        <Kbd keys={shortcut} size="small" />
                    </StyledSearchShortcut>
                )
            );
        };

        return (
            <StyledSearchField
                {...slot('root')}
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
                    start: (icon || loading) && (
                        <StyledSearchIcon {...slot('icon')}>
                            {loading ? (
                                <Spinner size="small" label={loadingLabel} />
                            ) : (
                                <IconSlot
                                    icon={icon}
                                    size="20"
                                    color="currentColor"
                                />
                            )}
                        </StyledSearchIcon>
                    ),
                    end: renderEnd(),
                }}
            />
        );
    }
);

SearchField.displayName = 'NSSearchField';

export default configureSearchField(SearchField);
