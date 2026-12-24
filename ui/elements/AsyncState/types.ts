import React from 'react';

import { type SlotProps } from '../../config';
import { EmptyStateSize } from '../EmptyState/types';
import { IconValue } from '../Icon';
import { type AsyncStatePart } from './config';

export type AsyncStatus = 'loading' | 'error' | 'empty' | 'content';

export interface AsyncStateContext {
    error: unknown;
    isRefreshing: boolean;
    onRetry?: () => void;
}

export type AsyncStateSlot =
    | React.ReactNode
    | ((context: AsyncStateContext) => React.ReactNode);

export interface AsyncStateProps
    extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'>,
        SlotProps<AsyncStatePart> {
    children?: AsyncStateSlot;
    loading?: boolean;
    isRefreshing?: boolean;
    error?: unknown;
    isEmpty?: boolean;
    onRetry?: () => void;
    size?: EmptyStateSize;
    loadingState?: AsyncStateSlot;
    loadingIcon?: IconValue;
    loadingLabel?: string;
    loadedLabel?: string;
    errorState?: AsyncStateSlot;
    errorIcon?: IconValue;
    errorTitle?: string;
    errorDescription?: React.ReactNode;
    errorActions?: React.ReactNode;
    retryText?: string;
    retryIcon?: IconValue;
    emptyState?: AsyncStateSlot;
    emptyIcon?: IconValue;
    emptyTitle?: string;
    emptyDescription?: React.ReactNode;
    emptyActions?: React.ReactNode;
}

export interface StyledAsyncStateProps {
    $isRefreshing: boolean;
}
