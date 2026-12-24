import React, { forwardRef, useId, useState } from 'react';

import { toMotionTime } from '../../foundations';
import { RollingValue } from '../AnimatedNumber';
import { DrawnMark, IconSlot } from '../Icon';
import Typography from '../Typography';
import { configureProgressBar, useProgressBarSlot } from './config';
import { PROGRESS_BAR_HEIGHT_MAPPING, RADIAL_VARIANTS } from './constants';
import {
    StyledGoal,
    StyledLegend,
    StyledLegendItem,
    StyledMilestone,
    StyledMilestoneLabel,
    StyledProgressBar,
    StyledProgressBarHeader,
    StyledProgressBarValue,
    StyledProgressLane,
    StyledProgressRadial,
} from './ProgressBar.styles';
import Bar from './shapes/Bar';
import Dial from './shapes/Dial';
import Gauge from './shapes/Gauge';
import Liquid from './shapes/Liquid';
import Ring from './shapes/Ring';
import Segments from './shapes/Segments';
import Wave from './shapes/Wave';
import {
    ProgressBarProps,
    ProgressBarVariant,
    ProgressShapeProps,
    ResolvedPart,
} from './types';
import useProgressChange from './useProgressChange';
import {
    getParts,
    getProgress,
    getReachDelay,
    getThresholdBands,
    getThresholdColor,
    hasContent,
    toPercent,
} from './utils';

const SHAPES: Record<
    ProgressBarVariant,
    React.ComponentType<ProgressShapeProps>
> = {
    bar: Bar,
    segments: Segments,
    wave: Wave,
    ring: Ring,
    dial: Dial,
    gauge: Gauge,
    liquid: Liquid,
};

const SECONDARY_TEXT = 'var(--text-emphasis-secondary-default, #5b6271)';

const ProgressBar = forwardRef<HTMLDivElement, ProgressBarProps>(
    (props, ref) => {
        const {
            value: valueProp = 0,
            max = 100,
            label,
            valueText,
            color: colorProp = 'brand',
            size = 'medium',
            isIndeterminate = false,
            isPaused = false,
            variant = 'bar',
            children,
            ariaLabel,
            buffer,
            parts: partsProp,
            showLegend = true,
            thresholds,
            milestones,
            goal,
            steps,
            thickness,
            diameter,
            shouldAnimateOnMount = true,
            shouldCelebrate = true,
            ...rest
        } = props;
        const slot = useProgressBarSlot();

        const labelId = useId();
        const [hoveredPart, setHoveredPart] = useState<
            ResolvedPart['key'] | null
        >(null);

        const canHaveParts = variant === 'bar' || variant === 'ring';
        const parts =
            canHaveParts && partsProp && !isIndeterminate
                ? getParts(partsProp, max)
                : undefined;
        const value = parts
            ? partsProp.reduce((total, part) => total + (part.value || 0), 0)
            : valueProp;
        const color = getThresholdColor(thresholds, value, colorProp);
        const { percent, ariaProps } = getProgress(value, max);
        const { previousPercent, isCompleted } = useProgressChange(percent);

        const Shape = SHAPES[variant];
        const isRadial = RADIAL_VARIANTS.includes(variant);
        const shownPart = parts?.find(({ key }) => key === hoveredPart);
        const activePart = shownPart?.key ?? null;
        const goalPercent = goal ? toPercent(goal.value, max) : undefined;
        const height = thickness ?? PROGRESS_BAR_HEIGHT_MAPPING[size];

        const trackProps = {
            role: 'progressbar',
            'aria-label': ariaLabel,
            'aria-labelledby': label && !ariaLabel ? labelId : undefined,
            'aria-valuetext': valueText,
            ...(isIndeterminate ? {} : ariaProps),
        };

        const shapeProps: ProgressShapeProps = {
            percent,
            previousPercent,
            color,
            size,
            thickness,
            diameter,
            steps,
            isIndeterminate,
            isPaused,
            shouldAnimateOnMount,
            isCelebrating: shouldCelebrate && isCompleted,
            bufferPercent:
                buffer === undefined ? undefined : toPercent(buffer, max),
            parts,
            activePart,
            onPartHover: setHoveredPart,
        };

        const legend = parts && showLegend && (
            <StyledLegend {...slot('legend')}>
                {parts.map((part) => (
                    <StyledLegendItem
                        {...slot('legendItem')}
                        key={part.key}
                        $color={part.color}
                        $isDimmed={
                            activePart !== null && activePart !== part.key
                        }
                        onPointerEnter={() => setHoveredPart(part.key)}
                        onPointerLeave={() => setHoveredPart(null)}
                    >
                        {part.label}
                        <strong>{part.valueText ?? part.value}</strong>
                    </StyledLegendItem>
                ))}
            </StyledLegend>
        );

        const labelText = label && (
            <span id={labelId}>
                <Typography as="span" variant="paragraph-sb-p3">
                    {label}
                </Typography>
            </span>
        );

        if (isRadial) {
            const content = shownPart
                ? shownPart.valueText ?? shownPart.value
                : children ??
                  (valueText && <RollingValue>{valueText}</RollingValue>);
            return (
                <StyledProgressRadial {...slot('root')} ref={ref} {...rest}>
                    <div {...trackProps}>
                        <Shape
                            {...shapeProps}
                            thresholds={getThresholdBands(thresholds, max)}
                            goalPercent={goalPercent}
                        >
                            {content}
                        </Shape>
                    </div>
                    {labelText}
                    {legend}
                </StyledProgressRadial>
            );
        }

        const markerSize = Math.max(20, height + 8);
        const hasLabels = Boolean(
            hasContent(goal?.label) ||
                milestones?.some((milestone) => hasContent(milestone.label))
        );
        const track = <Shape {...shapeProps} trackProps={trackProps} />;

        return (
            <StyledProgressBar {...slot('root')} ref={ref} {...rest}>
                {(label || valueText) && (
                    <StyledProgressBarHeader {...slot('header')}>
                        {labelText}
                        {valueText && (
                            <StyledProgressBarValue
                                {...slot('value')}
                                aria-hidden="true"
                            >
                                <Typography
                                    as="span"
                                    variant="paragraph-md-p4"
                                    color={SECONDARY_TEXT}
                                >
                                    <RollingValue>{valueText}</RollingValue>
                                </Typography>
                            </StyledProgressBarValue>
                        )}
                    </StyledProgressBarHeader>
                )}
                {milestones || goal ? (
                    <StyledProgressLane
                        $markerSize={milestones ? markerSize : height + 8}
                        $hasLabels={hasLabels}
                    >
                        {track}
                        {goal && (
                            <>
                                <StyledGoal
                                    {...slot('goal', {
                                        style: {
                                            left: `${goalPercent}%`,
                                            top:
                                                (milestones
                                                    ? markerSize
                                                    : height + 8) / 2,
                                        },
                                    })}
                                    aria-hidden="true"
                                    $height={height + 8}
                                />
                                {hasContent(goal.label) && (
                                    <StyledMilestoneLabel
                                        {...slot('milestoneLabel')}
                                        $position={goalPercent}
                                        $isReached={percent >= goalPercent}
                                    >
                                        {goal.label}
                                    </StyledMilestoneLabel>
                                )}
                            </>
                        )}
                        {milestones?.map((milestone) => {
                            const position = toPercent(milestone.value, max);
                            const isReached =
                                !isIndeterminate && percent >= position;
                            const half = markerSize / 2;
                            const delay = getReachDelay(
                                position,
                                previousPercent,
                                percent
                            );
                            return (
                                <React.Fragment key={milestone.value}>
                                    <StyledMilestone
                                        {...slot('milestone', {
                                            style: {
                                                left: `clamp(${half}px, ${position}%, calc(100% - ${half}px))`,
                                                transitionDelay:
                                                    toMotionTime(delay),
                                            },
                                        })}
                                        aria-hidden="true"
                                        data-reached={isReached || undefined}
                                        $size={markerSize}
                                        $isReached={isReached}
                                        $color={color}
                                    >
                                        {milestone.icon ? (
                                            <IconSlot
                                                icon={milestone.icon}
                                                size="12"
                                                color="currentColor"
                                            />
                                        ) : (
                                            isReached && (
                                                <DrawnMark
                                                    name="check"
                                                    size={14}
                                                    strokeWidth={3}
                                                    delay={delay}
                                                />
                                            )
                                        )}
                                    </StyledMilestone>
                                    {hasContent(milestone.label) && (
                                        <StyledMilestoneLabel
                                            {...slot('milestoneLabel')}
                                            $position={position}
                                            $isReached={isReached}
                                        >
                                            {milestone.label}
                                        </StyledMilestoneLabel>
                                    )}
                                </React.Fragment>
                            );
                        })}
                    </StyledProgressLane>
                ) : (
                    track
                )}
                {legend}
            </StyledProgressBar>
        );
    }
);

ProgressBar.displayName = 'NSProgressBar';

export default configureProgressBar(ProgressBar);
