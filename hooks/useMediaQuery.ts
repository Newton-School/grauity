import { useCallback, useSyncExternalStore } from 'react';

const getMediaQueryList = (query: string) =>
    typeof window.matchMedia === 'function' ? window.matchMedia(query) : null;

const getServerSnapshot = () => false;

const useMediaQuery = (query: string): boolean => {
    const subscribe = useCallback(
        (onChange: () => void) => {
            const mediaQueryList = getMediaQueryList(query);
            mediaQueryList?.addEventListener('change', onChange);
            return () =>
                mediaQueryList?.removeEventListener('change', onChange);
        },
        [query]
    );

    return useSyncExternalStore(
        subscribe,
        () => getMediaQueryList(query)?.matches ?? false,
        getServerSnapshot
    );
};

export default useMediaQuery;
