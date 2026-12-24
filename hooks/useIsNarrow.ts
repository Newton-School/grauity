import { useCallback, useRef, useState } from 'react';

import useMediaQuery from './useMediaQuery';

const useIsNarrow = (maxWidth: number) => {
    const isSmallScreen = useMediaQuery(`(max-width: ${maxWidth}px)`);
    const [isSmallElement, setIsSmallElement] = useState(false);
    const observer = useRef<ResizeObserver | null>(null);

    const ref = useCallback(
        (element: Element | null) => {
            observer.current?.disconnect();
            observer.current = null;
            if (element && typeof ResizeObserver === 'function') {
                observer.current = new ResizeObserver(([entry]) => {
                    const { width } = entry.contentRect;
                    setIsSmallElement(width > 0 && width <= maxWidth);
                });
                observer.current.observe(element);
            }
        },
        [maxWidth]
    );

    return { ref, isNarrow: isSmallScreen || isSmallElement };
};

export default useIsNarrow;
