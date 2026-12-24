import React, { forwardRef } from 'react';

import { useMediaQuery } from '../../../hooks';
import { withDefaultProps } from '../../config';
import { BREAKPOINTS } from '../../foundations';
import BottomSheet from '../BottomSheet';
import Modal from '../Modal/Modal';
import Typography from '../Typography';
import {
    StyledSheetAction,
    StyledSheetBanner,
    StyledSheetBody,
} from './ResponsiveModal.styles';
import { ResponsiveModalProps } from './types';

const ResponsiveModal = forwardRef<HTMLDivElement, ResponsiveModalProps>(
    (props, ref) => {
        const {
            sheetHeight = 'auto',
            breakpoint = 'mobile',
            hideOnClickAway = true,
            ...modalProps
        } = props;

        const isSheet = useMediaQuery(
            `(max-width: ${BREAKPOINTS[breakpoint]}px)`
        );

        if (!isSheet) {
            return (
                <Modal
                    {...modalProps}
                    ref={ref}
                    hideOnClickAway={hideOnClickAway}
                />
            );
        }

        const {
            isOpen,
            banner,
            title,
            description,
            children,
            action,
            onClose,
            onCloseWithReason,
            closeOnEscape,
            showCloseButton = false,
            closeLabel,
            shouldFocusOnFirstElement,
            shouldDisableScroll,
            className,
            ariaLabel,
        } = modalProps;

        return (
            <BottomSheet
                ref={ref}
                isOpen={isOpen}
                title={title}
                ariaLabel={ariaLabel}
                height={sheetHeight}
                onClose={onClose}
                onCloseWithReason={onCloseWithReason}
                closeOnBackdropClick={hideOnClickAway}
                closeOnPullDown={hideOnClickAway}
                closeOnEscape={closeOnEscape ?? hideOnClickAway}
                showCloseButton={showCloseButton}
                closeLabel={closeLabel}
                shouldFocusOnFirstElement={shouldFocusOnFirstElement}
                shouldDisableScroll={shouldDisableScroll}
                className={className}
            >
                <StyledSheetBody>
                    {banner && <StyledSheetBanner>{banner}</StyledSheetBanner>}
                    {description && (
                        <Typography
                            variant="paragraph-md-p2"
                            color="var(--text-emphasis-secondary-default, #5b6271)"
                        >
                            {description}
                        </Typography>
                    )}
                    {children}
                    {action && <StyledSheetAction>{action}</StyledSheetAction>}
                </StyledSheetBody>
            </BottomSheet>
        );
    }
);

ResponsiveModal.displayName = 'NSResponsiveModal';

export default withDefaultProps('ResponsiveModal', ResponsiveModal);
