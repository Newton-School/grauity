import { RefObject, useEffect, useState } from 'react';

const PRESSABLE_SELECTOR = 'a[href], button, input, [tabindex]';

interface FocusTarget {
    element: HTMLElement | null;
    fallback?: FocusTarget;
}

const layerTargets = new WeakMap<HTMLElement, FocusTarget>();

const getConnectedTarget = (target?: FocusTarget): FocusTarget | undefined =>
    !target || target.element?.isConnected
        ? target
        : getConnectedTarget(target.fallback);

const getPressedElement = () => {
    const target = window.event?.target;
    return target instanceof Element
        ? target.closest<HTMLElement>(PRESSABLE_SELECTOR)
        : null;
};

const getFocusedElement = () => {
    const focused = document.activeElement as HTMLElement | null;
    const pressed = getPressedElement();
    return pressed && focused?.contains(pressed) ? pressed : focused;
};

const getFocusTarget = (): FocusTarget | undefined => {
    if (typeof document === 'undefined') {
        return undefined;
    }
    const element = getFocusedElement();
    let layer = element;
    while (layer && !layerTargets.has(layer)) {
        layer = layer.parentElement;
    }
    const fallback = layer && {
        element: layer,
        fallback: getConnectedTarget(layerTargets.get(layer)),
    };
    return { element, fallback };
};

const useReturnFocus = (
    containerRef: RefObject<HTMLElement>,
    isEnabled: boolean,
    parentRef?: RefObject<HTMLElement>
) => {
    const [target] = useState(getFocusTarget);

    useEffect(() => {
        if (!isEnabled) {
            return undefined;
        }
        const container = containerRef.current;
        const parent = parentRef?.current;
        const returnTarget = parent
            ? { element: parent, fallback: target }
            : target;
        if (container && returnTarget) {
            layerTargets.set(container, returnTarget);
        }
        return () => {
            const current = document.activeElement;
            const isFocusLost =
                !current ||
                current === document.body ||
                container?.contains(current);
            if (isFocusLost) {
                getConnectedTarget(returnTarget)?.element.focus({
                    preventScroll: true,
                });
            }
        };
    }, [containerRef, isEnabled]);
};

export default useReturnFocus;
