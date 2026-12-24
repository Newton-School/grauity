import React from 'react';

import { useStatTileSlot } from '../config';
import { StatTileTrendType, TrendProps, TrendShapeProps } from '../types';
import Bars from './Bars';
import Dots from './Dots';
import Line from './Line';
import {
    StyledGoalLabel,
    StyledGoalLine,
    StyledSparkline,
    StyledSparklineLabel,
} from './Trend.styles';
import { getDomain, getLeft, getTop } from './utils';

const ChangeBars = (props: TrendShapeProps) => <Bars {...props} isSigned />;

const SHAPES: Record<
    StatTileTrendType,
    React.ComponentType<TrendShapeProps>
> = {
    line: Line,
    bars: Bars,
    dots: Dots,
    change: ChangeBars,
};

const getEdge = (x: number) => {
    if (x < 20) {
        return 'start';
    }
    return x > 80 ? 'end' : null;
};

const Trend = ({
    values,
    type,
    color,
    height,
    labels,
    formatValue,
    previous,
    goal,
    summary,
    activeIndex,
    chartRef,
    hasTooltip,
    isBackdrop,
}: TrendProps) => {
    const slot = useStatTileSlot();

    const Shape = SHAPES[type];
    const domain = getDomain(type, [
        ...values,
        ...(previous ?? []),
        ...(goal ? [goal.value] : []),
    ]);
    const left =
        activeIndex === null ? 0 : getLeft(type, activeIndex, values.length);
    const goalTop = goal && getTop(type, goal.value, domain);

    return (
        <StyledSparkline
            {...slot('sparkline')}
            ref={chartRef}
            role="img"
            aria-label={summary}
            $height={height}
            $isBackdrop={isBackdrop}
        >
            <Shape
                values={values}
                previous={previous}
                domain={domain}
                color={color}
                activeIndex={activeIndex}
                isBackdrop={isBackdrop}
            />
            {goal && (
                <StyledGoalLine
                    {...slot('goal', { style: { top: `${goalTop}%` } })}
                >
                    {goal.label && (
                        <StyledGoalLabel
                            {...slot('goalLabel')}
                            $isAtEnd={values[0] > values[values.length - 1]}
                        >
                            {goal.label}
                        </StyledGoalLabel>
                    )}
                </StyledGoalLine>
            )}
            {hasTooltip && activeIndex !== null && (
                <StyledSparklineLabel
                    {...slot('sparklineLabel', {
                        style: { left: `${left}%` },
                    })}
                    $edge={getEdge(left)}
                >
                    {labels?.[activeIndex] && (
                        <span>{labels[activeIndex]}</span>
                    )}
                    {formatValue(values[activeIndex], activeIndex)}
                </StyledSparklineLabel>
            )}
        </StyledSparkline>
    );
};

export default Trend;
