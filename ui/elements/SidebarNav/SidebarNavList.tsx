import React from 'react';

import { useSidebarNavSlot } from './config';
import { StyledSidebarNavList } from './SidebarNav.styles';
import SidebarNavListItem from './SidebarNavListItem';
import { SidebarNavItem } from './types';

interface SidebarNavListProps extends React.HTMLAttributes<HTMLUListElement> {
    items: SidebarNavItem[];
    depth?: number;
}

const SidebarNavList = ({ items, depth = 0, ...rest }: SidebarNavListProps) => {
    const slot = useSidebarNavSlot();

    return (
        <StyledSidebarNavList role="list" {...rest} {...slot('list', rest)}>
            {items.map((item) => (
                <SidebarNavListItem key={item.id} item={item} depth={depth} />
            ))}
        </StyledSidebarNavList>
    );
};

export default SidebarNavList;
