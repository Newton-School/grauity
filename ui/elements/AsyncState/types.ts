import React from 'react';

export type AsyncStatus = 'loading' | 'error' | 'empty' | 'content';

export interface AsyncStateProps
    extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
    children?: React.ReactNode | (() => React.ReactNode);
    isLoading?: boolean;
    isRefreshing?: boolean;
    error?: unknown;
    isEmpty?: boolean;
    onRetry?: () => void;
    skeleton?: React.ReactNode;
    errorState?: React.ReactNode;
    emptyState?: React.ReactNode;
    loadingLabel?: string;
    loadedLabel?: string;
    errorTitle?: string;
    emptyTitle?: string;
}

export interface StyledAsyncStateProps {
    $isRefreshing: boolean;
}
