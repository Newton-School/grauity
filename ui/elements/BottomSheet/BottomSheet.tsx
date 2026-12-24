import { AnimatePresence } from 'framer-motion';
import React, { forwardRef, useEffect, useId, useRef, useState } from 'react';

import GrauityLazyMotion from '../../../common/motion';
import { useEscapeKey, useMergedRefs, useScrollFocus } from '../../../hooks';
import { getFocusableElements } from '../../../hooks/useFocusTrap';
import {
    useIsomorphicLayoutEffect,
    useSwipePanel,
} from '../../../hooks/useSwipe';
import { withDefaultProps } from '../../config';
import OverlayHeader from '../Overlay/OverlayHeader';
import {
    StyledBottomSheet,
    StyledBottomSheetContent,
    StyledBottomSheetOverlay,
    StyledDragHandle,
    StyledDragHandleContainer,
    StyledSnapHandle,
} from './BottomSheet.styles';
import {
    ANIMATION_DURATION_IN_MILLISECONDS,
    BOTTOM_SHEET_TRANSITION,
    FOCUS_REVEAL_GAP,
    SWIPE_THRESHOLD,
} from './constants';
import { BottomSheetCloseReason, BottomSheetProps } from './types';
import {
    getSheetHeight,
    getSnapOffsets,
    getVisibleHeight,
    sortSnapPoints,
} from './utils';

const BottomSheet = forwardRef<HTMLDivElement, BottomSheetProps>(
    (props, ref) => {
        const {
            children,
            isOpen = false,
            onClose = () => {},
            fullScreen = false,
            closeOnBackdropClick = true,
            height = '50%',
            showDragHandle = true,
            closeOnPullDown = true,
            className,
            isModal = true,
            shouldDisableScroll = isModal,
            shouldFocusOnFirstElement = isModal,
            title,
            showCloseButton = false,
            closeLabel = 'Close',
            closeOnEscape = closeOnBackdropClick,
            onCloseWithReason,
            ariaLabel,
            snapPoints = [],
            activeSnapPoint,
            defaultSnapPoint = snapPoints[0],
            onSnapPointChange,
            isContentDraggable = snapPoints.length > 0,
            closeThreshold = SWIPE_THRESHOLD,
            dragHandle,
            dragHandleLabel = 'Resize',
        } = props;

        const titleId = useId();
        const sheetRef = useRef<HTMLDivElement>(null);
        const overlayRef = useRef<HTMLDivElement>(null);
        const handleRef = useRef<HTMLDivElement>(null);
        const contentRef = useRef<HTMLDivElement>(null);
        const spacerRef = useRef<HTMLDivElement>(null);
        const hiddenHeight = useRef(0);
        const mergedRef = useMergedRefs(sheetRef, ref);
        const contentRefs = useMergedRefs(contentRef, useScrollFocus(!isModal));

        const hasSnapPoints = snapPoints.length > 0;
        const hasHandle = showDragHandle || closeOnPullDown;
        const showHeader = !!title || showCloseButton;
        const isAutoHeight = height === 'auto' && !fullScreen;
        const isColumn = showHeader || isAutoHeight || hasSnapPoints;

        const [internalSnapPoint, setInternalSnapPoint] =
            useState(defaultSnapPoint);

        const getViewport = () =>
            sheetRef.current?.offsetParent?.clientHeight ||
            (typeof window === 'undefined' ? 0 : window.innerHeight);

        const sortedSnapPoints = sortSnapPoints(snapPoints, getViewport());
        const lastIndex = Math.max(sortedSnapPoints.length - 1, 0);
        const currentIndex = sortedSnapPoints.indexOf(
            activeSnapPoint ?? internalSnapPoint
        );
        const snapIndex = currentIndex < 0 ? lastIndex : currentIndex;

        const setSnapIndex = (index: number) => {
            const next = sortedSnapPoints[index];
            if (next === undefined || index === snapIndex) {
                return;
            }
            setInternalSnapPoint(next);
            onSnapPointChange?.(next);
        };

        const handleClose = (reason: BottomSheetCloseReason) => {
            onClose();
            onCloseWithReason?.(reason);
        };

        useEscapeKey(isOpen, (event) => {
            if (closeOnEscape && !event.defaultPrevented) {
                handleClose('escape');
            }
        });

        const getRestOffsets = (size: number) =>
            hasSnapPoints
                ? getSnapOffsets(sortedSnapPoints, getViewport(), size)
                : [0];

        const fitSpacer = () => {
            const content = contentRef.current;
            const spacer = spacerRef.current;
            if (!content || !spacer) {
                return;
            }
            const scrollRoom =
                content.scrollHeight - content.clientHeight - content.scrollTop;
            spacer.style.height = `${Math.max(
                hiddenHeight.current,
                spacer.offsetHeight - scrollRoom
            )}px`;
        };

        const { getExit } = useSwipePanel({
            panelRef: sheetRef,
            surfaceRef: isContentDraggable ? sheetRef : handleRef,
            backdropRef: overlayRef,
            side: 'bottom',
            isOpen,
            isEnabled: closeOnPullDown || hasSnapPoints,
            canClose: closeOnPullDown,
            closeThreshold,
            restIndex: snapIndex,
            restKey: sortedSnapPoints.join(),
            getRestOffsets,
            canSkipScroller: (scroller, direction) =>
                scroller === contentRef.current &&
                direction < 0 &&
                snapIndex > 0 &&
                scroller.scrollTop <= 0,
            onRestChange: setSnapIndex,
            onSettle: (offset) => {
                hiddenHeight.current = offset;
                fitSpacer();
            },
            onClose: () => handleClose('pull-down'),
        });

        useEffect(() => {
            if (!isOpen) {
                setInternalSnapPoint(defaultSnapPoint);
            }
        }, [isOpen]);

        useIsomorphicLayoutEffect(() => {
            const sheet = sheetRef.current;
            if (
                isOpen &&
                hasSnapPoints &&
                shouldFocusOnFirstElement &&
                !sheet?.contains(document.activeElement)
            ) {
                getFocusableElements(sheet)
                    .find((element) => !handleRef.current?.contains(element))
                    ?.focus({ preventScroll: true });
            }
        }, [isOpen]);

        const revealFocus = (event: React.FocusEvent<HTMLElement>) => {
            const sheet = sheetRef.current;
            const bottom =
                event.target.getBoundingClientRect().bottom -
                sheet.getBoundingClientRect().top;
            const overflow =
                bottom - (sheet.offsetHeight - hiddenHeight.current);
            if (hiddenHeight.current && overflow > 0) {
                contentRef.current.scrollTop += overflow + FOCUS_REVEAL_GAP;
            }
        };

        const handleKeyDown = (event: React.KeyboardEvent) => {
            const nextIndex = {
                ArrowUp: snapIndex - 1,
                ArrowDown: snapIndex + 1,
                Home: lastIndex,
                End: 0,
            }[event.key];
            if (nextIndex !== undefined) {
                event.preventDefault();
                setSnapIndex(nextIndex);
            }
        };

        const getEnterPosition = () => {
            if (!hasSnapPoints) {
                return 0;
            }
            const [largest, active] = [0, snapIndex].map((index) =>
                getVisibleHeight(sortedSnapPoints[index], getViewport())
            );
            return `${(active / largest - 1) * 100}%`;
        };

        const motionProps = {
            initial: 'hidden',
            animate: 'visible',
            exit: 'exit',
            variants: {
                hidden: () => ({ y: getEnterPosition() }),
                visible: {
                    y: '-100%',
                    transition: BOTTOM_SHEET_TRANSITION,
                },
                exit: () => {
                    const { progress, transition } = getExit(
                        BOTTOM_SHEET_TRANSITION
                    );
                    return {
                        y: progress ? `${-progress * 100}%` : 0,
                        transition,
                    };
                },
            },
        };

        const handlePill = dragHandle ?? <StyledDragHandle />;

        return (
            <GrauityLazyMotion>
                <AnimatePresence>
                    {isOpen && (
                        <StyledBottomSheetOverlay
                            ref={overlayRef}
                            $isModal={isModal}
                            shouldFocusOnFirstElement={
                                shouldFocusOnFirstElement
                            }
                            shouldDisableScroll={isOpen && shouldDisableScroll}
                            shouldTintOverlay={isModal}
                            onOverlayClick={() => {
                                if (closeOnBackdropClick) {
                                    handleClose('overlay');
                                }
                            }}
                            animationDuration={
                                ANIMATION_DURATION_IN_MILLISECONDS / 1000
                            }
                            shouldTrapFocus={isModal}
                            shouldReturnFocus
                            data-testid="testid-bottomsheet-wrapper"
                            className={className}
                        >
                            <StyledBottomSheet
                                ref={mergedRef}
                                $isOpen={isOpen}
                                $height={
                                    hasSnapPoints
                                        ? getSheetHeight(sortedSnapPoints[0])
                                        : height
                                }
                                $fullScreen={fullScreen}
                                $isColumn={isColumn}
                                $hasSnapPoints={hasSnapPoints}
                                role="dialog"
                                aria-modal={isModal || undefined}
                                aria-label={ariaLabel}
                                aria-labelledby={
                                    title && !ariaLabel ? titleId : undefined
                                }
                                onFocus={
                                    hasSnapPoints ? revealFocus : undefined
                                }
                                {...motionProps}
                            >
                                {hasHandle && (
                                    <StyledDragHandleContainer
                                        ref={handleRef}
                                        $isDraggable={
                                            closeOnPullDown || hasSnapPoints
                                        }
                                        $hasSnapPoints={hasSnapPoints}
                                        $showHeader={showHeader}
                                    >
                                        {hasSnapPoints ? (
                                            <StyledSnapHandle
                                                type="button"
                                                aria-label={dragHandleLabel}
                                                aria-expanded={snapIndex === 0}
                                                onClick={() =>
                                                    setSnapIndex(
                                                        snapIndex > 0
                                                            ? snapIndex - 1
                                                            : lastIndex
                                                    )
                                                }
                                                onKeyDown={handleKeyDown}
                                            >
                                                {handlePill}
                                            </StyledSnapHandle>
                                        ) : (
                                            handlePill
                                        )}
                                    </StyledDragHandleContainer>
                                )}
                                <OverlayHeader
                                    title={title}
                                    titleId={titleId}
                                    showCloseButton={showCloseButton}
                                    closeLabel={closeLabel}
                                    onClose={() => handleClose('close-button')}
                                />
                                <StyledBottomSheetContent
                                    ref={contentRefs}
                                    $height={!hasHandle && '100%'}
                                    $isColumn={isColumn}
                                    $hasSnapPoints={hasSnapPoints}
                                    onScroll={
                                        hasSnapPoints ? fitSpacer : undefined
                                    }
                                >
                                    {children}
                                    {hasSnapPoints && (
                                        <div
                                            ref={spacerRef}
                                            aria-hidden="true"
                                        />
                                    )}
                                </StyledBottomSheetContent>
                            </StyledBottomSheet>
                        </StyledBottomSheetOverlay>
                    )}
                </AnimatePresence>
            </GrauityLazyMotion>
        );
    }
);

BottomSheet.displayName = 'BottomSheet';

export default withDefaultProps('BottomSheet', BottomSheet);
