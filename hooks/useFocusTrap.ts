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

const CHECKED_RADIO_SELECTOR = 'input[type="radio"]:checked:not(:disabled)';

const isRadio = (element: Element): element is HTMLInputElement =>
    element.matches('input[type="radio"]');

const isSameRadioGroup = (first: Element, second: Element) =>
    isRadio(first) &&
    isRadio(second) &&
    first.name !== '' &&
    first.name === second.name &&
    first.form === second.form;

const isSameTabStop = (first: Element, second: Element) =>
    first === second || isSameRadioGroup(first, second);

const isSkippedRadio = (element: HTMLElement) =>
    isRadio(element) &&
    !element.checked &&
    Array.from(
        (element.getRootNode() as Document).querySelectorAll(
            CHECKED_RADIO_SELECTOR
        )
    ).some((radio) => isSameRadioGroup(radio, element));

export const getFocusableElements = (container: HTMLElement): HTMLElement[] =>
    Array.from(
        container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
    ).filter(
        (element) =>
            element.tabIndex !== -1 &&
            element.getClientRects().length > 0 &&
            !isSkippedRadio(element)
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
            const [edge, next] = event.shiftKey ? [first, last] : [last, first];
            const active = document.activeElement;
            if (
                isSameTabStop(active, edge) ||
                (event.shiftKey && active === container)
            ) {
                event.preventDefault();
                if (!isSameTabStop(active, next)) {
                    next.focus();
                }
            }
        };
        container.addEventListener('keydown', handleKeyDown);
        return () => container.removeEventListener('keydown', handleKeyDown);
    }, [containerRef, isActive]);
};

export default useFocusTrap;
