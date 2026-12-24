import classnames from 'classnames';
import React, { forwardRef, useEffect, useId, useState } from 'react';

import { VisuallyHidden } from '../../foundations';
import { CONFIRMED_TIME, DEFAULT_LABELS, PRESS_AGAIN_TIME } from './constants';
import {
    StyledHoldButton,
    StyledHoldFill,
    StyledHoldText,
    StyledHoldTextLayer,
} from './HoldButton.styles';
import { useHoldButtonSlot, withHoldButtonSlots } from './slots';
import { HoldButtonProps, HoldState } from './types';
import useHold from './useHold';

const isHoldKey = ({ key }: React.KeyboardEvent) =>
    key === 'Enter' || key === ' ';

const isOutside = ({
    currentTarget,
    clientX,
    clientY,
}: React.PointerEvent<HTMLButtonElement>) => {
    const { top, right, bottom, left } = currentTarget.getBoundingClientRect();
    return (
        clientX < left || clientX > right || clientY < top || clientY > bottom
    );
};

const HoldButton = forwardRef<HTMLButtonElement, HoldButtonProps>(
    (props, ref) => {
        const {
            children,
            onConfirm,
            onHoldStart,
            onHoldCancel,
            holdDuration = 1000,
            holdingText,
            labels: labelsProp,
            variant = 'primary',
            color = 'brand',
            disabled = false,
            loading = false,
            onPointerDown,
            onPointerMove,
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
        const labels = { ...DEFAULT_LABELS, ...labelsProp };
        const slot = useHoldButtonSlot();
        const descriptionId = useId();
        const [isConfirmed, setIsConfirmed] = useState(false);
        const [isPressAgain, setIsPressAgain] = useState(false);

        const confirm = () => {
            setIsPressAgain(false);
            setIsConfirmed(true);
            onConfirm();
        };

        const { isHolding, start, cancel } = useHold({
            duration: holdDuration,
            isDisabled: disabled || loading,
            onStart: () => {
                setIsConfirmed(false);
                onHoldStart?.();
            },
            onCancel: onHoldCancel,
            onComplete: confirm,
        });

        useEffect(() => {
            if (!isConfirmed) {
                return undefined;
            }
            const timer = setTimeout(
                () => setIsConfirmed(false),
                CONFIRMED_TIME
            );
            return () => clearTimeout(timer);
        }, [isConfirmed]);

        useEffect(() => {
            if (!isPressAgain) {
                return undefined;
            }
            const timer = setTimeout(
                () => setIsPressAgain(false),
                PRESS_AGAIN_TIME
            );
            return () => clearTimeout(timer);
        }, [isPressAgain]);

        const handleClick = (event: React.MouseEvent) => {
            const isFromAssistiveTechnology = event.detail === 0;
            if (!isFromAssistiveTechnology) {
                return;
            }
            if (isPressAgain) {
                confirm();
            } else {
                setIsPressAgain(true);
            }
        };

        const getState = (): HoldState => {
            if (isHolding) {
                return 'holding';
            }
            return isConfirmed ? 'confirmed' : 'idle';
        };
        const state = getState();
        const hasOtherText = isPressAgain || (isHolding && !!holdingText);

        return (
            <>
                <StyledHoldButton
                    {...slot('root')}
                    {...rest}
                    ref={ref}
                    variant={variant}
                    color={color}
                    disabled={disabled}
                    loading={loading}
                    showAnimationOnClick={false}
                    data-state={state}
                    aria-describedby={classnames(describedBy, descriptionId)}
                    onClick={handleClick}
                    onPointerDown={(event) => {
                        onPointerDown?.(event);
                        if (event.button === 0) {
                            start();
                        }
                    }}
                    onPointerMove={(event) => {
                        onPointerMove?.(event);
                        if (isHolding && isOutside(event)) {
                            cancel();
                        }
                    }}
                    onPointerUp={(event) => {
                        onPointerUp?.(event);
                        cancel();
                    }}
                    onPointerLeave={(event) => {
                        onPointerLeave?.(event);
                        cancel();
                    }}
                    onPointerCancel={(event) => {
                        onPointerCancel?.(event);
                        cancel();
                    }}
                    onContextMenu={(event) => {
                        onContextMenu?.(event);
                        event.preventDefault();
                    }}
                    onKeyDown={(event) => {
                        onKeyDown?.(event);
                        if (isHoldKey(event)) {
                            event.preventDefault();
                            if (!event.repeat) {
                                start();
                            }
                        }
                    }}
                    onKeyUp={(event) => {
                        onKeyUp?.(event);
                        if (isHoldKey(event)) {
                            event.preventDefault();
                            cancel();
                        }
                    }}
                    onBlur={(event) => {
                        onBlur?.(event);
                        cancel();
                    }}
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
                    <StyledHoldText {...slot('text')}>
                        <StyledHoldTextLayer $isVisible={!hasOtherText}>
                            {children}
                        </StyledHoldTextLayer>
                        {holdingText && (
                            <StyledHoldTextLayer
                                aria-hidden="true"
                                $isVisible={isHolding}
                            >
                                {holdingText}
                            </StyledHoldTextLayer>
                        )}
                        {isPressAgain && (
                            <StyledHoldTextLayer
                                aria-hidden="true"
                                $isVisible={!isHolding}
                            >
                                {labels.pressAgain}
                            </StyledHoldTextLayer>
                        )}
                    </StyledHoldText>
                </StyledHoldButton>
                <VisuallyHidden id={descriptionId}>
                    {labels.description}
                </VisuallyHidden>
                <VisuallyHidden role="status">
                    {isPressAgain && labels.pressAgain}
                </VisuallyHidden>
            </>
        );
    }
);

HoldButton.displayName = 'NSHoldButton';

export default withHoldButtonSlots(HoldButton);
