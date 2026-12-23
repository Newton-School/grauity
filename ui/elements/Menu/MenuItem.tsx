import React, { useId } from 'react';

import {
    StyledDropdownMenuOptionContent,
    StyledDropdownMenuOptionDescription,
    StyledDropdownMenuOptionLabel,
} from '../DropdownMenu/DropdownMenu.styles';
import { Icon } from '../Icon';
import { MENU_LABEL_ATTRIBUTE } from './constants';
import { StyledMenuItem, StyledMenuShortcut } from './Menu.styles';
import { MenuActivation, MenuItemType } from './types';

const ROLES = {
    item: 'menuitem',
    submenu: 'menuitem',
    checkbox: 'menuitemcheckbox',
    radio: 'menuitemradio',
};

const CHECKED_COLOR = 'var(--text-emphasis-brand-default, #0673f9)';

interface MenuItemProps {
    item: MenuItemType;
    isExpanded: boolean;
    onActivate: (element: HTMLElement, activation: MenuActivation) => void;
    onHover: (element: HTMLElement) => void;
}

const MenuItem = ({ item, isExpanded, onActivate, onHover }: MenuItemProps) => {
    const id = useId();
    const { type = 'item', label, icon, description, shortcut } = item;
    const isDisabled = !!item.isDisabled;
    const isSubmenu = item.type === 'submenu';
    const isChoice = item.type === 'checkbox' || item.type === 'radio';
    const isChecked = isChoice && !!item.isChecked;
    const isDanger = 'isDanger' in item && !!item.isDanger;
    const checkedColor = isDisabled ? 'currentColor' : CHECKED_COLOR;
    const describedBy = [
        description && `${id}-description`,
        shortcut && `${id}-shortcut`,
    ]
        .filter(Boolean)
        .join(' ');

    const activate = (element: HTMLElement, activation: MenuActivation) => {
        if (!isDisabled) {
            onActivate(element, activation);
        }
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
        const isEnter = event.key === 'Enter';
        const isSpace = event.key === ' ';
        const isOpenKey = isSubmenu && event.key === 'ArrowRight';

        if (isEnter || isSpace || isOpenKey) {
            event.preventDefault();
            event.stopPropagation();
            activate(event.currentTarget, isSpace ? 'space' : 'enter');
        }
    };

    return (
        <StyledMenuItem
            role={ROLES[type]}
            tabIndex={-1}
            aria-labelledby={`${id}-label`}
            aria-describedby={describedBy || undefined}
            aria-checked={isChoice ? isChecked : undefined}
            aria-disabled={isDisabled || undefined}
            aria-haspopup={isSubmenu ? 'menu' : undefined}
            aria-expanded={isSubmenu ? isExpanded : undefined}
            onClick={(event) => activate(event.currentTarget, 'click')}
            onKeyDown={handleKeyDown}
            onMouseMove={(event) => onHover(event.currentTarget)}
            $isDanger={isDanger}
            $isDisabled={isDisabled}
        >
            {icon && <Icon name={icon} size="20" color="currentColor" />}
            <StyledDropdownMenuOptionContent>
                <StyledDropdownMenuOptionLabel
                    id={`${id}-label`}
                    {...{ [MENU_LABEL_ATTRIBUTE]: '' }}
                >
                    {label}
                </StyledDropdownMenuOptionLabel>
                {description && (
                    <StyledDropdownMenuOptionDescription
                        id={`${id}-description`}
                        $disabled={isDisabled}
                    >
                        {description}
                    </StyledDropdownMenuOptionDescription>
                )}
            </StyledDropdownMenuOptionContent>
            {shortcut && (
                <StyledMenuShortcut id={`${id}-shortcut`}>
                    {shortcut}
                </StyledMenuShortcut>
            )}
            {type === 'checkbox' && (
                <Icon
                    name={isChecked ? 'check-square-filled' : 'square'}
                    size="20"
                    color={isChecked ? checkedColor : 'currentColor'}
                />
            )}
            {type === 'radio' && isChecked && (
                <Icon name="check" size="20" color={checkedColor} />
            )}
            {isSubmenu && (
                <Icon name="chevron-right" size="20" color="currentColor" />
            )}
        </StyledMenuItem>
    );
};

export default MenuItem;
