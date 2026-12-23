import React, { forwardRef, useEffect, useRef } from 'react';
import ReactDOM from 'react-dom';

import GrauityLazyMotion from '../../../common/motion';
import {
    useDisableBodyScroll,
    useFocusTrap,
    useReturnFocus,
} from '../../../hooks';
import ThemeScope from '../ThemeScope';
import {
    StyledOverlay,
    StyledOverlayContent,
    StyledOverlayContentChildren,
} from './Overlay.styles';
import { OverlayProps } from './types';

const Overlay = forwardRef<HTMLDivElement, OverlayProps>((props, ref) => {
    const {
        children,
        onOverlayClick = () => {},
        shouldDisableScroll = false,
        shouldTintOverlay = false,
        shouldBlurOverlay = false,
        overlayColor = 'var(--alpha-overlay, #16191dcc)',
        shouldCenterContent = false,
        animationDuration = 0.5,
        className,
        position = { top: 0, left: 0 },
        exitAnimationDuration = animationDuration,
        shouldFocusOnFirstElement = true,
        shouldTrapFocus = false,
        shouldReturnFocus = false,
        style = {},
        ...rest
    } = props;

    const childrenRef = useRef<HTMLDivElement>(null);

    useDisableBodyScroll(shouldDisableScroll);
    useReturnFocus(childrenRef, shouldReturnFocus);
    useFocusTrap(childrenRef, shouldTrapFocus);

    useEffect(() => {
        const hasFocusInside = childrenRef.current?.contains(
            document.activeElement
        );
        if (
            shouldFocusOnFirstElement &&
            childrenRef.current &&
            !hasFocusInside
        ) {
            const firstFocusableElement = childrenRef.current.querySelector(
                'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
            ) as HTMLElement;

            if (firstFocusableElement) {
                firstFocusableElement.focus();
            } else if (shouldTrapFocus) {
                childrenRef.current.focus();
            }
        }
    }, []);

    const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (
            childrenRef.current &&
            childrenRef.current.contains(e.target as Node)
        ) {
            return;
        }
        if (e.currentTarget.contains(e.target as Node)) {
            onOverlayClick();
        }
        e.stopPropagation();
    };

    const motionProps = {
        initial: 'hidden',
        animate: 'visible',
        exit: 'exit',
        variants: {
            hidden: { opacity: 0 },
            visible: {
                opacity: 1,
                transition: { duration: animationDuration },
            },
            exit: {
                opacity: 0,
                transition: { duration: exitAnimationDuration },
            },
        },
    };

    if (typeof document === 'undefined') {
        return null;
    }

    return ReactDOM.createPortal(
        <GrauityLazyMotion>
            <StyledOverlay
                ref={ref}
                onClick={handleOverlayClick}
                $shouldTintOverlay={shouldTintOverlay}
                $shouldBlurOverlay={shouldBlurOverlay}
                $overlayColor={overlayColor}
                className={className}
                data-testid="testid-overlay"
                {...rest}
                {...motionProps}
            >
                <ThemeScope
                    as={StyledOverlayContent}
                    $top={position.top}
                    $left={position.left}
                    $bottom={position.bottom}
                    $shouldCenterContent={shouldCenterContent}
                    style={style}
                >
                    <StyledOverlayContentChildren
                        ref={childrenRef}
                        tabIndex={shouldTrapFocus ? -1 : undefined}
                    >
                        {children}
                    </StyledOverlayContentChildren>
                </ThemeScope>
            </StyledOverlay>
        </GrauityLazyMotion>,
        document.body
    );
});

export default Overlay;
