import { useSyncExternalStore } from 'react';

import { ModalStepTarget } from '../types';

const queryTarget = (selector: string) => {
    try {
        return document.querySelector<HTMLElement>(selector);
    } catch {
        return null;
    }
};

const findTarget = (target?: ModalStepTarget): HTMLElement | null => {
    const element =
        typeof target === 'string' ? queryTarget(target) : target?.current;
    return element?.getClientRects().length ? element : null;
};

const subscribe = (onChange: () => void) => {
    const observer = new MutationObserver(onChange);
    observer.observe(document.body, { childList: true, subtree: true });
    window.addEventListener('resize', onChange);
    return () => {
        observer.disconnect();
        window.removeEventListener('resize', onChange);
    };
};

const useStepTarget = (target?: ModalStepTarget) =>
    useSyncExternalStore(
        subscribe,
        () => findTarget(target),
        () => null
    );

export default useStepTarget;
