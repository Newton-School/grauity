import React, { useContext, useId, useState } from 'react';

import { Icon } from '../Icon';
import Tooltip from '../Tooltip';
import VisuallyHidden from '../VisuallyHidden';
import {
    SIDEBAR_NAV_LINK_CLASS,
    StyledSidebarNavBadge,
    StyledSidebarNavChevron,
    StyledSidebarNavDot,
    StyledSidebarNavInitial,
    StyledSidebarNavItem,
    StyledSidebarNavLabel,
    StyledSidebarNavRow,
} from './SidebarNav.styles';
import { SidebarNavContext } from './SidebarNavContext';
import SidebarNavList from './SidebarNavList';
import { SidebarNavItem } from './types';
import { hasActiveItem } from './utils';

interface SidebarNavListItemProps {
    item: SidebarNavItem;
    depth: number;
}

const SidebarNavListItem = ({ item, depth }: SidebarNavListItemProps) => {
    const { label, icon, href, onClick, badge, isDisabled, items } = item;
    const { activeItemId, isCollapsed, renderLink } =
        useContext(SidebarNavContext);
    const listId = useId();
    const isParent = !!items?.length;
    const hasActiveChild = hasActiveItem(items, activeItemId);
    const [isToggledOpen, setIsToggledOpen] = useState<boolean | null>(null);
    const isOpen = isParent && (isToggledOpen ?? hasActiveChild);
    const isCurrent = item.id === activeItemId;
    const hasBadge = badge !== undefined && badge !== '';

    const content = (
        <>
            {icon && <Icon name={icon} size="20" color="currentColor" />}
            {isCollapsed ? (
                <>
                    {!icon && (
                        <StyledSidebarNavInitial aria-hidden="true">
                            {label.charAt(0)}
                        </StyledSidebarNavInitial>
                    )}
                    <VisuallyHidden>
                        {hasBadge ? `${label} ${badge}` : label}
                    </VisuallyHidden>
                    {hasBadge && <StyledSidebarNavDot />}
                </>
            ) : (
                <>
                    <StyledSidebarNavLabel>{label}</StyledSidebarNavLabel>
                    {hasBadge && (
                        <>
                            {' '}
                            <StyledSidebarNavBadge>
                                {badge}
                            </StyledSidebarNavBadge>
                        </>
                    )}
                    {isParent && (
                        <StyledSidebarNavChevron $isOpen={isOpen}>
                            <Icon
                                name="chevron-right"
                                size="16"
                                color="currentColor"
                            />
                        </StyledSidebarNavChevron>
                    )}
                </>
            )}
        </>
    );

    const renderControl = () => {
        if (href && !isParent && isDisabled) {
            return (
                <span
                    role="link"
                    aria-disabled="true"
                    className={SIDEBAR_NAV_LINK_CLASS}
                >
                    {content}
                </span>
            );
        }
        if (href && !isParent) {
            return renderLink({
                href,
                className: SIDEBAR_NAV_LINK_CLASS,
                onClick,
                'aria-current': isCurrent ? 'page' : undefined,
                children: content,
            });
        }
        return (
            <button
                type="button"
                className={SIDEBAR_NAV_LINK_CLASS}
                disabled={isDisabled}
                aria-current={isCurrent ? 'page' : undefined}
                aria-expanded={isParent ? isOpen : undefined}
                aria-controls={isOpen ? listId : undefined}
                onClick={(event) => {
                    onClick?.(event);
                    if (isParent) {
                        setIsToggledOpen(!isOpen);
                    }
                }}
            >
                {content}
            </button>
        );
    };

    return (
        <StyledSidebarNavItem>
            <Tooltip
                content={label}
                placement="right"
                hidden={!isCollapsed}
                isPortaled
            >
                <StyledSidebarNavRow
                    $isActive={isCurrent || (hasActiveChild && !isOpen)}
                    $isCollapsed={isCollapsed}
                    $depth={depth}
                >
                    {renderControl()}
                </StyledSidebarNavRow>
            </Tooltip>
            {isOpen && (
                <SidebarNavList id={listId} items={items} depth={depth + 1} />
            )}
        </StyledSidebarNavItem>
    );
};

export default SidebarNavListItem;
