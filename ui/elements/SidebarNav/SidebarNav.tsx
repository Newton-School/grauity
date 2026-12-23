import React, { forwardRef, useId, useMemo } from 'react';

import { renderAnchor } from '../Breadcrumb/utils';
import {
    StyledSidebarNav,
    StyledSidebarNavGroupLabel,
} from './SidebarNav.styles';
import { SidebarNavContext } from './SidebarNavContext';
import SidebarNavList from './SidebarNavList';
import { SidebarNavProps } from './types';

const SidebarNav = forwardRef<HTMLElement, SidebarNavProps>((props, ref) => {
    const {
        groups = [],
        activeItemId,
        isCollapsed = false,
        renderLink = renderAnchor,
        ariaLabel = 'Main',
        ...rest
    } = props;
    const id = useId();
    const contextValue = useMemo(
        () => ({ activeItemId, isCollapsed, renderLink }),
        [activeItemId, isCollapsed, renderLink]
    );

    return (
        <SidebarNavContext.Provider value={contextValue}>
            <StyledSidebarNav
                aria-label={ariaLabel}
                {...rest}
                ref={ref}
                $isCollapsed={isCollapsed}
            >
                {groups.map((group) => {
                    const labelId = `${id}-${group.id}`;
                    const isLabelVisible = !!group.label && !isCollapsed;

                    return (
                        <div key={group.id}>
                            {isLabelVisible && (
                                <StyledSidebarNavGroupLabel id={labelId}>
                                    {group.label}
                                </StyledSidebarNavGroupLabel>
                            )}
                            <SidebarNavList
                                items={group.items}
                                aria-label={
                                    isLabelVisible ? undefined : group.label
                                }
                                aria-labelledby={
                                    isLabelVisible ? labelId : undefined
                                }
                            />
                        </div>
                    );
                })}
            </StyledSidebarNav>
        </SidebarNavContext.Provider>
    );
});

SidebarNav.displayName = 'SidebarNav';

export default SidebarNav;
