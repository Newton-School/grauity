import { RefObject, useEffect, useState } from 'react';

interface FocusTarget {
    element: HTMLElement | null;
    fallback?: FocusTarget;
}

const layerTargets = new WeakMap<HTMLElement, FocusTarget>();

const getConnectedTarget = (target?: FocusTarget): FocusTarget | undefined =>
    !target || target.element?.isConnected
        ? target
        : getConnectedTarget(target.fallback);

const getFocusTarget = (): FocusTarget | undefined => {
    if (typeof document === 'undefined') {
        return undefined;
    }
    const element = document.activeElement as HTMLElement | null;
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
    isEnabled: boolean
) => {
    const [target] = useState(getFocusTarget);

    useEffect(() => {
        if (!isEnabled) {
            return undefined;
        }
        const container = containerRef.current;
        if (container && target) {
            layerTargets.set(container, target);
        }
        return () => {
            const current = document.activeElement;
            const isFocusLost =
                !current ||
                current === document.body ||
                container?.contains(current);
            if (isFocusLost) {
                getConnectedTarget(target)?.element.focus({
                    preventScroll: true,
                });
            }
        };
    }, [containerRef, isEnabled]);
};

export default useReturnFocus;
