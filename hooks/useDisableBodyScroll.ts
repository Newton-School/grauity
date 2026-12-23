import { useEffect } from 'react';

let lockCount = 0;
let previousOverflow = '';

const lock = () => {
    if (lockCount === 0) {
        previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
    }
    lockCount += 1;
};

const unlock = () => {
    lockCount = Math.max(0, lockCount - 1);
    if (lockCount === 0) {
        document.body.style.overflow = previousOverflow;
    }
};

/**
 * Hook that makes the body scrollable or not scrollable.
 * Useful for modals, dialogs, etc.
 *
 * @param {boolean} disableBodyScroll - Determines if the body should be scrollable or not. Default is `true`
 */
const useDisableBodyScroll = (disableBodyScroll: boolean = true) => {
    useEffect(() => {
        if (!disableBodyScroll) {
            return undefined;
        }
        lock();
        return unlock;
    }, [disableBodyScroll]);
};

export default useDisableBodyScroll;
