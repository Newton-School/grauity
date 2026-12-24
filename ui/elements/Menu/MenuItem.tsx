import React, { useId } from 'react';

import { IconSlot, IconValue } from '../Icon';
import Kbd from '../Kbd';
import { useMenuSlot } from './config';
import { MENU_LABEL_ATTRIBUTE } from './constants';
import {
    StyledMenuCheckbox,
    StyledMenuItem,
    StyledMenuItemContent,
    StyledMenuItemDescription,
    StyledMenuItemLabel,
    StyledMenuItemTrailing,
    StyledMenuShortcut,
} from './Menu.styles';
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
    submenuIcon: IconValue;
    checkIcon: IconValue;
    isExpanded: boolean;
    onActivate: (element: HTMLElement, activation: MenuActivation) => void;
    onHover: (element: HTMLElement) => void;
}

const MenuItem = ({
    item,
    submenuIcon,
    checkIcon,
    isExpanded,
    onActivate,
    onHover,
}: MenuItemProps) => {
    const slot = useMenuSlot();

    const id = useId();
    const { type = 'item', label, icon, description, shortcut, suffix } = item;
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
            {...slot('item')}
            role={ROLES[type]}
            tabIndex={-1}
            aria-labelledby={`${id}-label`}
            aria-describedby={describedBy || undefined}
            aria-checked={isChoice ? isChecked : undefined}
            aria-disabled={isDisabled || undefined}
            data-glide-color={isDanger ? 'error' : undefined}
            aria-haspopup={isSubmenu ? 'menu' : undefined}
            aria-expanded={isSubmenu ? isExpanded : undefined}
            onClick={(event) => activate(event.currentTarget, 'click')}
            onKeyDown={handleKeyDown}
            onMouseMove={(event) => onHover(event.currentTarget)}
            $isDanger={isDanger}
            $isDisabled={isDisabled}
        >
            <IconSlot icon={icon} size="20" color="currentColor" />
            <StyledMenuItemContent {...slot('itemContent')}>
                <StyledMenuItemLabel
                    {...slot('itemLabel')}
                    id={`${id}-label`}
                    {...{ [MENU_LABEL_ATTRIBUTE]: '' }}
                >
                    {label}
                </StyledMenuItemLabel>
                {description && (
                    <StyledMenuItemDescription
                        {...slot('itemDescription')}
                        id={`${id}-description`}
                        $isDisabled={isDisabled}
                    >
                        {description}
                    </StyledMenuItemDescription>
                )}
            </StyledMenuItemContent>
            {suffix}
            {shortcut?.length > 0 && (
                <StyledMenuShortcut {...slot('shortcut')} id={`${id}-shortcut`}>
                    {Array.isArray(shortcut) ? (
                        <Kbd keys={shortcut} size="small" variant="plain" />
                    ) : (
                        shortcut
                    )}
                </StyledMenuShortcut>
            )}
            {type === 'checkbox' && (
                <StyledMenuCheckbox
                    {...slot('checkbox')}
                    $isChecked={isChecked}
                    $isDisabled={isDisabled}
                >
                    {isChecked && (
                        <IconSlot
                            icon={checkIcon}
                            size="12"
                            color="currentColor"
                            isDrawn
                        />
                    )}
                </StyledMenuCheckbox>
            )}
            {type === 'radio' && (
                <StyledMenuItemTrailing {...slot('itemTrailing')}>
                    {isChecked && (
                        <IconSlot
                            icon={checkIcon}
                            size="16"
                            color={checkedColor}
                        />
                    )}
                </StyledMenuItemTrailing>
            )}
            {isSubmenu && (
                <StyledMenuItemTrailing {...slot('itemTrailing')}>
                    <IconSlot
                        icon={submenuIcon}
                        animation="nudge-right"
                        size="16"
                        color="currentColor"
                    />
                </StyledMenuItemTrailing>
            )}
        </StyledMenuItem>
    );
};

export default MenuItem;
