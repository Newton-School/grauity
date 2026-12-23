import { AnimatePresence } from 'framer-motion';
import React, { forwardRef, useId } from 'react';

import GrauityLazyMotion from '../../../common/motion';
import { useEscapeKey } from '../../../hooks';
import { MOTION_TRANSITIONS } from '../../foundations';
import Overlay from '../Overlay';
import OverlayHeader from '../Overlay/OverlayHeader';
import {
    ANIMATION_DURATION_IN_MILLISECONDS,
    EXIT_ANIMATION_DURATION_IN_MILLISECONDS,
} from './constants';
import { StyledDrawer, StyledDrawerContent } from './Drawer.styles';
import { DrawerCloseReason, DrawerProps } from './types';

const Drawer = forwardRef<HTMLDivElement, DrawerProps>((props, ref) => {
    const {
        children,
        isOpen = false,
        onClose = () => {},
        fullScreen = false,
        closeOnBackdropClick = true,
        width = '30%',
        position = 'left',
        className,
        shouldDisableScroll = true,
        shouldFocusOnFirstElement = true,
        styles,
        title,
        showCloseButton = false,
        closeOnEscape = closeOnBackdropClick,
        onCloseWithReason,
        ariaLabel,
    } = props;

    const titleId = useId();
    const hasHeader = !!title || showCloseButton;

    const handleClose = (reason: DrawerCloseReason) => {
        onClose();
        onCloseWithReason?.(reason);
    };

    useEscapeKey(isOpen, () => {
        if (closeOnEscape) {
            handleClose('escape');
        }
    });

    const motionProps = {
        initial: 'hidden',
        animate: 'visible',
        exit: 'exit',
        variants: {
            hidden: { x: position === 'left' ? '-100%' : '100%' },
            visible: { x: '0%', transition: MOTION_TRANSITIONS.drawerEnter },
            exit: {
                x: position === 'left' ? '-100%' : '100%',
                transition: MOTION_TRANSITIONS.drawerExit,
            },
        },
    };

    return (
        <GrauityLazyMotion>
            <AnimatePresence>
                {isOpen && (
                    <Overlay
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
                        exitAnimationDuration={
                            EXIT_ANIMATION_DURATION_IN_MILLISECONDS / 1000
                        }
                        shouldTrapFocus
                        shouldReturnFocus
                        data-testid="testid-drawer-wrapper"
                        className={className}
                    >
                        <StyledDrawer
                            ref={ref}
                            $isOpen={isOpen}
                            $width={width}
                            $fullScreen={fullScreen}
                            $position={position}
                            $isColumn={hasHeader}
                            role="dialog"
                            aria-modal="true"
                            aria-label={ariaLabel}
                            aria-labelledby={
                                title && !ariaLabel ? titleId : undefined
                            }
                            style={styles}
                            {...motionProps}
                        >
                            <OverlayHeader
                                title={title}
                                titleId={titleId}
                                showCloseButton={showCloseButton}
                                onClose={() => handleClose('close-button')}
                            />
                            <StyledDrawerContent>
                                {children}
                            </StyledDrawerContent>
                        </StyledDrawer>
                    </Overlay>
                )}
            </AnimatePresence>
        </GrauityLazyMotion>
    );
});

Drawer.displayName = 'Drawer';

export default Drawer;
