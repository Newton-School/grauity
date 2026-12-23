import React from 'react';

import { StyledDropdownMenuSubHeader } from '../DropdownMenu.styles';
import { BaseItemSubHeaderProps } from '../types';

interface DropdownMenuSubHeaderProps extends BaseItemSubHeaderProps {
    itemRef: (el: HTMLDivElement) => void;
    onKeyDown: (event: React.KeyboardEvent<HTMLDivElement>) => void;
    onFocus: () => void;
    tabIndex: number;
}

const DropdownMenuSubHeader = (props: DropdownMenuSubHeaderProps) => {
    const { title, itemRef, onKeyDown, onFocus, tabIndex } = props;

    if (!title) {
        return null;
    }

    return (
        <StyledDropdownMenuSubHeader
            ref={itemRef}
            tabIndex={tabIndex}
            aria-label={title}
            onKeyDown={onKeyDown}
            onFocus={onFocus}
        >
            {title}
        </StyledDropdownMenuSubHeader>
    );
};

export default DropdownMenuSubHeader;
