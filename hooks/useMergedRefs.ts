import React, { useCallback } from 'react';

type PossibleRef<T> = React.Ref<T> | undefined;

const useMergedRefs = <T>(...refs: PossibleRef<T>[]): React.RefCallback<T> =>
    useCallback((node: T | null) => {
        refs.forEach((ref) => {
            if (typeof ref === 'function') {
                ref(node);
            } else if (ref) {
                Object.assign(ref, { current: node });
            }
        });
    }, refs);

export default useMergedRefs;
