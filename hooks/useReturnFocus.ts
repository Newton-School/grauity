import { RefObject, useEffect, useState } from 'react';

const getActiveElement = () =>
    typeof document === 'undefined'
        ? null
        : (document.activeElement as HTMLElement | null);

const useReturnFocus = (
    containerRef: RefObject<HTMLElement>,
    isEnabled: boolean
) => {
    const [previous] = useState(getActiveElement);

    useEffect(() => {
        if (!isEnabled) {
            return undefined;
        }
        const container = containerRef.current;
        return () => {
            const current = document.activeElement;
            const isFocusLost =
                !current ||
                current === document.body ||
                container?.contains(current);
            if (previous?.isConnected && isFocusLost) {
                previous.focus({ preventScroll: true });
            }
        };
    }, [containerRef, isEnabled]);
};

export default useReturnFocus;
