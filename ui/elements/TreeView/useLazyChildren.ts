import { useEffect, useRef, useState } from 'react';

import { TreeViewItem } from './types';

const useLazyChildren = (onLoadChildren?: (item: TreeViewItem) => unknown) => {
    const [failedIds, setFailedIds] = useState<string[]>([]);
    const requestedIds = useRef(new Set<string>());
    const latestOnLoad = useRef(onLoadChildren);

    useEffect(() => {
        latestOnLoad.current = onLoadChildren;
    }, [onLoadChildren]);

    const load = (item: TreeViewItem) => {
        if (requestedIds.current.has(item.id)) {
            return;
        }
        requestedIds.current.add(item.id);
        new Promise((resolve) => {
            resolve(latestOnLoad.current?.(item));
        }).catch(() => {
            requestedIds.current.delete(item.id);
            setFailedIds((ids) => [...ids, item.id]);
        });
    };

    const settle = (id: string) => requestedIds.current.delete(id);

    const clearFailure = (id: string) =>
        setFailedIds((ids) =>
            ids.includes(id) ? ids.filter((other) => other !== id) : ids
        );

    return { failedIds, load, settle, clearFailure };
};

export default useLazyChildren;
