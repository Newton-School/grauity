import React, { useId } from 'react';

import { COMPONENT_COLORS } from '../../../foundations';
import { useStatTileSlot } from '../config';
import { TrendShapeProps } from '../types';
import { getCurve } from './curve';
import {
    StyledPreviousLine,
    StyledSparklineCanvas,
    StyledSparklineDot,
    StyledSparklineDotPosition,
} from './Trend.styles';

const Line = ({
    values,
    previous,
    domain,
    color,
    activeIndex,
    isBackdrop,
}: TrendShapeProps) => {
    const slot = useStatTileSlot();

    const gradientId = `sparkline-${useId().replace(/:/g, '')}`;
    const { line, area, points } = getCurve(values, domain);
    const point = points[activeIndex ?? values.length - 1];
    const stroke = COMPONENT_COLORS[color].solid;

    return (
        <>
            <StyledSparklineCanvas>
                <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                    <defs>
                        <linearGradient
                            id={gradientId}
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                        >
                            <stop
                                offset="0%"
                                style={{ stopColor: stroke, stopOpacity: 0.24 }}
                            />
                            <stop
                                offset="100%"
                                style={{ stopColor: stroke, stopOpacity: 0 }}
                            />
                        </linearGradient>
                        <linearGradient id={`${gradientId}-line`}>
                            <stop
                                offset="0%"
                                style={{ stopColor: stroke, stopOpacity: 0.35 }}
                            />
                            <stop
                                offset="60%"
                                style={{ stopColor: stroke, stopOpacity: 1 }}
                            />
                        </linearGradient>
                    </defs>
                    <path d={area} fill={`url(#${gradientId})`} />
                    {previous?.length > 1 && (
                        <StyledPreviousLine
                            {...slot('previous')}
                            d={getCurve(previous, domain).line}
                            vectorEffect="non-scaling-stroke"
                        />
                    )}
                    <path
                        d={line}
                        fill="none"
                        stroke={`url(#${gradientId}-line)`}
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        vectorEffect="non-scaling-stroke"
                    />
                </svg>
            </StyledSparklineCanvas>
            {(!isBackdrop || activeIndex !== null) && (
                <StyledSparklineDotPosition
                    style={{
                        transform: `translate(${point.x}cqw, ${point.y}cqh)`,
                    }}
                >
                    <StyledSparklineDot
                        {...slot('sparklineDot')}
                        $color={stroke}
                        $isHovered={activeIndex !== null}
                    />
                </StyledSparklineDotPosition>
            )}
        </>
    );
};

export default Line;
