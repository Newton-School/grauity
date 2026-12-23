import { AnimatePresence } from 'framer-motion';
import React, { forwardRef, useId, useState } from 'react';

import GrauityLazyMotion from '../../../common/motion';
import { useEscapeKey } from '../../../hooks';
import { MOTION_TRANSITIONS } from '../../foundations';
import Overlay from '../Overlay';
import OverlayHeader from '../Overlay/OverlayHeader';
import {
    StyledBottomSheet,
    StyledBottomSheetContent,
    StyledDragHandle,
    StyledDragHandleContainer,
} from './BottomSheet.styles';
import {
    ANIMATION_DURATION_IN_MILLISECONDS,
    EXIT_ANIMATION_DURATION_IN_MILLISECONDS,
    SWIPE_THRESHOLD,
} from './constants';
import { BottomSheetCloseReason, BottomSheetProps } from './types';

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
            shouldDisableScroll = true,
            shouldFocusOnFirstElement = true,
            title,
            showCloseButton = false,
            closeOnEscape = closeOnBackdropClick,
            onCloseWithReason,
            ariaLabel,
        } = props;

        const titleId = useId();
        const hasHeader = !!title || showCloseButton;
        const isAutoHeight = height === 'auto' && !fullScreen;

        const [startY, setStartY] = useState<number | null>(null);
        const [translateY, setTranslateY] = useState(0);

        const handleClose = (reason: BottomSheetCloseReason) => {
            setTranslateY(0);
            onClose();
            onCloseWithReason?.(reason);
        };

        useEscapeKey(isOpen, () => {
            if (closeOnEscape) {
                handleClose('escape');
            }
        });

        const handleTouchStart = (e: React.TouchEvent) => {
            if (!closeOnPullDown) {
                return;
            }
            setStartY(e.touches[0].clientY);
        };

        const handleTouchMove = (e: React.TouchEvent) => {
            if (!closeOnPullDown) {
                return;
            }
            const translate = e.touches[0].clientY - startY;
            window.requestAnimationFrame(() => {
                setTranslateY(translate >= 0 ? translate : 0);
            });
        };

        const handleTouchEnd = () => {
            if (!closeOnPullDown) {
                return;
            }
            if (startY !== null) {
                if (translateY > SWIPE_THRESHOLD) {
                    handleClose('pull-down');
                } else {
                    setTranslateY(0);
                }
            }
            setStartY(null);
        };

        const motionProps = {
            initial: 'hidden',
            animate: 'visible',
            exit: 'exit',
            variants: {
                hidden: { y: 0 },
                visible: {
                    y: '-100%',
                    transition: MOTION_TRANSITIONS.drawerEnter,
                },
                exit: { y: 0, transition: MOTION_TRANSITIONS.drawerExit },
            },
        };

        return (
            <GrauityLazyMotion>
                <AnimatePresence>
                    {isOpen && (
                        <Overlay
                            shouldFocusOnFirstElement={
                                shouldFocusOnFirstElement
                            }
                            shouldDisableScroll={isOpen && shouldDisableScroll}
                            shouldTintOverlay
                            onOverlayClick={() => {
                                if (closeOnBackdropClick) {
                                    handleClose('overlay');
                                }
                            }}
                            animationDuration={
                                ANIMATION_DURATION_IN_MILLISECONDS / 1000
                            }
                            exitAnimationDuration={
                                EXIT_ANIMATION_DURATION_IN_MILLISECONDS / 1000
                            }
                            shouldTrapFocus
                            shouldReturnFocus
                            data-testid="testid-bottomsheet-wrapper"
                            className={className}
                        >
                            <StyledBottomSheet
                                ref={ref}
                                $isOpen={isOpen}
                                $height={height}
                                $fullScreen={fullScreen}
                                $translateY={translateY}
                                $isColumn={hasHeader || isAutoHeight}
                                role="dialog"
                                aria-modal="true"
                                aria-label={ariaLabel}
                                aria-labelledby={
                                    title && !ariaLabel ? titleId : undefined
                                }
                                {...motionProps}
                            >
                                {(showDragHandle || closeOnPullDown) && (
                                    <StyledDragHandleContainer
                                        onTouchStart={handleTouchStart}
                                        onTouchMove={handleTouchMove}
                                        onTouchEnd={handleTouchEnd}
                                    >
                                        <StyledDragHandle />
                                    </StyledDragHandleContainer>
                                )}
                                <OverlayHeader
                                    title={title}
                                    titleId={titleId}
                                    showCloseButton={showCloseButton}
                                    onClose={() => handleClose('close-button')}
                                />
                                <StyledBottomSheetContent
                                    $height={
                                        !(showDragHandle || closeOnPullDown) &&
                                        '100%'
                                    }
                                >
                                    {children}
                                </StyledBottomSheetContent>
                            </StyledBottomSheet>
                        </Overlay>
                    )}
                </AnimatePresence>
            </GrauityLazyMotion>
        );
    }
);

export default BottomSheet;
