import React, { useCallback, useEffect, useRef } from 'react';

import { useEscapeKey } from '../../../hooks';
import { isFocusVisible } from '../Tooltip/utils';
import { WARM_DURATION } from './constants';
import { UseHoverCardParams } from './types';

const openCard: { close: (() => void) | null; closedAt: number } = {
    close: null,
    closedAt: 0,
};

const isWarm = () =>
    openCard.close !== null || Date.now() - openCard.closedAt < WARM_DURATION;

const useHoverCard = ({
    trigger,
    cardRef,
    isOpen,
    isDisabled,
    openDelay,
    closeDelay,
    onChange,
    cardProps,
}: UseHoverCardParams) => {
    const timer = useRef<ReturnType<typeof setTimeout>>();
    const saved = useRef({ isOpen, onChange });

    useEffect(() => {
        saved.current = { isOpen, onChange };
    });

    const change = useCallback((next: boolean, delay = 0) => {
        clearTimeout(timer.current);
        const apply = () => {
            if (saved.current.isOpen !== next) {
                saved.current.onChange(next);
            }
        };
        if (delay > 0) {
            timer.current = setTimeout(apply, delay);
        } else {
            apply();
        }
    }, []);

    useEffect(() => () => clearTimeout(timer.current), []);

    useEffect(() => {
        if (!isOpen) {
            return undefined;
        }
        const close = () => change(false);
        openCard.close?.();
        openCard.close = close;
        return () => {
            if (openCard.close === close) {
                openCard.close = null;
                openCard.closedAt = Date.now();
            }
        };
    }, [isOpen, change]);

    useEscapeKey(isOpen, () => change(false));

    useEffect(() => {
        if (isDisabled) {
            change(false);
        }
        if (!trigger || isDisabled) {
            return undefined;
        }
        let isTouch = false;
        let isInside = false;
        let lastPoint: string | null = null;

        const enter = (event: PointerEvent) => {
            const { pointerType, buttons, movementX, movementY } = event;
            const point = `${event.screenX},${event.screenY}`;
            const isStill =
                movementX === 0 &&
                movementY === 0 &&
                (lastPoint === null || lastPoint === point);
            lastPoint = point;
            if (isInside || pointerType === 'touch' || buttons || isStill) {
                return;
            }
            isInside = true;
            change(true, isWarm() ? 0 : openDelay);
        };

        const handlers: Record<string, (event: any) => void> = {
            pointerenter: enter,
            pointermove: enter,
            pointerleave: ({ pointerType }: PointerEvent) => {
                isInside = false;
                lastPoint = null;
                if (pointerType !== 'touch') {
                    change(false, closeDelay);
                }
            },
            pointerdown: ({ pointerType }: PointerEvent) => {
                isTouch = pointerType === 'touch';
                clearTimeout(timer.current);
            },
            click: () => {
                if (isTouch) {
                    change(!saved.current.isOpen);
                }
            },
            focusin: ({ target }: FocusEvent) => {
                if (isFocusVisible(target as Element)) {
                    change(true);
                }
            },
            focusout: () => change(false, closeDelay),
        };

        Object.entries(handlers).forEach(([name, handler]) =>
            trigger.addEventListener(name, handler)
        );
        return () =>
            Object.entries(handlers).forEach(([name, handler]) =>
                trigger.removeEventListener(name, handler)
            );
    }, [trigger, isDisabled, openDelay, closeDelay, change]);

    useEffect(() => {
        if (!isOpen) {
            return undefined;
        }
        const handlePointerDown = ({ target }: Event) => {
            const isInside = [trigger, cardRef.current].some((element) =>
                element?.contains(target as Node)
            );
            if (!isInside) {
                change(false);
            }
        };
        document.addEventListener('pointerdown', handlePointerDown);
        return () =>
            document.removeEventListener('pointerdown', handlePointerDown);
    }, [isOpen, trigger, cardRef, change]);

    return {
        onPointerEnter: (event: React.PointerEvent<HTMLDivElement>) => {
            cardProps.onPointerEnter?.(event);
            change(true);
        },
        onPointerLeave: (event: React.PointerEvent<HTMLDivElement>) => {
            cardProps.onPointerLeave?.(event);
            if (event.pointerType !== 'touch') {
                change(false, closeDelay);
            }
        },
        onFocus: (event: React.FocusEvent<HTMLDivElement>) => {
            cardProps.onFocus?.(event);
            change(true);
        },
        onBlur: (event: React.FocusEvent<HTMLDivElement>) => {
            cardProps.onBlur?.(event);
            change(false, closeDelay);
        },
    };
};

export default useHoverCard;
