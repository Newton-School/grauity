import React, { forwardRef, useId, useMemo, useRef } from 'react';

import { useMergedRefs } from '../../../hooks';
import { renderAnchor } from '../Breadcrumb/utils';
import { StyledGlide, useGlide } from '../Glide';
import { configureSidebarNav, useSidebarNavSlot } from './config';
import {
    ACTIVE_LINK_SELECTOR,
    StyledSidebarNav,
    StyledSidebarNavFooter,
    StyledSidebarNavGroupHeader,
} from './SidebarNav.styles';
import { SidebarNavContext } from './SidebarNavContext';
import SidebarNavList from './SidebarNavList';
import { SidebarNavProps } from './types';

const SidebarNav = forwardRef<HTMLElement, SidebarNavProps>((props, ref) => {
    const {
        groups = [],
        activeItemId,
        isCollapsed = false,
        variant = 'plain',
        header,
        footer,
        expandIcon = 'chevron-right',
        renderLink = renderAnchor,
        ariaLabel = 'Main',
        ...rest
    } = props;
    const slot = useSidebarNavSlot();

    const id = useId();
    const navRef = useRef<HTMLElement>(null);
    const mergedRef = useMergedRefs(navRef, ref);
    const { glideRef } = useGlide(navRef, { selector: ACTIVE_LINK_SELECTOR });
    const contextValue = useMemo(
        () => ({ activeItemId, isCollapsed, renderLink, expandIcon }),
        [activeItemId, isCollapsed, renderLink, expandIcon]
    );

    return (
        <SidebarNavContext.Provider value={contextValue}>
            <StyledSidebarNav
                {...slot('root')}
                aria-label={ariaLabel}
                {...rest}
                ref={mergedRef}
                $isCollapsed={isCollapsed}
                $variant={variant}
            >
                <StyledGlide ref={glideRef} aria-hidden="true" />
                {header}
                {groups.map((group) => {
                    const labelId = `${id}-${group.id}`;
                    const isLabelVisible = !!group.label && !isCollapsed;

                    return (
                        <div key={group.id}>
                            {isLabelVisible && (
                                <StyledSidebarNavGroupHeader
                                    {...slot('groupHeader')}
                                >
                                    <span id={labelId}>{group.label}</span>
                                    {group.action}
                                </StyledSidebarNavGroupHeader>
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
                {footer && (
                    <StyledSidebarNavFooter {...slot('footer')}>
                        {footer}
                    </StyledSidebarNavFooter>
                )}
            </StyledSidebarNav>
        </SidebarNavContext.Provider>
    );
});

SidebarNav.displayName = 'NSSidebarNav';

export default configureSidebarNav(SidebarNav);
