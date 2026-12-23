import { AnimatePresence } from 'framer-motion';
import React, {
    cloneElement,
    forwardRef,
    useId,
    useRef,
    useState,
} from 'react';

import GrauityLazyMotion from '../../../common/motion';
import { useControllableState, useMergedRefs } from '../../../hooks';
import { getElementRef } from '../Tooltip/utils';
import { MENU_OFFSET } from './constants';
import MenuContent from './MenuContent';
import {
    MenuActivation,
    MenuAnchor,
    MenuInitialFocus,
    MenuLeafItem,
    MenuProps,
} from './types';
import useMenuTrigger from './useMenuTrigger';

const shouldStayOpen = (item: MenuLeafItem, activation: MenuActivation) =>
    (item.type === 'checkbox' && activation !== 'enter') ||
    (item.type === 'radio' && activation === 'space');

const Menu = forwardRef<HTMLDivElement, MenuProps>((props, ref) => {
    const {
        trigger,
        items,
        isOpen: isOpenProp,
        defaultOpen = false,
        onOpenChange,
        triggerOn = 'click',
        placement = 'bottom-start',
        ariaLabel,
        id,
        ...rest
    } = props;
    const fallbackId = useId();
    const menuId = id ?? fallbackId;
    const isContextMenu = triggerOn === 'contextmenu';
    const [isOpen, setIsOpen] = useControllableState(
        isOpenProp,
        defaultOpen,
        onOpenChange
    );
    const [triggerElement, setTriggerElement] = useState<HTMLElement | null>(
        null
    );
    const [anchor, setAnchor] = useState<MenuAnchor | null>(null);
    const [initialFocus, setInitialFocus] = useState<MenuInitialFocus>('first');
    const previousFocus = useRef<HTMLElement | null>(null);
    const triggerRef = useMergedRefs(
        getElementRef(trigger),
        setTriggerElement as React.RefCallback<HTMLElement>
    );
    const triggerId = triggerElement?.id || `${fallbackId}-trigger`;

    const open = (
        nextInitialFocus: MenuInitialFocus,
        nextAnchor: MenuAnchor | null = null
    ) => {
        previousFocus.current = document.activeElement as HTMLElement | null;
        setInitialFocus(nextInitialFocus);
        setAnchor(nextAnchor);
        setIsOpen(true);
    };

    const close = () => {
        const focusTarget = isContextMenu
            ? previousFocus.current
            : triggerElement;
        focusTarget?.focus({ preventScroll: true });
        setIsOpen(false);
    };

    useMenuTrigger({
        element: triggerElement,
        isContextMenu,
        isOpen,
        menuId,
        triggerId,
        onOpen: open,
        onClose: close,
    });

    const handleItemSelect = (
        item: MenuLeafItem,
        activation: MenuActivation
    ) => {
        if (!shouldStayOpen(item, activation)) {
            close();
        }
        item.onSelect?.();
    };

    return (
        <>
            {cloneElement(trigger, { ref: triggerRef })}
            <GrauityLazyMotion>
                <AnimatePresence>
                    {isOpen && triggerElement && items?.length > 0 && (
                        <MenuContent
                            key="menu"
                            entries={items}
                            anchor={anchor ?? triggerElement}
                            placement={placement}
                            offset={MENU_OFFSET}
                            initialFocus={initialFocus}
                            onItemSelect={handleItemSelect}
                            onClose={close}
                            onTab={close}
                            onClickAway={() => setIsOpen(false)}
                            ignoredElement={
                                isContextMenu ? undefined : triggerElement
                            }
                            menuRef={ref}
                            menuProps={{
                                ...rest,
                                id: menuId,
                                'aria-label': ariaLabel,
                                'aria-labelledby':
                                    ariaLabel || isContextMenu
                                        ? undefined
                                        : triggerId,
                            }}
                        />
                    )}
                </AnimatePresence>
            </GrauityLazyMotion>
        </>
    );
});

Menu.displayName = 'Menu';

export default Menu;
