import { useEffect, useMemo, useRef } from 'react';

import { isComposing } from '../ui/helpers';

interface EscapeLayer {
    order: number;
    callback: { current: (event: KeyboardEvent) => void };
}

const layers: EscapeLayer[] = [];

let lastOrder = 0;

const getNextOrder = () => {
    lastOrder += 1;
    return lastOrder;
};

const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && !isComposing(event)) {
        layers[layers.length - 1]?.callback.current(event);
    }
};

const useEscapeKey = (
    isActive: boolean,
    onEscape: (event: KeyboardEvent) => void
) => {
    const callback = useRef(onEscape);
    const order = useMemo(() => (isActive ? getNextOrder() : 0), [isActive]);

    useEffect(() => {
        callback.current = onEscape;
    }, [onEscape]);

    useEffect(() => {
        if (!order) {
            return undefined;
        }
        const layer = { order, callback };
        if (layers.length === 0) {
            document.addEventListener('keydown', handleKeyDown);
        }
        layers.push(layer);
        layers.sort((first, second) => first.order - second.order);
        return () => {
            layers.splice(layers.indexOf(layer), 1);
            if (layers.length === 0) {
                document.removeEventListener('keydown', handleKeyDown);
            }
        };
    }, [order]);
};

export default useEscapeKey;
