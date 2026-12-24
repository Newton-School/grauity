import { AnimatePresence } from 'framer-motion';
import React, { useEffect, useRef, useState } from 'react';

import GrauityLazyMotion from '../../../common/motion';
import { useEscapeKey } from '../../../hooks';
import Overlay from '../Overlay';
import { GAP_BETWEEN_TRIGGER_AND_POPOVER } from './constants';
import { StyledPopOverContainer } from './PopOver.styles';
import { PopOverDirection, PopOverOffset, PopOverProps } from './types';

export default function PopOver(props: PopOverProps) {
    const {
        isOpen = false,
        direction = 'bottom',
        triggerRef,
        children,
        autoAdjust = true,
        parentRef,
        minimumOffset = { top: 0, left: 0, right: 0, bottom: 0 },
        shouldCloseOnOutsideClick = true,
        onClose = () => {},
        disableBackgroundScroll = false,
        width,
        height,
        position,
        shouldFocusOnFirstElement = true,
        className = '',
        closeOnEscape = shouldCloseOnOutsideClick,
    } = props;

    const [adjustedOffset, setAdjustedOffset] = useState<PopOverOffset | null>(
        null
    );
    const [firstOffsetSet, setFirstOffsetSet] = useState(false);

    const popOverRef = useRef<HTMLDivElement>(null);

    const calculateOffset = (
        popOverDirection: PopOverDirection
    ): PopOverOffset => {
        const triggerRect = triggerRef.current.getBoundingClientRect();
        const popOverRect = {
            width: popOverRef.current.offsetWidth,
            height: popOverRef.current.offsetHeight,
        };

        if (popOverDirection === 'top') {
            return {
                top:
                    triggerRect.top -
                    popOverRect.height -
                    GAP_BETWEEN_TRIGGER_AND_POPOVER,
                left:
                    triggerRect.left +
                    triggerRect.width / 2 -
                    popOverRect.width / 2,
            };
        }
        if (popOverDirection === 'right') {
            return {
                top:
                    triggerRect.top +
                    triggerRect.height / 2 -
                    popOverRect.height / 2,
                left:
                    triggerRect.left +
                    triggerRect.width +
                    GAP_BETWEEN_TRIGGER_AND_POPOVER,
            };
        }
        if (popOverDirection === 'bottom') {
            return {
                top:
                    triggerRect.top +
                    triggerRect.height +
                    GAP_BETWEEN_TRIGGER_AND_POPOVER,
                left:
                    triggerRect.left +
                    triggerRect.width / 2 -
                    popOverRect.width / 2,
            };
        }
        if (popOverDirection === 'left') {
            return {
                top:
                    triggerRect.top +
                    triggerRect.height / 2 -
                    popOverRect.height / 2,
                left:
                    triggerRect.left -
                    popOverRect.width -
                    GAP_BETWEEN_TRIGGER_AND_POPOVER,
            };
        }
        return {
            top:
                triggerRect.top +
                triggerRect.height +
                GAP_BETWEEN_TRIGGER_AND_POPOVER,
            left:
                triggerRect.left +
                triggerRect.width / 2 -
                popOverRect.width / 2,
        };
    };

    const handlePositionAdjust = (popOverDirection: PopOverDirection) => {
        const viewportRect = {
            top: 0,
            left: 0,
            right: document.documentElement.clientWidth,
            bottom: window.innerHeight,
        };
        const parentRect =
            parentRef?.current?.getBoundingClientRect() ?? viewportRect;
        const { offsetWidth: popOverWidth, offsetHeight: popOverHeight } =
            popOverRef.current;
        const popOverRect = {
            top: adjustedOffset.top,
            left: adjustedOffset.left,
            right: adjustedOffset.left + popOverWidth,
            bottom: adjustedOffset.top + popOverHeight,
            width: popOverWidth,
            height: popOverHeight,
        };
        const triggerRect = triggerRef.current?.getBoundingClientRect();

        const parentTop =
            Math.max(parentRect.top, viewportRect.top) +
            (minimumOffset.top || 0);
        const parentLeft =
            Math.max(parentRect.left, viewportRect.left) +
            (minimumOffset.left || 0);
        const parentRight =
            Math.min(parentRect.right, viewportRect.right) -
            (minimumOffset.right || 0);
        const parentBottom =
            Math.min(parentRect.bottom, viewportRect.bottom) -
            (minimumOffset.bottom || 0);

        let top = adjustedOffset?.top;
        let left = adjustedOffset?.left;

        if (popOverDirection === 'top') {
            if (popOverRect.top < parentTop) {
                top =
                    triggerRect.top +
                    triggerRect.height +
                    GAP_BETWEEN_TRIGGER_AND_POPOVER;
            }
            if (popOverRect.left < parentLeft) {
                left = parentLeft;
            }
            if (popOverRect.right > parentRight) {
                left = parentRight - popOverRect.width;
            }
        }

        if (popOverDirection === 'right') {
            if (popOverRect.right > parentRight) {
                left =
                    triggerRect.left -
                    popOverRect.width -
                    GAP_BETWEEN_TRIGGER_AND_POPOVER;
            }
            if (popOverRect.top < parentTop) {
                top = parentTop;
            }
            if (popOverRect.bottom > parentBottom) {
                top = parentBottom - popOverRect.height;
            }
        }

        if (popOverDirection === 'bottom') {
            if (popOverRect.bottom > parentBottom) {
                top =
                    triggerRect.top -
                    popOverRect.height -
                    GAP_BETWEEN_TRIGGER_AND_POPOVER;
            }
            if (popOverRect.left < parentLeft) {
                left = parentLeft;
            }
            if (popOverRect.right > parentRight) {
                left = parentRight - popOverRect.width;
            }
        }

        if (popOverDirection === 'left') {
            if (popOverRect.left < parentLeft) {
                left = triggerRect.right + GAP_BETWEEN_TRIGGER_AND_POPOVER;
            }
            if (popOverRect.top < parentTop) {
                top = parentTop;
            }
            if (popOverRect.bottom > parentBottom) {
                top = parentBottom - popOverRect.height;
            }
        }

        setAdjustedOffset({
            top: Math.max(parentTop, top),
            left: Math.max(parentLeft, left),
        });
    };

    useEffect(() => {
        setAdjustedOffset(null);
        setFirstOffsetSet(false);
    }, [isOpen]);

    useEffect(() => {
        if (position) {
            setAdjustedOffset(position);
            setFirstOffsetSet(true);
        } else if (
            isOpen &&
            triggerRef &&
            triggerRef.current &&
            !firstOffsetSet
        ) {
            const offset = calculateOffset(direction);
            setAdjustedOffset(offset);
            setFirstOffsetSet(true);
        }
    }, [isOpen, direction, firstOffsetSet]);

    useEffect(() => {
        if (!position && isOpen && autoAdjust && firstOffsetSet) {
            handlePositionAdjust(direction);
        }
        return () => {};
    }, [isOpen, autoAdjust, direction, firstOffsetSet]);

    const handleCloseOnOutsideClick = () => {
        if (shouldCloseOnOutsideClick) {
            onClose();
        }
    };

    useEscapeKey(isOpen, (event) => {
        if (closeOnEscape && !event.defaultPrevented) {
            onClose();
        }
    });

    const leftMotionVariants = {
        hidden: { x: -20 },
        visible: { x: 0 },
        exit: { x: -20 },
    };

    const rightMotionVariants = {
        hidden: { x: 20 },
        visible: { x: 0 },
        exit: { x: 20 },
    };

    const topMotionVariants = {
        hidden: { y: -20 },
        visible: { y: 0 },
        exit: { y: -20 },
    };

    const bottomMotionVariants = {
        hidden: { y: 20 },
        visible: { y: 0 },
        exit: { y: 20 },
    };

    const motionProps = {
        initial: 'hidden',
        animate: 'visible',
        exit: 'exit',
        transition: { duration: 0.3 },
    };

    const getMotionVariants = (initialDirection: PopOverDirection) => {
        if (initialDirection === 'top') {
            return topMotionVariants;
        }
        if (initialDirection === 'right') {
            return rightMotionVariants;
        }
        if (initialDirection === 'bottom') {
            return bottomMotionVariants;
        }
        if (initialDirection === 'left') {
            return leftMotionVariants;
        }
        return {};
    };

    return (
        <GrauityLazyMotion>
            <AnimatePresence>
                {isOpen && (
                    <Overlay
                        shouldFocusOnFirstElement={shouldFocusOnFirstElement}
                        shouldDisableScroll={isOpen && disableBackgroundScroll}
                        onOverlayClick={handleCloseOnOutsideClick}
                        shouldReturnFocus={shouldFocusOnFirstElement}
                        data-testid="testid-pop-over-wrapper"
                    >
                        <StyledPopOverContainer
                            ref={popOverRef}
                            $offset={adjustedOffset}
                            {...motionProps}
                            variants={getMotionVariants(direction)}
                            className={className}
                        >
                            <div
                                style={{
                                    width: width || 'fit-content',
                                    height: height || 'fit-content',
                                }}
                            >
                                {children}
                            </div>
                        </StyledPopOverContainer>
                    </Overlay>
                )}
            </AnimatePresence>
        </GrauityLazyMotion>
    );
}
