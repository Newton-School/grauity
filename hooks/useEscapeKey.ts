import { useEffect, useRef } from 'react';

type EscapeLayer = { current: (event: KeyboardEvent) => void };

const layers: EscapeLayer[] = [];

const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && !event.isComposing) {
        layers[layers.length - 1]?.current(event);
    }
};

const useEscapeKey = (
    isActive: boolean,
    onEscape: (event: KeyboardEvent) => void
) => {
    const savedCallback = useRef(onEscape);

    useEffect(() => {
        savedCallback.current = onEscape;
    }, [onEscape]);

    useEffect(() => {
        if (!isActive) {
            return undefined;
        }
        const layer = savedCallback;
        if (layers.length === 0) {
            document.addEventListener('keydown', handleKeyDown);
        }
        layers.push(layer);
        return () => {
            layers.splice(layers.lastIndexOf(layer), 1);
            if (layers.length === 0) {
                document.removeEventListener('keydown', handleKeyDown);
            }
        };
    }, [isActive]);
};

export default useEscapeKey;
