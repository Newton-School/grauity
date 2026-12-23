import { RefObject, useEffect } from 'react';

const FOCUSABLE_SELECTOR = [
    'a[href]',
    'button:not([disabled])',
    'input:not([disabled]):not([type="hidden"])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    '[contenteditable="true"]',
    '[tabindex]:not([tabindex="-1"])',
].join(',');

export const getFocusableElements = (container: HTMLElement): HTMLElement[] =>
    Array.from(
        container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
    ).filter(
        (element) =>
            element.tabIndex !== -1 && element.getClientRects().length > 0
    );

const useFocusTrap = (
    containerRef: RefObject<HTMLElement>,
    isActive: boolean
) => {
    useEffect(() => {
        const container = containerRef.current;
        if (!isActive || !container) {
            return undefined;
        }
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key !== 'Tab' || event.defaultPrevented) {
                return;
            }
            const elements = getFocusableElements(container);
            if (elements.length === 0) {
                event.preventDefault();
                return;
            }
            const first = elements[0];
            const last = elements[elements.length - 1];
            const active = document.activeElement;
            if (event.shiftKey && (active === first || active === container)) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && active === last) {
                event.preventDefault();
                first.focus();
            }
        };
        container.addEventListener('keydown', handleKeyDown);
        return () => container.removeEventListener('keydown', handleKeyDown);
    }, [containerRef, isActive]);
};

export default useFocusTrap;
