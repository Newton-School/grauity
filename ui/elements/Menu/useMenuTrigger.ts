import { useEffect } from 'react';

import { MenuAnchor, MenuInitialFocus } from './types';

interface UseMenuTriggerProps {
    element: HTMLElement | null;
    isContextMenu: boolean;
    isOpen: boolean;
    menuId: string;
    triggerId: string;
    onOpen: (initialFocus: MenuInitialFocus, anchor?: MenuAnchor) => void;
    onClose: () => void;
}

const getContextMenuAnchor = (event: MouseEvent): MenuAnchor => {
    const { clientX: x, clientY: y } = event;
    if (x === 0 && y === 0) {
        return event.target as Element;
    }
    return {
        getBoundingClientRect: () => ({
            x,
            y,
            top: y,
            bottom: y,
            left: x,
            right: x,
            width: 0,
            height: 0,
        }),
    };
};

const useMenuTrigger = ({
    element,
    isContextMenu,
    isOpen,
    menuId,
    triggerId,
    onOpen,
    onClose,
}: UseMenuTriggerProps) => {
    useEffect(() => {
        if (!element || isContextMenu) {
            return;
        }
        element.setAttribute('id', triggerId);
        element.setAttribute('aria-haspopup', 'menu');
        element.setAttribute('aria-expanded', String(isOpen));
        if (isOpen) {
            element.setAttribute('aria-controls', menuId);
        } else {
            element.removeAttribute('aria-controls');
        }
    }, [element, isContextMenu, isOpen, menuId, triggerId]);

    useEffect(() => {
        if (!element) {
            return undefined;
        }
        const handleContextMenu = (event: MouseEvent) => {
            event.preventDefault();
            onOpen('menu', getContextMenuAnchor(event));
        };
        const isDisabled = () =>
            element.matches(':disabled, [aria-disabled="true"]');
        const handleClick = (event: MouseEvent) => {
            if (isDisabled()) {
                return;
            }
            if (isOpen) {
                onClose();
            } else {
                onOpen(event.detail === 0 ? 'first' : 'menu');
            }
        };
        const handleKeyDown = (event: KeyboardEvent) => {
            const isOpenKey =
                event.key === 'ArrowDown' || event.key === 'ArrowUp';
            if (isOpenKey && !isDisabled()) {
                event.preventDefault();
                onOpen(event.key === 'ArrowDown' ? 'first' : 'last');
            }
        };

        if (isContextMenu) {
            element.addEventListener('contextmenu', handleContextMenu);
            return () =>
                element.removeEventListener('contextmenu', handleContextMenu);
        }
        element.addEventListener('click', handleClick);
        element.addEventListener('keydown', handleKeyDown);
        return () => {
            element.removeEventListener('click', handleClick);
            element.removeEventListener('keydown', handleKeyDown);
        };
    });
};

export default useMenuTrigger;
