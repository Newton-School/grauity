import React, { forwardRef, useEffect, useId, useState } from 'react';

import IconSwap from '../IconSwap';
import VisuallyHidden from '../VisuallyHidden';
import { configureHoldButton, useHoldButtonSlot } from './config';
import {
    StyledHoldButton,
    StyledHoldFill,
    StyledHoldLabel,
} from './HoldButton.styles';
import { HoldButtonLabels, HoldButtonProps } from './types';
import useHold from './useHold';
import { joinHandlers } from './utils';

const DEFAULT_LABELS: HoldButtonLabels = {
    description: 'Press and hold',
    confirm: 'Press again to confirm',
    done: 'Done',
};

const ARMED_DURATION = 4000;

const HoldButton = forwardRef<HTMLButtonElement, HoldButtonProps>(
    (props, ref) => {
        const {
            children,
            onConfirm,
            onHoldChange,
            holdDuration = 900,
            icon,
            iconSize = '20',
            doneIcon = 'check',
            doneDuration = 1600,
            labels: labelsProp,
            disabled = false,
            loading = false,
            variant = 'primary',
            color = 'brand',
            onPointerDown,
            onPointerUp,
            onPointerLeave,
            onPointerCancel,
            onContextMenu,
            onKeyDown,
            onKeyUp,
            onBlur,
            'aria-describedby': describedBy,
            ...rest
        } = props;
        const slot = useHoldButtonSlot();

        const descriptionId = useId();
        const labels = { ...DEFAULT_LABELS, ...labelsProp };
        const [isDone, setIsDone] = useState(false);
        const [isArmed, setIsArmed] = useState(false);

        const confirm = () => {
            setIsArmed(false);
            setIsDone(true);
            onConfirm();
        };

        const { isHolding, start, cancel } = useHold({
            duration: holdDuration,
            isDisabled: disabled || loading || isDone,
            onHoldChange,
            onComplete: confirm,
        });

        useEffect(() => {
            if (!isDone) {
                return undefined;
            }
            const timer = setTimeout(() => setIsDone(false), doneDuration);
            return () => clearTimeout(timer);
        }, [isDone, doneDuration]);

        useEffect(() => {
            if (!isArmed) {
                return undefined;
            }
            const timer = setTimeout(() => setIsArmed(false), ARMED_DURATION);
            return () => clearTimeout(timer);
        }, [isArmed]);

        const handleKeyDown = (
            event: React.KeyboardEvent<HTMLButtonElement>
        ) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                if (!event.repeat) {
                    start();
                }
            }
        };

        const handlePointerDown = (
            event: React.PointerEvent<HTMLButtonElement>
        ) => {
            if (event.button === 0) {
                start();
            }
        };

        const handleClick = (event: React.MouseEvent) => {
            const isFromAssistiveTechnology = event.detail === 0;
            if (!isFromAssistiveTechnology || isDone) {
                return;
            }
            if (isArmed) {
                confirm();
            } else {
                setIsArmed(true);
            }
        };

        const getState = () => {
            if (isDone) {
                return 'done';
            }
            return isHolding ? 'holding' : 'idle';
        };
        const state = getState();
        const buttonIcon = isDone ? doneIcon : icon;

        return (
            <>
                <StyledHoldButton
                    {...slot('root')}
                    {...rest}
                    ref={ref}
                    icon={
                        buttonIcon && (
                            <IconSwap icon={buttonIcon} size={iconSize} />
                        )
                    }
                    iconSize={iconSize}
                    disabled={disabled}
                    loading={loading}
                    variant={variant}
                    color={color}
                    data-state={state}
                    aria-describedby={[describedBy, descriptionId]
                        .filter(Boolean)
                        .join(' ')}
                    onClick={handleClick}
                    onPointerDown={joinHandlers(
                        onPointerDown,
                        handlePointerDown
                    )}
                    onPointerUp={joinHandlers(onPointerUp, cancel)}
                    onPointerLeave={joinHandlers(onPointerLeave, cancel)}
                    onPointerCancel={joinHandlers(onPointerCancel, cancel)}
                    onContextMenu={joinHandlers(onContextMenu, (event) =>
                        event.preventDefault()
                    )}
                    onKeyDown={joinHandlers(onKeyDown, handleKeyDown)}
                    onKeyUp={joinHandlers(onKeyUp, cancel)}
                    onBlur={joinHandlers(onBlur, cancel)}
                    $state={state}
                >
                    <StyledHoldFill
                        {...slot('fill')}
                        aria-hidden="true"
                        $state={state}
                        $duration={holdDuration}
                        $isOnColor={
                            variant === 'primary' && color !== 'neutral'
                        }
                    />
                    <StyledHoldLabel {...slot('label')}>
                        <span
                            aria-hidden={isArmed || undefined}
                            data-hidden={isArmed || undefined}
                        >
                            {children}
                        </span>
                        {isArmed && <span>{labels.confirm}</span>}
                    </StyledHoldLabel>
                </StyledHoldButton>
                <VisuallyHidden id={descriptionId}>
                    {labels.description}
                </VisuallyHidden>
                <VisuallyHidden role="status">
                    {isDone ? labels.done : ''}
                    {isArmed ? labels.confirm : ''}
                </VisuallyHidden>
            </>
        );
    }
);

HoldButton.displayName = 'NSHoldButton';

export default configureHoldButton(HoldButton);
