import { AnimatePresence } from 'framer-motion';
import React, { useId, useMemo } from 'react';

import { useEscapeKey } from '../../../../hooks';
import Button, { IconButton } from '../../Button';
import Overlay from '../../Overlay';
import {
    MODAL_ANIMATION_DURATION_SECONDS,
    MODAL_EXIT_ANIMATION_DURATION_SECONDS,
} from '../constants';
import Modal from '../Modal';
import { ConfirmationDialogProps } from '../types';
import { getModalAnimationProps, getShouldRender } from '../utils';

/**
 * A confirmation dialog is a dialog box that asks the user to confirm an action.
 */
const ConfirmationDialog = (props: ConfirmationDialogProps) => {
    const {
        isOpen = true,
        cancelText = 'Cancel',
        confirmText = 'Confirm',
        onCancel = () => {},
        onConfirm = () => {},
        banner = null,
        title = 'Are you sure?',
        description = 'Please confirm your action.',
        body = null,
        cancelButtonVariant = 'primary',
        cancelButtonColor = 'error',
        confirmButtonVariant = 'primary',
        confirmButtonColor = 'success',
        showCloseButton = false,
        hideOnClickAway = false,
        blurBackground = false,
        mobileBottomFullWidth = false,
        animatePresence = 'fade',
        clickEvent = null,
        height = 'auto',
        width = 'auto',
        minHeight = null,
        minWidth = null,
        maxHeight = '95vh',
        maxWidth = '95vw',
        isConfirmLoading = false,
    } = props;

    const modalRef = React.useRef(null);

    useEscapeKey(isOpen, () => {
        if (hideOnClickAway) {
            onCancel();
        }
    });

    const id = useId();

    const motionProps = useMemo(
        () => getModalAnimationProps(animatePresence, clickEvent),
        [animatePresence, clickEvent]
    );

    const shouldRender = useMemo(
        () =>
            getShouldRender({
                isOpen,
                animatePresence,
                clickEvent,
            }),
        [isOpen, animatePresence, clickEvent]
    );

    return (
        <AnimatePresence>
            {shouldRender && (
                <Overlay
                    shouldDisableScroll={shouldRender}
                    onOverlayClick={() => {
                        if (hideOnClickAway) {
                            onCancel();
                        }
                    }}
                    shouldTintOverlay
                    shouldBlurOverlay={blurBackground}
                    shouldCenterContent
                    animationDuration={MODAL_ANIMATION_DURATION_SECONDS}
                    exitAnimationDuration={
                        MODAL_EXIT_ANIMATION_DURATION_SECONDS
                    }
                    shouldTrapFocus
                    shouldReturnFocus
                    data-testid="testid-modalwrapper"
                >
                    <Modal.Modal
                        onClick={(e: React.MouseEvent<HTMLDivElement>) =>
                            e.stopPropagation()
                        }
                        ref={modalRef}
                        aria-labelledby={
                            title ? `modal-title-${id}` : undefined
                        }
                        aria-describedby={
                            description ? `modal-description-${id}` : undefined
                        }
                        aria-modal="true"
                        role="dialog"
                        mobileBottomFullWidth={mobileBottomFullWidth}
                        height={height}
                        width={width}
                        minHeight={minHeight}
                        minWidth={minWidth}
                        maxHeight={maxHeight}
                        maxWidth={maxWidth}
                        {...motionProps}
                    >
                        <Modal.Main>
                            {showCloseButton && (
                                <Modal.Action justifyContent="end">
                                    <IconButton
                                        onClick={onCancel}
                                        variant="tertiary"
                                        color="neutral"
                                        icon="close"
                                        size="small"
                                        ariaLabel="Close"
                                        buttonProps={{ autoFocus: true }}
                                    />
                                </Modal.Action>
                            )}

                            {banner && <Modal.Banner>{banner}</Modal.Banner>}

                            {title && (
                                <Modal.Title id={`modal-title-${id}`}>
                                    {title}
                                </Modal.Title>
                            )}

                            {description && (
                                <Modal.Description
                                    id={`modal-description-${id}`}
                                >
                                    {description}
                                </Modal.Description>
                            )}

                            {body && <Modal.Body>{body}</Modal.Body>}
                        </Modal.Main>

                        <Modal.Action>
                            <Button
                                variant={cancelButtonVariant}
                                color={cancelButtonColor}
                                fullWidth
                                onClick={onCancel}
                                buttonProps={
                                    !showCloseButton && { autoFocus: true }
                                }
                            >
                                {cancelText}
                            </Button>
                            <Button
                                variant={confirmButtonVariant}
                                color={confirmButtonColor}
                                fullWidth
                                onClick={onConfirm}
                                loading={isConfirmLoading}
                            >
                                {confirmText}
                            </Button>
                        </Modal.Action>
                    </Modal.Modal>
                </Overlay>
            )}
        </AnimatePresence>
    );
};

export { type ConfirmationDialogProps };

export default ConfirmationDialog;
