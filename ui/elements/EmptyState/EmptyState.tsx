import React, { forwardRef, useEffect, useRef, useState } from 'react';

import { useMergedRefs } from '../../../hooks';
import {
    resetPointerTilt,
    trackPointerTilt,
    VisuallyHidden,
} from '../../foundations';
import Button from '../Button';
import { Icon } from '../Icon';
import Typography from '../Typography';
import {
    EMPTY_STATE_SIZE_MAPPING,
    EMPTY_STATE_VARIANT_MAPPING,
} from './constants';
import {
    StyledEmptyState,
    StyledEmptyStateActions,
    StyledEmptyStateText,
} from './EmptyState.styles';
import IconTile from './IconTile';
import Orbit from './Orbit';
import { useEmptyStateSlot, withEmptyStateSlots } from './slots';
import { EmptyStateProps } from './types';

const ANNOUNCED_VARIANTS = ['error', 'loading'];

const EmptyState = forwardRef<HTMLDivElement, EmptyStateProps>((props, ref) => {
    const {
        variant = 'default',
        title,
        description,
        icon = EMPTY_STATE_VARIANT_MAPPING[variant].icon,
        color = EMPTY_STATE_VARIANT_MAPPING[variant].color,
        illustration,
        actions,
        onRetry,
        retryText = 'Try again',
        size = 'medium',
        onPointerMove,
        onPointerLeave,
        ...rest
    } = props;
    const slot = useEmptyStateSlot();
    const rootRef = useRef<HTMLDivElement>(null);
    const mergedRef = useMergedRefs(rootRef, ref);
    const [announcement, setAnnouncement] = useState<React.ReactNode>('');

    const { titleVariant, descriptionVariant, loaderSize } =
        EMPTY_STATE_SIZE_MAPPING[size];
    const isLoading = variant === 'loading';
    const heading = title ?? EMPTY_STATE_VARIANT_MAPPING[variant].title;
    const hasText = !isLoading || title || description;

    useEffect(() => {
        setAnnouncement(ANNOUNCED_VARIANTS.includes(variant) ? heading : '');
    }, [variant, heading]);

    const handleRetry = () => {
        rootRef.current?.focus({ preventScroll: true });
        onRetry();
    };

    const renderIcon = () => {
        if (isLoading && icon === 'loading') {
            return (
                <Icon
                    name="loading"
                    size={loaderSize}
                    color="var(--text-emphasis-brand-default, #0673f9)"
                    loading
                />
            );
        }
        if (!icon) {
            return null;
        }
        return size === 'small' ? (
            <IconTile icon={icon} color={color} isLarge={false} />
        ) : (
            <Orbit color={color}>
                <IconTile icon={icon} color={color} isLarge />
            </Orbit>
        );
    };

    return (
        <StyledEmptyState
            {...slot('root')}
            ref={mergedRef}
            tabIndex={-1}
            aria-busy={isLoading || undefined}
            $size={size}
            {...rest}
            onPointerMove={(event) => {
                onPointerMove?.(event);
                trackPointerTilt(event);
            }}
            onPointerLeave={(event) => {
                onPointerLeave?.(event);
                resetPointerTilt(event);
            }}
        >
            {illustration ?? renderIcon()}
            {hasText && (
                <StyledEmptyStateText {...slot('text')}>
                    <Typography as="p" variant={titleVariant}>
                        {heading}
                    </Typography>
                    {description && (
                        <Typography
                            as="div"
                            variant={descriptionVariant}
                            color="var(--text-emphasis-secondary-default, #5b6271)"
                        >
                            {description}
                        </Typography>
                    )}
                </StyledEmptyStateText>
            )}
            {(onRetry || actions) && !isLoading && (
                <StyledEmptyStateActions {...slot('actions')}>
                    {onRetry && (
                        <Button
                            variant="secondary"
                            icon="refresh"
                            onClick={handleRetry}
                        >
                            {retryText}
                        </Button>
                    )}
                    {actions}
                </StyledEmptyStateActions>
            )}
            <VisuallyHidden role="status">{announcement}</VisuallyHidden>
        </StyledEmptyState>
    );
});

EmptyState.displayName = 'NSEmptyState';

export default withEmptyStateSlots(EmptyState);
