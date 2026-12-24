import { useCallback, useEffect, useRef, useState } from 'react';

interface UseHoldOptions {
    duration: number;
    isDisabled: boolean;
    onHoldChange?: (isHolding: boolean) => void;
    onComplete: () => void;
}

const useHold = (options: UseHoldOptions) => {
    const latest = useRef(options);
    latest.current = options;
    const timer = useRef<ReturnType<typeof setTimeout>>();
    const [isHolding, setIsHolding] = useState(false);
    const isHoldingRef = useRef(false);

    const change = (next: boolean) => {
        isHoldingRef.current = next;
        setIsHolding(next);
        latest.current.onHoldChange?.(next);
    };

    const start = useCallback(() => {
        if (isHoldingRef.current || latest.current.isDisabled) {
            return;
        }
        change(true);
        timer.current = setTimeout(() => {
            change(false);
            latest.current.onComplete();
        }, latest.current.duration);
    }, []);

    const cancel = useCallback(() => {
        clearTimeout(timer.current);
        if (isHoldingRef.current) {
            change(false);
        }
    }, []);

    useEffect(() => {
        if (options.isDisabled) {
            cancel();
        }
    }, [options.isDisabled, cancel]);

    useEffect(() => () => clearTimeout(timer.current), []);

    return { isHolding, start, cancel };
};

export default useHold;
