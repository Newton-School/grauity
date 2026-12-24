import { useEffect, useRef, useState } from 'react';

interface UseHoldOptions {
    duration: number;
    isDisabled: boolean;
    onStart?: () => void;
    onCancel?: () => void;
    onComplete: () => void;
}

const useHold = (options: UseHoldOptions) => {
    const { duration, isDisabled, onStart } = options;
    const latest = useRef(options);
    const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const [isHolding, setIsHolding] = useState(false);

    useEffect(() => {
        latest.current = options;
    });

    const end = () => {
        clearTimeout(timer.current);
        timer.current = null;
        setIsHolding(false);
    };

    const start = () => {
        if (timer.current || isDisabled) {
            return;
        }
        timer.current = setTimeout(() => {
            end();
            latest.current.onComplete();
        }, duration);
        setIsHolding(true);
        onStart?.();
    };

    const cancel = () => {
        if (timer.current) {
            end();
            latest.current.onCancel?.();
        }
    };

    useEffect(() => {
        if (isDisabled) {
            cancel();
        }
    }, [isDisabled]);

    useEffect(() => () => clearTimeout(timer.current), []);

    return { isHolding, start, cancel };
};

export default useHold;
