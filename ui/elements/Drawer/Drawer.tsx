import { AnimatePresence } from 'framer-motion';
import React, { forwardRef, useId, useRef } from 'react';

import GrauityLazyMotion from '../../../common/motion';
import { useEscapeKey, useMergedRefs } from '../../../hooks';
import { useSwipePanel } from '../../../hooks/useSwipe';
import { withDefaultProps } from '../../config';
import Overlay from '../Overlay';
import OverlayHeader from '../Overlay/OverlayHeader';
import {
    ANIMATION_DURATION_IN_MILLISECONDS,
    DRAWER_CONTENT_RADIUS,
    DRAWER_RADIUS,
    DRAWER_TRANSITION,
} from './constants';
import {
    StyledDrawer,
    StyledDrawerContent,
    StyledDrawerGrip,
    StyledDrawerPill,
} from './Drawer.styles';
import { DrawerCloseReason, DrawerProps } from './types';
import useDrawerResize from './useDrawerResize';

const Drawer = forwardRef<HTMLDivElement, DrawerProps>((props, ref) => {
    const {
        children,
        isOpen = false,
        onClose = () => {},
        fullScreen = false,
        closeOnBackdropClick = true,
        width = '30%',
        height = '50%',
        position = 'left',
        className,
        shouldDisableScroll = true,
        shouldFocusOnFirstElement = true,
        styles,
        title,
        showCloseButton = false,
        closeLabel = 'Close',
        closeOnEscape = closeOnBackdropClick,
        onCloseWithReason,
        ariaLabel,
        isDraggable = false,
        closeThreshold = 0.25,
        isResizable = false,
        showDragHandle = isDraggable || isResizable,
        dragHandle,
        dragHandleLabel = 'Resize drawer',
        minWidth = 240,
        maxWidth = Infinity,
        onWidthChange,
    } = props;

    const titleId = useId();
    const drawerRef = useRef<HTMLDivElement>(null);
    const overlayRef = useRef<HTMLDivElement>(null);
    const mergedRef = useMergedRefs(drawerRef, ref);

    const showHeader = !!title || showCloseButton;
    const isSideways = position === 'left' || position === 'right';
    const canResize = isResizable && isSideways && !fullScreen;
    const isMovable = isDraggable || canResize;

    const handleClose = (reason: DrawerCloseReason) => {
        onClose();
        onCloseWithReason?.(reason);
    };

    useEscapeKey(isOpen, (event) => {
        if (closeOnEscape && !event.defaultPrevented) {
            handleClose('escape');
        }
    });

    const { getExit } = useSwipePanel({
        panelRef: drawerRef,
        surfaceRef: drawerRef,
        backdropRef: overlayRef,
        side: position,
        isOpen,
        isEnabled: isDraggable,
        closeThreshold,
        onClose: () => handleClose('swipe'),
    });

    const { resizedWidth, separatorProps } = useDrawerResize({
        panelRef: drawerRef,
        isEnabled: isOpen && canResize,
        position,
        width,
        minWidth,
        maxWidth,
        onWidthChange,
    });

    const axis = isSideways ? 'x' : 'y';
    const sign = position === 'left' || position === 'top' ? -1 : 1;

    const motionProps = {
        initial: 'hidden',
        animate: 'visible',
        exit: 'exit',
        variants: {
            hidden: { [axis]: `${sign * 100}%` },
            visible: {
                [axis]: '0%',
                transition: DRAWER_TRANSITION,
            },
            exit: () => {
                const { progress, transition } = getExit(DRAWER_TRANSITION);
                return {
                    [axis]: `${sign * 100 * (1 - progress)}%`,
                    transition,
                };
            },
        },
    };

    const radiusMapping = showHeader ? DRAWER_CONTENT_RADIUS : DRAWER_RADIUS;

    const grip = showDragHandle
        ? dragHandle ?? <StyledDrawerPill $isSideways={isSideways} />
        : null;

    return (
        <GrauityLazyMotion>
            <AnimatePresence>
                {isOpen && (
                    <Overlay
                        ref={overlayRef}
                        shouldFocusOnFirstElement={shouldFocusOnFirstElement}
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
                        shouldTrapFocus
                        shouldReturnFocus
                        data-testid="testid-drawer-wrapper"
                        className={className}
                    >
                        <StyledDrawer
                            ref={mergedRef}
                            $isOpen={isOpen}
                            $width={width}
                            $height={height}
                            $fullScreen={fullScreen}
                            $position={position}
                            $isColumn={showHeader}
                            $isMovable={isMovable}
                            role="dialog"
                            aria-modal="true"
                            aria-label={ariaLabel}
                            aria-labelledby={
                                title && !ariaLabel ? titleId : undefined
                            }
                            style={
                                canResize && resizedWidth !== undefined
                                    ? { ...styles, width: resizedWidth }
                                    : styles
                            }
                            {...motionProps}
                        >
                            <OverlayHeader
                                title={title}
                                titleId={titleId}
                                showCloseButton={showCloseButton}
                                closeLabel={closeLabel}
                                onClose={() => handleClose('close-button')}
                            />
                            <StyledDrawerContent
                                $radius={
                                    isMovable && !fullScreen
                                        ? radiusMapping[position]
                                        : undefined
                                }
                            >
                                {children}
                            </StyledDrawerContent>
                            {canResize && (
                                <StyledDrawerGrip
                                    $position={position}
                                    $isSeparator
                                    aria-label={dragHandleLabel}
                                    {...separatorProps}
                                >
                                    {grip}
                                </StyledDrawerGrip>
                            )}
                            {isDraggable && !canResize && grip && (
                                <StyledDrawerGrip
                                    $position={position}
                                    aria-hidden="true"
                                >
                                    {grip}
                                </StyledDrawerGrip>
                            )}
                        </StyledDrawer>
                    </Overlay>
                )}
            </AnimatePresence>
        </GrauityLazyMotion>
    );
});

Drawer.displayName = 'Drawer';

export default withDefaultProps('Drawer', Drawer);
