import { AsyncStateProps, AsyncStatus } from './types';

export const getAsyncStatus = ({
    loading,
    isRefreshing,
    error,
    isEmpty,
}: Pick<
    AsyncStateProps,
    'loading' | 'isRefreshing' | 'error' | 'isEmpty'
>): AsyncStatus => {
    if (loading && !isRefreshing) {
        return 'loading';
    }
    if (error) {
        return 'error';
    }
    return isEmpty ? 'empty' : 'content';
};
