import { AnimatePresence } from 'framer-motion';
import React, { useEffect, useRef, useState } from 'react';

import GrauityLazyMotion from '../../../../common/motion';
import Button from '../../Button';
import Modal from '../Modal';
import {
    StyledModalPaginatedActions,
    StyledModalPagination,
    StyledModalPaginationItem,
} from '../Modal.styles';
import { MultiStepModalProps } from '../types';
import StepTour from './StepTour';

/**
 * A multi-step modal is a modal that has multiple steps.
 */
const MultiStepModal = (props: MultiStepModalProps) => {
    const {
        isOpen = true,
        modalSteps = [],
        showModalStepsPagination = true,
        hideOnClickAway = false,
        blurBackground = false,
        onHide = () => {},
        onClose = () => {},
        onFinalStep = () => {},
        mobileBottomFullWidth = false,
        onStepChange = () => {},
        modalPadding,
        modalBodyMargin = '12px 0 0 0',
        height = 'auto',
        width,
        minHeight = null,
        minWidth = null,
        maxHeight = '95vh',
        maxWidth = '95vw',
        showCloseButton = false,
        modalRef,
        animatePresence = 'fade',
        backButtonText = 'Back',
        showSkipButton = true,
        skipButtonText = 'Skip',
        highlightPadding = 6,
    } = props;

    const [currentStep, setCurrentStep] = useState(0);
    const hasMounted = useRef(false);

    const {
        banner,
        title,
        description,
        body,
        nextButtonText,
        showBackButton,
        buttonVariant,
        buttonColor,
    } = modalSteps[currentStep] || {};

    const isLastStep = currentStep === modalSteps.length - 1;
    const isFirstStep = currentStep === 0;
    const isTour = modalSteps.some(({ target }) => target);

    const handleClose = () => {
        if (typeof onHide === 'function') {
            onHide();
        }
        if (typeof onClose === 'function') {
            onClose();
        }
    };

    const handleBack = () => setCurrentStep(currentStep - 1);

    const handleNext = () => {
        if (isLastStep) {
            onFinalStep();
            handleClose();
        } else {
            setCurrentStep(currentStep + 1);
        }
    };

    useEffect(() => {
        if (isTour && !isOpen) {
            setCurrentStep(0);
        }
    }, [isTour, isOpen]);

    useEffect(() => {
        if (
            hasMounted.current &&
            isOpen &&
            onStepChange &&
            typeof onStepChange === 'function'
        ) {
            onStepChange(currentStep);
        } else {
            hasMounted.current = true;
        }
    }, [currentStep]);

    if (modalSteps.length === 0) {
        return null;
    }

    if (isTour) {
        return (
            <GrauityLazyMotion>
                <AnimatePresence>
                    {isOpen && (
                        <StepTour
                            modalSteps={modalSteps}
                            currentStep={currentStep}
                            onNext={handleNext}
                            onBack={handleBack}
                            onClose={handleClose}
                            showModalStepsPagination={showModalStepsPagination}
                            showSkipButton={showSkipButton}
                            showCloseButton={showCloseButton}
                            hideOnClickAway={hideOnClickAway}
                            skipButtonText={skipButtonText}
                            backButtonText={backButtonText}
                            highlightPadding={highlightPadding}
                            width={width}
                            modalPadding={modalPadding}
                            modalRef={modalRef}
                            animatePresence={animatePresence}
                        />
                    )}
                </AnimatePresence>
            </GrauityLazyMotion>
        );
    }

    return (
        <Modal
            isOpen={isOpen}
            banner={banner}
            title={title}
            description={description}
            body={body}
            hideOnClickAway={hideOnClickAway}
            blurBackground={blurBackground}
            onClose={handleClose}
            mobileBottomFullWidth={mobileBottomFullWidth}
            modalPadding={modalPadding === undefined ? '20px' : modalPadding}
            modalBodyMargin={modalBodyMargin}
            width={width === undefined ? '500px' : width}
            height={height}
            minHeight={minHeight}
            minWidth={minWidth}
            maxHeight={maxHeight}
            maxWidth={maxWidth}
            showCloseButton={showCloseButton}
            action={
                <StyledModalPaginatedActions>
                    {showModalStepsPagination && modalSteps.length > 1 && (
                        <StyledModalPagination>
                            {modalSteps.map((_, index) => (
                                <StyledModalPaginationItem
                                    key={`modal-pagination-item-${index + 1}`}
                                    $active={index === currentStep}
                                    onClick={() => setCurrentStep(index)}
                                />
                            ))}
                        </StyledModalPagination>
                    )}

                    <Modal.Action>
                        {showBackButton && !isFirstStep && (
                            <Button
                                variant="tertiary"
                                color="neutral"
                                onClick={handleBack}
                                icon="arrow-left"
                                iconPosition="left"
                            >
                                {backButtonText}
                            </Button>
                        )}

                        {nextButtonText && (
                            <Button
                                variant={buttonVariant || 'primary'}
                                color={buttonColor || 'neutral'}
                                fullWidth
                                onClick={handleNext}
                                icon={isLastStep ? null : 'arrow-right'}
                                iconPosition="right"
                            >
                                {nextButtonText}
                            </Button>
                        )}
                    </Modal.Action>
                </StyledModalPaginatedActions>
            }
            ref={modalRef}
            animatePresence={animatePresence}
        />
    );
};

MultiStepModal.PaginatedActions = StyledModalPaginatedActions;
MultiStepModal.Pagination = StyledModalPagination;
MultiStepModal.PaginationItem = StyledModalPaginationItem;

export { type MultiStepModalProps };

export default MultiStepModal;
