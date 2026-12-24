import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

const getServerSnapshot = () => false;

export const isApplePlatform = (): boolean =>
    typeof navigator !== 'undefined' &&
    /mac|iphone|ipad|ipod/i.test(navigator.platform || navigator.userAgent);

const useIsApplePlatform = (): boolean =>
    useSyncExternalStore(subscribe, isApplePlatform, getServerSnapshot);

export default useIsApplePlatform;
