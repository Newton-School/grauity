import { Placement, VirtualElement } from '@floating-ui/dom';
import React from 'react';

import { type SlotProps } from '../../config';
import { IconValue } from '../Icon';
import { type MenuSlot } from './config';

interface MenuItemBase {
    label: React.ReactNode;
    icon?: IconValue;
    description?: React.ReactNode;
    shortcut?: string | string[];
    suffix?: React.ReactNode;
    isDisabled?: boolean;
}

export interface MenuActionItem extends MenuItemBase {
    type?: 'item';
    isDanger?: boolean;
    onSelect?: () => void;
}

export interface MenuChoiceItem extends MenuItemBase {
    type: 'checkbox' | 'radio';
    isChecked?: boolean;
    onSelect?: () => void;
}

export interface MenuSubmenuItem extends MenuItemBase {
    type: 'submenu';
    items: MenuSubmenuEntry[];
}

export interface MenuDivider {
    type: 'divider';
}

export interface MenuGroup<T> {
    type: 'group';
    label: React.ReactNode;
    items: T[];
}

export type MenuLeafItem = MenuActionItem | MenuChoiceItem;
export type MenuItemType = MenuLeafItem | MenuSubmenuItem;
export type MenuSubmenuEntry =
    | MenuLeafItem
    | MenuDivider
    | MenuGroup<MenuLeafItem>;
export type MenuEntry = MenuItemType | MenuDivider | MenuGroup<MenuItemType>;

export type MenuAnchor = Element | VirtualElement;
export type MenuInitialFocus = 'first' | 'last' | 'menu' | 'none';
export type MenuActivation = 'click' | 'enter' | 'space';

export interface MenuProps
    extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'>,
        SlotProps<MenuSlot> {
    trigger: React.ReactElement;
    items: MenuEntry[];
    isOpen?: boolean;
    defaultOpen?: boolean;
    onToggle?: (isOpen: boolean) => void;
    triggerOn?: 'click' | 'contextmenu';
    placement?: Placement;
    ariaLabel?: string;
    header?: React.ReactNode;
    footer?: React.ReactNode;
    submenuIcon?: IconValue;
    checkIcon?: IconValue;
}

export interface MenuPanelProps {
    entries: MenuEntry[];
    anchor: MenuAnchor;
    placement: Placement;
    offset: number;
    initialFocus: MenuInitialFocus;
    openCount?: number;
    onItemSelect: (item: MenuLeafItem, activation: MenuActivation) => void;
    onClose: () => void;
    onTab: () => void;
    isSubmenu?: boolean;
    header?: React.ReactNode;
    footer?: React.ReactNode;
    submenuIcon: IconValue;
    checkIcon: IconValue;
    menuProps?: React.HTMLAttributes<HTMLDivElement>;
    menuRef?: React.Ref<HTMLDivElement>;
}
