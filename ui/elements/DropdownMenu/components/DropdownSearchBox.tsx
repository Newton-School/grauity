import React, { useEffect, useId, useState } from 'react';
import { grauityIconName } from 'ui/core';

import TextField from '../../Form/TextField';
import { Icon } from '../../Icon';
import { StyledDropdownMenuSearchBox } from '../DropdownMenu.styles';

interface DropdownSearchBoxProps {
    searchable: boolean;
    searchPlaceholder: string;
    searchIcon: grauityIconName;
    onSearchInputChange: (value: string) => void;
    onKeyDown: (event: React.KeyboardEvent<HTMLInputElement>) => void;
    searchRef: React.RefObject<HTMLInputElement>;
}

const DropdownSearchBox = ({
    searchable,
    searchPlaceholder,
    searchIcon,
    onSearchInputChange,
    onKeyDown,
    searchRef,
}: DropdownSearchBoxProps) => {
    const id = useId();
    const [searchValue, setSearchValue] = useState('');

    useEffect(() => {
        onSearchInputChange(searchValue);
    }, [searchValue]);

    if (!searchable) {
        return null;
    }

    // Handle only navigation keys at the container level
    const handleContainerKeyDown = (
        event: React.KeyboardEvent<HTMLInputElement>
    ) => {
        if (
            ['ArrowUp', 'ArrowDown', 'Enter', 'Escape', 'Tab'].includes(
                event.key
            )
        ) {
            onKeyDown(event);
        }
    };

    return (
        <StyledDropdownMenuSearchBox
            role="searchbox"
            onKeyDown={handleContainerKeyDown}
        >
            <TextField
                ref={searchRef}
                id={`dropdown-search-box-${id}`}
                name="dropdown-search-box"
                value={searchValue}
                onChange={(event) => setSearchValue(event.target.value)}
                placeholder={searchPlaceholder}
                aria-label={searchPlaceholder}
                adornments={{
                    start: <Icon name={searchIcon} />,
                }}
            />
        </StyledDropdownMenuSearchBox>
    );
};

export default DropdownSearchBox;
