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
import Button from '../Button';
import ThemeScope from '../ThemeScope';
import {
    StyledArrow,
    StyledCard,
    StyledCardContent,
    StyledCardFooter,
    StyledCardTitle,
    StyledCoachmarkLayer,
    StyledHighlight,
    StyledProgress,
} from './Coachmark.styles';
import { CoachmarkTourProps } from './types';
import { attachToTarget, findStepIndex, getTarget } from './utils';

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
            stepIndex: stepIndexProp,
            defaultStepIndex = 0,
            onStepChange,
            ...rest
        } = props;

        const id = useId();
        const layerRef = useRef<HTMLDivElement>(null);
        const highlightRef = useRef<HTMLDivElement>(null);
        const cardRef = useRef<HTMLDivElement>(null);
        const arrowRef = useRef<HTMLDivElement>(null);
        const nextButtonRef = useRef<HTMLButtonElement>(null);
        const mergedCardRef = useMergedRefs(cardRef, ref);
        const [view, setView] = useState<CoachmarkView | null>(null);
        const [stepIndex, setStepIndex] = useControllableState(
            stepIndexProp,
            defaultStepIndex,
            onStepChange
        );

        const step = steps[view?.index];
        const isVisible = Boolean(step);
        const isLast = view?.index === steps.length - 1;

        useEffect(() => {
            const target = getTarget(steps[stepIndex]);
            const previousIndex = findStepIndex(steps, stepIndex - 1, -1);
            if (target) {
                const nextView = {
                    index: stepIndex,
                    target,
                    hasPrevious: previousIndex !== -1,
                };
                setView((current) =>
                    isSameView(current, nextView) ? current : nextView
                );
                return;
            }
            const nextIndex = findStepIndex(steps, stepIndex + 1, 1);
            const fallbackIndex = nextIndex === -1 ? previousIndex : nextIndex;
            if (fallbackIndex === -1) {
                onClose('unavailable');
            } else {
                setStepIndex(fallbackIndex);
            }
        }, [steps, stepIndex]);

        useEffect(() => {
            if (!view || !cardRef.current) {
                return undefined;
            }
            view.target.scrollIntoView?.({
                block: 'center',
                inline: 'nearest',
            });
            nextButtonRef.current?.focus({ preventScroll: true });
            return attachToTarget(
                view.target,
                highlightRef.current,
                cardRef.current,
                arrowRef.current,
                step?.placement ?? 'bottom'
            );
        }, [view]);

        const handleSkip = useCallback(() => onClose('skipped'), [onClose]);

        useReturnFocus(layerRef, true);
        useFocusTrap(layerRef, isVisible);
        useEscapeKey(isVisible, handleSkip);

        const handleBack = () => {
            const previousIndex = findStepIndex(steps, stepIndex - 1, -1);
            if (previousIndex !== -1) {
                setStepIndex(previousIndex);
            }
        };

        const handleNext = () => {
            const nextIndex = findStepIndex(steps, stepIndex + 1, 1);
            if (nextIndex === -1) {
                onClose('finished');
            } else {
                setStepIndex(nextIndex);
            }
        };

        if (!step) {
            return null;
        }

        return ReactDOM.createPortal(
            <ThemeScope>
                <StyledCoachmarkLayer ref={layerRef} tabIndex={-1}>
                    <StyledHighlight
                        ref={highlightRef}
                        data-testid="testid-coachmark-highlight"
                    />
                    <StyledCard
                        {...rest}
                        key={view.index}
                        ref={mergedCardRef}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby={
                            step.title ? `${id}-title` : `${id}-content`
                        }
                        aria-describedby={
                            step.title ? `${id}-content` : undefined
                        }
                    >
                        <StyledArrow ref={arrowRef} />
                        {step.title && (
                            <StyledCardTitle id={`${id}-title`}>
                                {step.title}
                            </StyledCardTitle>
                        )}
                        <StyledCardContent id={`${id}-content`}>
                            {step.content}
                        </StyledCardContent>
                        <StyledCardFooter>
                            <StyledProgress>
                                {`${view.index + 1} of ${steps.length}`}
                            </StyledProgress>
                            {!isLast && (
                                <Button
                                    variant="tertiary"
                                    color="neutral"
                                    size="small"
                                    onClick={handleSkip}
                                >
                                    Skip
                                </Button>
                            )}
                            {view.hasPrevious && (
                                <Button
                                    variant="secondary"
                                    color="neutral"
                                    size="small"
                                    onClick={handleBack}
                                >
                                    Back
                                </Button>
                            )}
                            <Button
                                ref={nextButtonRef}
                                size="small"
                                onClick={handleNext}
                            >
                                {isLast ? 'Done' : 'Next'}
                            </Button>
                        </StyledCardFooter>
                    </StyledCard>
                </StyledCoachmarkLayer>
            </ThemeScope>,
            document.body
        );
    }
);

CoachmarkTour.displayName = 'CoachmarkTour';

export default CoachmarkTour;
