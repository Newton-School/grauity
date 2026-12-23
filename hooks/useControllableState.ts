import { useCallback, useState } from 'react';

const useControllableState = <T>(
    value: T | undefined,
    defaultValue: T,
    onChange?: (value: T) => void
): [T, (next: T) => void] => {
    const [internalValue, setInternalValue] = useState(defaultValue);
    const isControlled = value !== undefined;

    const setValue = useCallback(
        (next: T) => {
            if (!isControlled) {
                setInternalValue(next);
            }
            onChange?.(next);
        },
        [isControlled, onChange]
    );

    return [isControlled ? value : internalValue, setValue];
};

export default useControllableState;
