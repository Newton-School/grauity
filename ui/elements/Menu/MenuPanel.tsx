import React, { useEffect, useId, useRef, useState } from 'react';

import { useEscapeKey, useMergedRefs } from '../../../hooks';
import { MOTION_TRANSITIONS } from '../../foundations';
import { StyledGlide, useGlide } from '../Glide';
import { useMenuSlot } from './config';
import {
    ENABLED_ITEM_SELECTOR,
    POPOVER_SCALE,
    SUBMENU_HOVER_DELAY,
    SUBMENU_OFFSET,
} from './constants';
import {
    StyledMenu,
    StyledMenuDivider,
    StyledMenuFooter,
    StyledMenuGroup,
    StyledMenuGroupLabel,
    StyledMenuHeader,
} from './Menu.styles';
import MenuItem from './MenuItem';
import { MenuInitialFocus, MenuItemType, MenuPanelProps } from './types';
import useMenuPosition from './useMenuPosition';
import useTypeahead from './useTypeahead';
import {
    findTypeaheadMatch,
    getEntryByKey,
    getItemText,
    getMenuItems,
    getNextIndex,
} from './utils';

const MOTION_PROPS = {
    initial: { opacity: 0, scale: POPOVER_SCALE },
    animate: {
        opacity: 1,
        scale: 1,
        transition: MOTION_TRANSITIONS.popoverEnter,
    },
    exit: {
        opacity: 0,
        scale: POPOVER_SCALE,
        pointerEvents: 'none' as const,
        transition: MOTION_TRANSITIONS.popoverExit,
    },
};

interface OpenSubmenu {
    key: string;
    anchor: HTMLElement;
    initialFocus: MenuInitialFocus;
}

const MenuPanel = ({
    entries,
    anchor,
    placement,
    offset,
    initialFocus,
    openCount,
    onItemSelect,
    onClose,
    onTab,
    isSubmenu = false,
    header,
    footer,
    submenuIcon,
    checkIcon,
    menuProps,
    menuRef,
}: MenuPanelProps) => {
    const slot = useMenuSlot();

    const groupId = useId();
    const panelRef = useRef<HTMLDivElement>(null);
    const mergedRef = useMergedRefs(panelRef, menuRef);
    const hoverTimer = useRef<ReturnType<typeof setTimeout>>();
    const hoveredKey = useRef<string | null>(null);
    const [submenu, setSubmenu] = useState<OpenSubmenu | null>(null);
    const addToTypeahead = useTypeahead();

    const { glideRef } = useGlide(panelRef, {
        selector: ENABLED_ITEM_SELECTOR,
        isFollowingPointer: true,
    });

    useMenuPosition(panelRef, anchor, placement, offset);
    useEscapeKey(true, onClose);

    const changeSubmenu = (next: OpenSubmenu | null) => {
        clearTimeout(hoverTimer.current);
        hoveredKey.current = next?.key ?? null;
        setSubmenu(next);
    };

    useEffect(() => {
        changeSubmenu(null);
        const items = getMenuItems(panelRef.current);
        const targets: Record<MenuInitialFocus, HTMLElement | null> = {
            first: items[0],
            last: items[items.length - 1],
            menu: panelRef.current,
            none: null,
        };
        targets[initialFocus]?.focus({ preventScroll: true });
        return () => clearTimeout(hoverTimer.current);
    }, [openCount]);

    const scheduleSubmenu = (next: OpenSubmenu | null) => {
        const nextKey = next?.key ?? null;
        if (nextKey === hoveredKey.current) {
            return;
        }
        clearTimeout(hoverTimer.current);
        hoveredKey.current = nextKey;
        hoverTimer.current = setTimeout(
            () => changeSubmenu(next),
            SUBMENU_HOVER_DELAY
        );
    };

    const keepSubmenuOpen = () => {
        clearTimeout(hoverTimer.current);
        hoveredKey.current = submenu?.key ?? null;
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
        menuProps?.onKeyDown?.(event);
        const { key } = event;
        if (key === 'Escape') {
            return;
        }
        if (key === 'Tab') {
            onTab();
            return;
        }
        event.stopPropagation();

        const items = getMenuItems(panelRef.current);
        const currentIndex = items.indexOf(
            document.activeElement as HTMLElement
        );
        const nextIndex = getNextIndex(key, currentIndex, items.length);
        const isCharacter =
            key.length === 1 &&
            key !== ' ' &&
            !event.ctrlKey &&
            !event.metaKey &&
            !event.altKey;

        if (nextIndex !== null) {
            event.preventDefault();
            changeSubmenu(null);
            items[nextIndex].focus();
        } else if (key === 'ArrowLeft' && isSubmenu) {
            event.preventDefault();
            onClose();
        } else if (isCharacter) {
            const match = findTypeaheadMatch(
                items.map(getItemText),
                addToTypeahead(key),
                currentIndex
            );
            items[match]?.focus();
        }
    };

    const renderItem = (item: MenuItemType, key: string) => {
        const getSubmenu = (
            element: HTMLElement,
            focus: MenuInitialFocus
        ): OpenSubmenu | null =>
            item.type === 'submenu' && !item.isDisabled
                ? { key, anchor: element, initialFocus: focus }
                : null;

        return (
            <MenuItem
                key={key}
                item={item}
                submenuIcon={submenuIcon}
                checkIcon={checkIcon}
                isExpanded={submenu?.key === key}
                onHover={(element) =>
                    scheduleSubmenu(getSubmenu(element, 'none'))
                }
                onActivate={(element, activation) => {
                    if (item.type === 'submenu') {
                        changeSubmenu(
                            getSubmenu(
                                element,
                                activation === 'click' ? 'none' : 'first'
                            )
                        );
                    } else {
                        onItemSelect(item, activation);
                    }
                }}
            />
        );
    };

    const submenuItem = submenu && getEntryByKey(entries, submenu.key);

    return (
        <>
            <StyledMenu
                {...slot('root')}
                role="menu"
                tabIndex={-1}
                {...menuProps}
                {...MOTION_PROPS}
                ref={mergedRef}
                onKeyDown={handleKeyDown}
            >
                <StyledGlide ref={glideRef} aria-hidden="true" />
                {header && (
                    <StyledMenuHeader {...slot('header')}>
                        {header}
                    </StyledMenuHeader>
                )}
                {entries.map((entry, index) => {
                    const key = String(index);
                    if (entry.type === 'divider') {
                        return (
                            <StyledMenuDivider
                                {...slot('divider')}
                                key={key}
                                role="separator"
                            />
                        );
                    }
                    if (entry.type === 'group') {
                        return (
                            <StyledMenuGroup
                                {...slot('group')}
                                key={key}
                                role="group"
                                aria-labelledby={`${groupId}-${key}`}
                            >
                                <StyledMenuGroupLabel
                                    {...slot('groupLabel')}
                                    id={`${groupId}-${key}`}
                                >
                                    {entry.label}
                                </StyledMenuGroupLabel>
                                {entry.items.map((item, itemIndex) =>
                                    renderItem(item, `${key}-${itemIndex}`)
                                )}
                            </StyledMenuGroup>
                        );
                    }
                    return renderItem(entry, key);
                })}
                {footer && (
                    <StyledMenuFooter {...slot('footer')}>
                        {footer}
                    </StyledMenuFooter>
                )}
            </StyledMenu>
            {submenuItem?.type === 'submenu' && (
                <MenuPanel
                    key={`${submenu.key}-${submenu.initialFocus}`}
                    entries={submenuItem.items}
                    anchor={submenu.anchor}
                    placement="right-start"
                    offset={SUBMENU_OFFSET}
                    initialFocus={submenu.initialFocus}
                    submenuIcon={submenuIcon}
                    checkIcon={checkIcon}
                    onItemSelect={onItemSelect}
                    onTab={onTab}
                    onClose={() => {
                        submenu.anchor.focus();
                        changeSubmenu(null);
                    }}
                    isSubmenu
                    menuProps={{
                        'aria-labelledby':
                            submenu.anchor.getAttribute('aria-labelledby'),
                        onMouseEnter: keepSubmenuOpen,
                    }}
                />
            )}
        </>
    );
};

export default MenuPanel;
