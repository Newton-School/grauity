import React, { forwardRef, useRef, useState } from 'react';

import { useMergedRefs } from '../../../hooks';
import Button from '../Button';
import EmptyState from '../EmptyState';
import Spinner from '../Spinner';
import VisuallyHidden from '../VisuallyHidden';
import { StyledAsyncState, StyledAsyncStateSpinner } from './AsyncState.styles';
import { AsyncStateProps } from './types';
import { getAsyncStatus } from './utils';

const AsyncState = forwardRef<HTMLDivElement, AsyncStateProps>((props, ref) => {
    const {
        children,
        isLoading = false,
        isRefreshing = false,
        error,
        isEmpty = false,
        onRetry,
        skeleton,
        errorState,
        emptyState,
        loadingLabel = 'Loading',
        loadedLabel = 'Content loaded',
        errorTitle = 'Something went wrong',
        emptyTitle = 'Nothing here yet',
        ...rest
    } = props;

    const rootRef = useRef<HTMLDivElement>(null);
    const mergedRef = useMergedRefs(rootRef, ref);
    const status = getAsyncStatus({ isLoading, isRefreshing, error, isEmpty });
    const [firstStatus] = useState(status);
    const [isAnnounced, setIsAnnounced] = useState(status === 'loading');

    if (!isAnnounced && status !== firstStatus) {
        setIsAnnounced(true);
    }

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

    const renderStatus = () => {
        switch (status) {
            case 'loading':
                return (
                    <div aria-hidden="true">
                        {skeleton ?? (
                            <StyledAsyncStateSpinner>
                                <Spinner size="large" label={null} />
                            </StyledAsyncStateSpinner>
                        )}
                    </div>
                );
            case 'error':
                return (
                    errorState ?? (
                        <EmptyState
                            variant="error"
                            title={errorTitle}
                            actions={
                                onRetry && (
                                    <Button
                                        variant="secondary"
                                        icon="refresh"
                                        loading={isRefreshing}
                                        onClick={handleRetry}
                                    >
                                        Try again
                                    </Button>
                                )
                            }
                        />
                    )
                );
            case 'empty':
                return emptyState ?? <EmptyState title={emptyTitle} />;
            default:
                return typeof children === 'function' ? children() : children;
        }
    };

    return (
        <StyledAsyncState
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

AsyncState.displayName = 'AsyncState';

export default AsyncState;
