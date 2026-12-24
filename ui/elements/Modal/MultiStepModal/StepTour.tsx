import React, { useEffect, useId, useLayoutEffect, useRef } from 'react';

import { useMergedRefs } from '../../../../hooks';
import { VisuallyHidden } from '../../../foundations';
import Button, { IconButton } from '../../Button';
import Overlay from '../../Overlay';
import { StepTourProps } from '../types';
import {
    StyledTourArrow,
    StyledTourBanner,
    StyledTourCard,
    StyledTourClose,
    StyledTourDescription,
    StyledTourDot,
    StyledTourFooter,
    StyledTourHighlight,
    StyledTourMain,
    StyledTourProgress,
    StyledTourTitle,
} from './StepTour.styles';
import useStepTarget from './useStepTarget';
import { attachTour, centerTour, keepFocusInside } from './utils';

const StepTour = (props: StepTourProps) => {
    const {
        modalSteps,
        currentStep,
        onNext,
        onBack,
        onClose,
        showModalStepsPagination,
        showSkipButton,
        showCloseButton,
        hideOnClickAway,
        skipButtonText,
        backButtonText,
        highlightPadding,
        width = '340px',
        modalPadding = '16px',
        modalRef,
        animatePresence,
    } = props;
    const {
        target,
        placement = 'bottom',
        banner,
        title,
        description,
        body,
        showBackButton = true,
        buttonVariant,
        buttonColor,
        nextButtonText,
    } = modalSteps[currentStep];

    const id = useId();
    const highlightRef = useRef<HTMLDivElement>(null);
    const cardRef = useRef<HTMLDivElement>(null);
    const arrowRef = useRef<HTMLDivElement>(null);
    const nextButtonRef = useRef<HTMLButtonElement>(null);
    const mergedCardRef = useMergedRefs(cardRef, modalRef);
    const targetElement = useStepTarget(target);

    const isCentered = !targetElement;
    const isFirstStep = currentStep === 0;
    const isLastStep = currentStep === modalSteps.length - 1;
    const canLeave = showSkipButton || showCloseButton || hideOnClickAway;

    useLayoutEffect(() => {
        const elements = {
            highlight: highlightRef.current,
            card: cardRef.current,
            arrowElement: arrowRef.current,
        };
        if (!targetElement) {
            centerTour(elements);
            return undefined;
        }
        return attachTour(targetElement, elements, {
            placement,
            padding: highlightPadding,
        });
    }, [currentStep, targetElement, placement, highlightPadding]);

    useEffect(() => {
        const previousElement = document.activeElement as HTMLElement;
        return () => previousElement?.focus?.({ preventScroll: true });
    }, []);

    useEffect(() => {
        nextButtonRef.current?.focus({ preventScroll: true });
    }, [currentStep, isCentered]);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape' && canLeave) {
                onClose();
            }
            if (event.key === 'Tab' && cardRef.current) {
                keepFocusInside(cardRef.current, event);
            }
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [canLeave, onClose]);

    return (
        <Overlay
            shouldDisableScroll
            shouldFocusOnFirstElement={false}
            animationDuration={animatePresence ? 0.2 : 0}
            onOverlayClick={() => {
                if (hideOnClickAway) {
                    onClose();
                }
            }}
        >
            <StyledTourHighlight
                ref={highlightRef}
                data-testid="testid-tour-highlight"
            />
            <StyledTourCard
                key={`${currentStep}-${isCentered}`}
                ref={mergedCardRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby={`${id}-title`}
                aria-describedby={description ? `${id}-description` : undefined}
                data-testid="testid-tour-card"
                $isCentered={isCentered}
                $width={width}
                $padding={modalPadding}
            >
                <StyledTourArrow ref={arrowRef} hidden={isCentered} />
                <StyledTourMain>
                    {banner && <StyledTourBanner>{banner}</StyledTourBanner>}
                    <StyledTourTitle
                        id={`${id}-title`}
                        $hasCloseButton={showCloseButton && !banner}
                    >
                        {title}
                    </StyledTourTitle>
                    {description && (
                        <StyledTourDescription id={`${id}-description`}>
                            {description}
                        </StyledTourDescription>
                    )}
                    {body && (
                        <StyledTourDescription as="div">
                            {body}
                        </StyledTourDescription>
                    )}
                </StyledTourMain>
                <StyledTourFooter>
                    {showModalStepsPagination && modalSteps.length > 1 && (
                        <StyledTourProgress>
                            <VisuallyHidden>
                                {`${currentStep + 1} / ${modalSteps.length}`}
                            </VisuallyHidden>
                            {modalSteps.map((_, index) => (
                                <StyledTourDot
                                    key={`tour-dot-${index + 1}`}
                                    $active={index === currentStep}
                                />
                            ))}
                        </StyledTourProgress>
                    )}
                    {showSkipButton && !isLastStep && (
                        <Button
                            variant="tertiary"
                            color="neutral"
                            size="small"
                            onClick={onClose}
                        >
                            {skipButtonText}
                        </Button>
                    )}
                    {showBackButton && !isFirstStep && (
                        <Button
                            variant="secondary"
                            color="neutral"
                            size="small"
                            onClick={onBack}
                        >
                            {backButtonText}
                        </Button>
                    )}
                    <Button
                        ref={nextButtonRef}
                        variant={buttonVariant || 'primary'}
                        color={buttonColor || 'brand'}
                        size="small"
                        onClick={onNext}
                    >
                        {nextButtonText || (isLastStep ? 'Done' : 'Next')}
                    </Button>
                </StyledTourFooter>
                {showCloseButton && (
                    <StyledTourClose>
                        <IconButton
                            icon="close"
                            iconSize="16"
                            variant="tertiary"
                            color="neutral"
                            size="small"
                            ariaLabel="Close"
                            onClick={onClose}
                        />
                    </StyledTourClose>
                )}
            </StyledTourCard>
        </Overlay>
    );
};

export default StepTour;
