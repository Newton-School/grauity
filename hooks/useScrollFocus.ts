import { useCallback, useRef } from 'react';

import { getFocusableElements } from './useFocusTrap';

const ownTabStops = new WeakSet<HTMLElement>();

const canScroll = (element: HTMLElement) =>
    element.scrollHeight > element.clientHeight ||
    element.scrollWidth > element.clientWidth;

const useScrollFocus = (isEnabled = true) => {
    const cleanUp = useRef<() => void>();

    return useCallback(
        (element: HTMLElement | null) => {
            cleanUp.current?.();
            cleanUp.current = undefined;

            if (
                !element ||
                !isEnabled ||
                typeof ResizeObserver !== 'function' ||
                (element.hasAttribute('tabindex') && !ownTabStops.has(element))
            ) {
                return;
            }

            const update = () => {
                if (
                    canScroll(element) &&
                    getFocusableElements(element).length === 0
                ) {
                    ownTabStops.add(element);
                    element.setAttribute('tabindex', '0');
                } else if (element !== document.activeElement) {
                    element.removeAttribute('tabindex');
                }
            };
            const sizes = new ResizeObserver(update);
            const observeSizes = () => {
                sizes.disconnect();
                [element, ...Array.from(element.children)].forEach((node) =>
                    sizes.observe(node)
                );
            };
            const nodes = new MutationObserver(observeSizes);
            nodes.observe(element, { childList: true });
            observeSizes();

            cleanUp.current = () => {
                sizes.disconnect();
                nodes.disconnect();
            };
        },
        [isEnabled]
    );
};

export default useScrollFocus;
