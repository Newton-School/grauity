import { AsyncStateProps, AsyncStatus } from './types';

export const getAsyncStatus = ({
    isLoading,
    isRefreshing,
    error,
    isEmpty,
}: Pick<
    AsyncStateProps,
    'isLoading' | 'isRefreshing' | 'error' | 'isEmpty'
>): AsyncStatus => {
    if (isLoading && !isRefreshing) {
        return 'loading';
    }
    if (error) {
        return 'error';
    }
    return isEmpty ? 'empty' : 'content';
};
