import React, { useRef } from 'react';

import { IconSlot, IconValue } from '../Icon';
import { isInteractiveTarget } from '../SortableList/utils';
import { useSplitterSlot } from './config';
import {
    StyledSplitterGrip,
    StyledSplitterHandle,
    StyledSplitterSeparator,
    StyledSplitterSlot,
    StyledSplitterStep,
    StyledSplitterSteps,
} from './Splitter.styles';
import { SplitterLabels, SplitterOrientation } from './types';

interface SplitterHandleProps {
    index: number;
    orientation: SplitterOrientation;
    gap: string;
    hasLine: boolean;
    hitAreaSize: number;
    cursor: string;
    isDragging: boolean;
    isDisabled: boolean;
    controls: string;
    value: number;
    minValue: number;
    maxValue: number;
    labels: SplitterLabels;
    content?: React.ReactNode;
    hasGrip: boolean;
    gripIcon?: IconValue;
    hasSteps: boolean;
    stepBackIcon: IconValue;
    stepForwardIcon: IconValue;
    onStep: (direction: -1 | 1) => void;
    onOpenSteps: () => void;
    onCloseSteps: () => void;
    onReset: () => void;
    onKeyDown: (event: React.KeyboardEvent) => void;
    onPointerDown: (event: React.PointerEvent<HTMLElement>) => void;
}

const SplitterHandle = ({
    index,
    orientation,
    gap,
    hasLine,
    hitAreaSize,
    cursor,
    isDragging,
    isDisabled,
    controls,
    value,
    minValue,
    maxValue,
    labels,
    content,
    hasGrip,
    gripIcon,
    hasSteps,
    stepBackIcon,
    stepForwardIcon,
    onStep,
    onOpenSteps,
    onCloseSteps,
    onReset,
    onKeyDown,
    onPointerDown,
}: SplitterHandleProps) => {
    const slot = useSplitterSlot();

    const separatorRef = useRef<HTMLDivElement>(null);
    const hasStartedOnHandle = useRef(true);
    const isOnHandle = (event: React.SyntheticEvent) =>
        !isInteractiveTarget(event.target, event.currentTarget);

    const pointerProps = !isDisabled && {
        onPointerDown: (event: React.PointerEvent<HTMLElement>) => {
            if (isOnHandle(event)) {
                onPointerDown(event);
            }
        },
        onClickCapture: (event: React.MouseEvent) => {
            if (event.detail < 2) {
                hasStartedOnHandle.current = isOnHandle(event);
            }
        },
        onClick: (event: React.MouseEvent) => {
            if (isOnHandle(event)) {
                separatorRef.current.focus({ preventScroll: true });
                onOpenSteps();
            }
        },
        onDoubleClick: () => {
            if (hasStartedOnHandle.current) {
                onReset();
            }
        },
    };

    const renderStep = (
        direction: -1 | 1,
        icon: IconValue,
        label: string,
        isAtLimit: boolean
    ) => (
        <StyledSplitterStep
            {...slot('step')}
            type="button"
            tabIndex={-1}
            aria-label={label}
            disabled={isAtLimit}
            onMouseDown={(event) => event.preventDefault()}
            onClick={(event) => {
                if (event.detail < 2 || !hasStartedOnHandle.current) {
                    onStep(direction);
                }
            }}
        >
            <IconSlot icon={icon} size="16" color="currentColor" />
        </StyledSplitterStep>
    );

    return (
        <StyledSplitterHandle
            {...slot('handle')}
            $gap={gap}
            $cursor={isDisabled ? 'default' : cursor}
            onBlur={onCloseSteps}
            {...pointerProps}
        >
            <StyledSplitterSeparator
                {...slot('separator')}
                ref={separatorRef}
                role="separator"
                tabIndex={isDisabled ? undefined : 0}
                aria-orientation={
                    orientation === 'horizontal' ? 'vertical' : 'horizontal'
                }
                aria-label={labels.handle(index)}
                aria-controls={controls}
                aria-valuenow={Math.round(value)}
                aria-valuemin={Math.round(minValue)}
                aria-valuemax={Math.round(maxValue)}
                aria-valuetext={labels.size(value)}
                aria-disabled={isDisabled || undefined}
                $orientation={orientation}
                $hasLine={hasLine}
                $hitArea={hitAreaSize}
                $isDragging={isDragging}
                $isDisabled={isDisabled}
                onKeyDown={isDisabled ? undefined : onKeyDown}
            />
            {content ? (
                <StyledSplitterSlot {...slot('gutter')}>
                    {content}
                </StyledSplitterSlot>
            ) : (
                hasGrip &&
                !isDisabled && (
                    <StyledSplitterGrip
                        {...slot('grip')}
                        aria-hidden="true"
                        $orientation={orientation}
                        $hasIcon={!!gripIcon}
                        $isDragging={isDragging}
                    >
                        <IconSlot
                            icon={gripIcon}
                            size="14"
                            color="currentColor"
                        />
                    </StyledSplitterGrip>
                )
            )}
            {hasSteps && !isDragging && (
                <StyledSplitterSteps
                    {...slot('steps')}
                    $orientation={orientation}
                >
                    {renderStep(
                        -1,
                        stepBackIcon,
                        labels.stepBack(index),
                        value <= minValue
                    )}
                    {renderStep(
                        1,
                        stepForwardIcon,
                        labels.stepForward(index),
                        value >= maxValue
                    )}
                </StyledSplitterSteps>
            )}
        </StyledSplitterHandle>
    );
};

export default SplitterHandle;
