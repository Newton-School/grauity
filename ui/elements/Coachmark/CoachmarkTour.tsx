import React, {
    forwardRef,
    useCallback,
    useEffect,
    useId,
    useRef,
    useState,
} from 'react';
import ReactDOM from 'react-dom';

import {
    useControllableState,
    useEscapeKey,
    useFocusTrap,
    useMergedRefs,
    useReturnFocus,
} from '../../../hooks';
import Button, { IconButton } from '../Button';
import IconTile from '../IconTile';
import ThemeScope from '../ThemeScope';
import VisuallyHidden from '../VisuallyHidden';
import {
    StyledArrow,
    StyledCard,
    StyledCardClose,
    StyledCardContent,
    StyledCardFooter,
    StyledCardMain,
    StyledCardMedia,
    StyledCardText,
    StyledCardTitle,
    StyledCoachmarkLayer,
    StyledHighlight,
    StyledProgress,
    StyledProgressDot,
} from './Coachmark.styles';
import { useCoachmarkSlot } from './config';
import { DEFAULT_COACHMARK_LABELS } from './constants';
import { CoachmarkTourProps } from './types';
import {
    attachToTarget,
    findStepIndex,
    getTarget,
    travelToTarget,
} from './utils';

interface CoachmarkView {
    index: number;
    target: HTMLElement;
    hasPrevious: boolean;
}

const isSameView = (current: CoachmarkView | null, next: CoachmarkView) =>
    current?.index === next.index &&
    current.target === next.target &&
    current.hasPrevious === next.hasPrevious;

const CoachmarkTour = forwardRef<HTMLDivElement, CoachmarkTourProps>(
    (props, ref) => {
        const {
            steps,
            onClose,
            activeStep: stepIndexProp,
            defaultActiveStep = 0,
            onStepChange,
            progress = 'dots',
            showOverlay = true,
            showArrow = true,
            showSkipButton = true,
            showCloseButton = false,
            closeIcon = 'close',
            width,
            highlightPadding = 6,
            highlightRadius = 12,
            labels: labelsProp,
            renderFooter,
            iconPosition = 'left',
            iconAlign = 'start',
            ...rest
        } = props;
        const slot = useCoachmarkSlot();

        const labels = { ...DEFAULT_COACHMARK_LABELS, ...labelsProp };
        const id = useId();
        const layerRef = useRef<HTMLDivElement>(null);
        const highlightRef = useRef<HTMLDivElement>(null);
        const cardRef = useRef<HTMLDivElement>(null);
        const arrowRef = useRef<HTMLDivElement>(null);
        const nextButtonRef = useRef<HTMLButtonElement>(null);
        const mergedCardRef = useMergedRefs(cardRef, ref);
        const [view, setView] = useState<CoachmarkView | null>(null);
        const [activeStep, setStepIndex] = useControllableState(
            stepIndexProp,
            defaultActiveStep,
            onStepChange
        );

        const step = steps[view?.index];
        const isVisible = Boolean(step);
        const isLast = view?.index === steps.length - 1;

        useEffect(() => {
            const target = getTarget(steps[activeStep]);
            const previousIndex = findStepIndex(steps, activeStep - 1, -1);
            if (target) {
                const nextView = {
                    index: activeStep,
                    target,
                    hasPrevious: previousIndex !== -1,
                };
                setView((current) =>
                    isSameView(current, nextView) ? current : nextView
                );
                return;
            }
            const nextIndex = findStepIndex(steps, activeStep + 1, 1);
            const fallbackIndex = nextIndex === -1 ? previousIndex : nextIndex;
            if (fallbackIndex === -1) {
                onClose('unavailable');
            } else {
                setStepIndex(fallbackIndex);
            }
        }, [steps, activeStep]);

        useEffect(() => {
            if (!view || !cardRef.current) {
                return undefined;
            }
            view.target.scrollIntoView?.({
                block: 'center',
                inline: 'nearest',
            });
            travelToTarget(
                view.target,
                highlightRef.current,
                step?.highlightPadding ?? highlightPadding
            );
            const focusTarget =
                nextButtonRef.current ??
                cardRef.current.querySelector<HTMLElement>('button, a[href]') ??
                layerRef.current;
            focusTarget?.focus({ preventScroll: true });
            return attachToTarget(
                view.target,
                highlightRef.current,
                cardRef.current,
                arrowRef.current,
                step?.placement ?? 'bottom',
                step?.highlightPadding ?? highlightPadding
            );
        }, [view]);

        const handleSkip = useCallback(() => onClose('skipped'), [onClose]);

        useReturnFocus(layerRef, true);
        useFocusTrap(layerRef, isVisible);
        useEscapeKey(isVisible, handleSkip);

        const handleBack = () => {
            const previousIndex = findStepIndex(steps, activeStep - 1, -1);
            if (previousIndex !== -1) {
                setStepIndex(previousIndex);
            }
        };

        const handleNext = () => {
            const nextIndex = findStepIndex(steps, activeStep + 1, 1);
            if (nextIndex === -1) {
                onClose('finished');
            } else {
                setStepIndex(nextIndex);
            }
        };

        if (!step) {
            return null;
        }

        const titleId = `${id}-title`;
        const contentId = `${id}-content`;
        const stepNumber = view.index + 1;
        const progressLabel = labels.getProgress(stepNumber, steps.length);

        const getDotState = (index: number) => {
            if (index === view.index) {
                return 'current';
            }
            return index < view.index ? 'done' : 'next';
        };

        const defaultFooter = (
            <StyledCardFooter {...slot('footer')}>
                <StyledProgress {...slot('progress')}>
                    {progress === 'text' && progressLabel}
                    {progress === 'dots' && (
                        <>
                            <VisuallyHidden>{progressLabel}</VisuallyHidden>
                            {steps
                                .map((_, index) => `dot-${index}`)
                                .map((key, index) => (
                                    <StyledProgressDot
                                        {...slot('progressDot')}
                                        key={key}
                                        $state={getDotState(index)}
                                    />
                                ))}
                        </>
                    )}
                </StyledProgress>
                {showSkipButton && !isLast && (
                    <Button
                        variant="tertiary"
                        color="neutral"
                        size="small"
                        onClick={handleSkip}
                    >
                        {labels.skip}
                    </Button>
                )}
                {view.hasPrevious && (
                    <Button
                        variant="secondary"
                        color="neutral"
                        size="small"
                        onClick={handleBack}
                    >
                        {labels.back}
                    </Button>
                )}
                <Button ref={nextButtonRef} size="small" onClick={handleNext}>
                    {step.nextButtonText ??
                        (isLast ? labels.done : labels.next)}
                </Button>
            </StyledCardFooter>
        );

        return ReactDOM.createPortal(
            <ThemeScope>
                <StyledCoachmarkLayer
                    {...slot('layer')}
                    ref={layerRef}
                    tabIndex={-1}
                >
                    <StyledHighlight
                        {...slot('highlight', {
                            style: {
                                borderRadius:
                                    step.highlightRadius ?? highlightRadius,
                            },
                        })}
                        ref={highlightRef}
                        data-testid="testid-coachmark-highlight"
                        $showOverlay={showOverlay}
                    />
                    <StyledCard
                        {...slot('root')}
                        {...rest}
                        key={view.index}
                        ref={mergedCardRef}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby={step.title ? titleId : contentId}
                        aria-describedby={step.title ? contentId : undefined}
                        $width={width}
                    >
                        <StyledArrow
                            {...slot('arrow')}
                            ref={arrowRef}
                            hidden={!showArrow}
                        />
                        {step.media && (
                            <StyledCardMedia {...slot('media')}>
                                {step.media}
                            </StyledCardMedia>
                        )}
                        <StyledCardMain
                            {...slot('main')}
                            $iconPosition={iconPosition}
                            $iconAlign={iconAlign}
                        >
                            {step.icon && (
                                <IconTile
                                    icon={step.icon}
                                    color={step.color ?? 'brand'}
                                />
                            )}
                            <StyledCardText {...slot('text')}>
                                {step.title && (
                                    <StyledCardTitle
                                        {...slot('title')}
                                        id={titleId}
                                    >
                                        {step.title}
                                    </StyledCardTitle>
                                )}
                                <StyledCardContent
                                    {...slot('content')}
                                    id={contentId}
                                    $hasTitle={Boolean(step.title)}
                                >
                                    {step.content}
                                </StyledCardContent>
                            </StyledCardText>
                            {showCloseButton && (
                                <StyledCardClose {...slot('close')}>
                                    <IconButton
                                        icon={closeIcon}
                                        iconSize="16"
                                        variant="tertiary"
                                        color="neutral"
                                        size="small"
                                        ariaLabel={labels.close}
                                        onClick={handleSkip}
                                    />
                                </StyledCardClose>
                            )}
                        </StyledCardMain>
                        {renderFooter
                            ? renderFooter({
                                activeStep: view.index,
                                stepCount: steps.length,
                                isFirst: !view.hasPrevious,
                                isLast,
                                next: handleNext,
                                back: handleBack,
                                skip: handleSkip,
                            })
                            : defaultFooter}
                    </StyledCard>
                </StyledCoachmarkLayer>
            </ThemeScope>,
            document.body
        );
    }
);

CoachmarkTour.displayName = 'CoachmarkTour';

export default CoachmarkTour;
