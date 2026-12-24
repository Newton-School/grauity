import React, { forwardRef, useRef, useState } from 'react';

import { useMergedRefs } from '../../../hooks';
import Button from '../Button';
import EmptyState from '../EmptyState';
import { IconSlot } from '../Icon';
import Spinner from '../Spinner';
import VisuallyHidden from '../VisuallyHidden';
import { StyledAsyncState, StyledAsyncStateSpinner } from './AsyncState.styles';
import { configureAsyncState, useAsyncStateSlot } from './config';
import { AsyncStateProps, AsyncStateSlot } from './types';
import { getAsyncStatus } from './utils';

const AsyncState = forwardRef<HTMLDivElement, AsyncStateProps>((props, ref) => {
    const {
        children,
        loading = false,
        isRefreshing = false,
        error,
        isEmpty = false,
        onRetry,
        size = 'medium',
        loadingState,
        loadingIcon,
        loadingLabel = 'Loading',
        loadedLabel = 'Content loaded',
        errorState,
        errorIcon,
        errorTitle = 'Something went wrong',
        errorDescription,
        errorActions,
        retryText = 'Try again',
        retryIcon = 'refresh',
        emptyState,
        emptyIcon,
        emptyTitle = 'Nothing here yet',
        emptyDescription,
        emptyActions,
        ...rest
    } = props;
    const slot = useAsyncStateSlot();

    const rootRef = useRef<HTMLDivElement>(null);
    const mergedRef = useMergedRefs(rootRef, ref);
    const status = getAsyncStatus({ loading, isRefreshing, error, isEmpty });
    const [firstStatus] = useState(status);
    const [isAnnounced, setIsAnnounced] = useState(status === 'loading');

    if (!isAnnounced && status !== firstStatus) {
        setIsAnnounced(true);
    }

    const isSmall = size === 'small';
    const messages = {
        loading: loadingLabel,
        error: errorTitle,
        empty: emptyTitle,
        content: loadedLabel,
    };

    const handleRetry = () => {
        rootRef.current?.focus({ preventScroll: true });
        onRetry();
    };

    const renderSlot = (state: AsyncStateSlot, fallback?: React.ReactNode) => {
        if (state === undefined) {
            return fallback;
        }
        return typeof state === 'function'
            ? state({ error, isRefreshing, onRetry: onRetry && handleRetry })
            : state;
    };

    const renderStatus = () => {
        switch (status) {
            case 'loading':
                return (
                    <div aria-hidden="true">
                        {renderSlot(
                            loadingState,
                            <StyledAsyncStateSpinner {...slot('spinner')}>
                                {loadingIcon === undefined ? (
                                    <Spinner
                                        size={isSmall ? 'medium' : 'large'}
                                        label={null}
                                    />
                                ) : (
                                    <IconSlot
                                        icon={loadingIcon}
                                        size={isSmall ? '24' : '40'}
                                        color="var(--text-emphasis-brand-default, #0673f9)"
                                        loading
                                    />
                                )}
                            </StyledAsyncStateSpinner>
                        )}
                    </div>
                );
            case 'error':
                return renderSlot(
                    errorState,
                    <EmptyState
                        variant="error"
                        size={size}
                        icon={errorIcon}
                        title={errorTitle}
                        description={errorDescription}
                        actions={
                            (onRetry || errorActions) && (
                                <>
                                    {onRetry && (
                                        <Button
                                            variant="secondary"
                                            icon={retryIcon}
                                            loading={isRefreshing}
                                            onClick={handleRetry}
                                        >
                                            {retryText}
                                        </Button>
                                    )}
                                    {errorActions}
                                </>
                            )
                        }
                    />
                );
            case 'empty':
                return renderSlot(
                    emptyState,
                    <EmptyState
                        size={size}
                        icon={emptyIcon}
                        title={emptyTitle}
                        description={emptyDescription}
                        actions={emptyActions}
                    />
                );
            default:
                return renderSlot(children);
        }
    };

    return (
        <StyledAsyncState
            {...slot('root')}
            ref={mergedRef}
            tabIndex={-1}
            aria-busy={isRefreshing || undefined}
            $isRefreshing={isRefreshing}
            {...rest}
        >
            {renderStatus()}
            <VisuallyHidden role="status">
                {isAnnounced ? messages[status] : ''}
            </VisuallyHidden>
        </StyledAsyncState>
    );
});

AsyncState.displayName = 'NSAsyncState';

export default configureAsyncState(AsyncState);
