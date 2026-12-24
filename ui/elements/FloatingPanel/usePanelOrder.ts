import { useCallback, useEffect, useSyncExternalStore } from 'react';

let order: string[] = [];
const listeners = new Set<() => void>();

const setOrder = (next: string[]) => {
    order = next;
    listeners.forEach((listener) => listener());
};

const moveToFront = (id: string) => {
    if (order[order.length - 1] !== id) {
        setOrder([...order.filter((panelId) => panelId !== id), id]);
    }
};

const subscribe = (listener: () => void) => {
    listeners.add(listener);
    return () => {
        listeners.delete(listener);
    };
};

const usePanelOrder = (id: string) => {
    const level = useSyncExternalStore(subscribe, () => order.indexOf(id));
    const isFront = useSyncExternalStore(
        subscribe,
        () => order[order.length - 1] === id
    );
    const bringToFront = useCallback(() => moveToFront(id), [id]);

    useEffect(() => {
        moveToFront(id);
        return () => setOrder(order.filter((panelId) => panelId !== id));
    }, [id]);

    return { level: Math.max(level, 0), isFront, bringToFront };
};

export default usePanelOrder;
