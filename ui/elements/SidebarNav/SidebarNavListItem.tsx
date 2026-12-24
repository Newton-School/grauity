import React, { useContext, useId, useState } from 'react';

import Chip from '../Chip';
import { IconSlot } from '../Icon';
import Tooltip from '../Tooltip';
import VisuallyHidden from '../VisuallyHidden';
import { useSidebarNavSlot } from './config';
import {
    SIDEBAR_NAV_LINK_CLASS,
    StyledSidebarNavChevron,
    StyledSidebarNavDot,
    StyledSidebarNavInitial,
    StyledSidebarNavItem,
    StyledSidebarNavLabel,
    StyledSidebarNavRow,
    StyledSidebarNavToggle,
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
    const slot = useSidebarNavSlot();

    const {
        label,
        icon,
        href,
        onClick,
        badge,
        badgeColor = 'neutral',
        suffix,
        isDisabled,
        items,
    } = item;
    const { activeItemId, isCollapsed, renderLink, expandIcon } =
        useContext(SidebarNavContext);
    const listId = useId();
    const isParent = !!items?.length;
    const hasActiveChild = hasActiveItem(items, activeItemId);
    const [isToggledOpen, setIsToggledOpen] = useState<boolean | null>(null);
    const isCurrent = item.id === activeItemId;
    const hasToggle = isParent && !!href && !isCollapsed;
    const isOpen =
        isParent &&
        (isToggledOpen ?? (hasActiveChild || (!!href && isCurrent)));
    const isActive = isCurrent || (hasActiveChild && !isOpen);
    const hasBadge = badge !== undefined && badge !== '';

    const toggle = () => setIsToggledOpen(!isOpen);

    const chevron = (
        <StyledSidebarNavChevron {...slot('chevron')} $isOpen={isOpen}>
            <IconSlot icon={expandIcon} size="16" color="currentColor" />
        </StyledSidebarNavChevron>
    );

    const content = (
        <>
            <IconSlot
                icon={icon}
                size="20"
                color="currentColor"
                variant={isActive ? 'duotone' : 'line'}
            />
            {isCollapsed ? (
                <>
                    {!icon && (
                        <StyledSidebarNavInitial
                            {...slot('initial')}
                            aria-hidden="true"
                        >
                            {label.charAt(0)}
                        </StyledSidebarNavInitial>
                    )}
                    <VisuallyHidden>
                        {hasBadge ? `${label} ${badge}` : label}
                    </VisuallyHidden>
                    {hasBadge && (
                        <StyledSidebarNavDot
                            {...slot('dot')}
                            $color={badgeColor}
                        />
                    )}
                </>
            ) : (
                <>
                    <StyledSidebarNavLabel {...slot('label')}>
                        {label}
                    </StyledSidebarNavLabel>
                    {hasBadge && (
                        <>
                            {' '}
                            <Chip
                                {...slot('badge')}
                                as="span"
                                variant={badgeColor}
                            >
                                {badge}
                            </Chip>
                        </>
                    )}
                    {suffix}
                    {isParent && !hasToggle && chevron}
                </>
            )}
        </>
    );

    const renderControl = () => {
        if (href && isDisabled) {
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
        if (href) {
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
                        toggle();
                    }
                }}
            >
                {content}
            </button>
        );
    };

    return (
        <StyledSidebarNavItem {...slot('item')}>
            <Tooltip
                content={label}
                placement="right"
                hidden={!isCollapsed}
                isPortaled
            >
                <StyledSidebarNavRow
                    {...slot('row')}
                    data-active={isActive || undefined}
                    $isActive={isActive}
                    $isCollapsed={isCollapsed}
                    $depth={depth}
                    $hasToggle={hasToggle}
                >
                    {renderControl()}
                    {hasToggle && (
                        <StyledSidebarNavToggle
                            {...slot('toggle')}
                            type="button"
                            aria-label={label}
                            aria-expanded={isOpen}
                            aria-controls={isOpen ? listId : undefined}
                            disabled={isDisabled}
                            onClick={toggle}
                        >
                            {chevron}
                        </StyledSidebarNavToggle>
                    )}
                </StyledSidebarNavRow>
            </Tooltip>
            {isOpen && (
                <SidebarNavList id={listId} items={items} depth={depth + 1} />
            )}
        </StyledSidebarNavItem>
    );
};

export default SidebarNavListItem;
