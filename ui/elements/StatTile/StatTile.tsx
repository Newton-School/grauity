import React, { forwardRef, useId, useRef, useState } from 'react';

import { RollingValue } from '../AnimatedNumber';
import Chip from '../Chip';
import IconTile from '../IconTile';
import Placeholder from '../Placeholder';
import Typography from '../Typography';
import VisuallyHidden from '../VisuallyHidden';
import { configureStatTile, useStatTileSlot } from './config';
import {
    EMPTY_VALUE,
    STAT_TILE_DIRECTION_MAPPING,
    STAT_TILE_SIZE_MAPPING,
} from './constants';
import { useStatGroup } from './StatGroupContext';
import {
    StyledStatTile,
    StyledStatTileChart,
    StyledStatTileHeader,
    StyledStatTileLayout,
    StyledStatTileMain,
    StyledStatTileMeta,
    StyledStatTileValue,
} from './StatTile.styles';
import Trend from './trend/Trend';
import {
    formatNumber,
    getDefaultSummary,
    getIndex,
    getPointerPosition,
} from './trend/utils';
import { StatTileChange, StatTileProps } from './types';

const SECONDARY_TEXT = 'var(--text-emphasis-secondary-default, #5b6271)';

const Change = ({ value, direction, color, icon, label }: StatTileChange) => {
    const slot = useStatTileSlot();

    const mapping = STAT_TILE_DIRECTION_MAPPING[direction];

    return (
        <Chip
            {...slot('change')}
            as="span"
            variant={color ?? mapping.color}
            icon={icon === undefined ? mapping.icon : icon}
        >
            <VisuallyHidden>{label ?? mapping.text} </VisuallyHidden>
            {value}
        </Chip>
    );
};

const StatTile = forwardRef<HTMLDivElement, StatTileProps>((props, ref) => {
    const {
        label,
        value,
        change,
        formatTrendValue,
        helpMessage,
        icon,
        color = 'brand',
        size = 'medium',
        iconPosition = 'right',
        trend,
        trendType = 'line',
        trendLabels,
        trendGoal,
        previousTrend,
        trendReadout = formatTrendValue ? 'value' : 'tooltip',
        trendHeight = STAT_TILE_SIZE_MAPPING[size].chartHeight,
        getTrendSummary = getDefaultSummary,
        shouldAnimateValue = true,
        chart,
        chartPosition = 'bottom',
        footer,
        loading = false,
        loadingLabel = 'Loading',
        emptyValue = EMPTY_VALUE,
        padding = STAT_TILE_SIZE_MAPPING[size].padding,
        onPointerMove,
        onPointerLeave,
        ...rest
    } = props;
    const slot = useStatTileSlot();

    const group = useStatGroup();
    const labelId = useId();
    const chartRef = useRef<HTMLDivElement>(null);
    const [ownPosition, setOwnPosition] = useState<number | null>(null);
    const hasValue = value !== null && value !== undefined && value !== '';
    const hasTrend = trend?.length > 1;
    const hasChange = !!change && !loading;
    const position = group?.isSynced ? group.position : ownPosition;
    const setPosition = group?.isSynced ? group.setPosition : setOwnPosition;
    const activeIndex =
        hasTrend && position !== null && trendReadout !== 'none'
            ? getIndex(trendType, position, trend.length)
            : null;
    const isReading = trendReadout === 'value' && activeIndex !== null;
    const formatValue = formatTrendValue ?? formatNumber;
    const readLabel = isReading && trendLabels?.[activeIndex];
    const isBackdrop = chartPosition === 'backdrop';

    const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
        onPointerMove?.(event);
        if (chartRef.current) {
            setPosition(getPointerPosition(chartRef.current, event));
        }
    };

    const handlePointerLeave = (event: React.PointerEvent<HTMLDivElement>) => {
        onPointerLeave?.(event);
        setPosition(null);
    };

    const getHeadline = () => {
        if (isReading) {
            return formatValue(trend[activeIndex], activeIndex);
        }
        return hasValue ? value : emptyValue;
    };

    const renderNote = (note: React.ReactNode) => (
        <Typography as="span" variant="paragraph-md-p4" color={SECONDARY_TEXT}>
            {note}
        </Typography>
    );

    return (
        <StyledStatTile
            {...slot('root')}
            ref={ref}
            role="group"
            aria-labelledby={labelId}
            aria-busy={loading || undefined}
            padding={padding}
            {...rest}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            $isJoined={group?.isJoined ?? false}
            $isBackdrop={isBackdrop}
            $hasReading={hasTrend && trendReadout !== 'none'}
        >
            <StyledStatTileLayout
                {...slot('layout')}
                $chartPosition={chartPosition}
            >
                <StyledStatTileMain {...slot('main')} $isAbove={isBackdrop}>
                    <StyledStatTileHeader
                        {...slot('header')}
                        $iconPosition={iconPosition}
                    >
                        <span id={labelId}>
                            <Typography
                                as="span"
                                variant="paragraph-md-p3"
                                color={SECONDARY_TEXT}
                            >
                                {label}
                            </Typography>
                        </span>
                        {icon && (
                            <IconTile icon={icon} color={color} size="small" />
                        )}
                    </StyledStatTileHeader>
                    <StyledStatTileValue {...slot('value')} $size={size}>
                        {loading ? (
                            <>
                                <VisuallyHidden>{loadingLabel}</VisuallyHidden>
                                <span aria-hidden="true">
                                    <Placeholder
                                        width="112px"
                                        height="28px"
                                        borderRadius="var(--corner-radius-8px, 8px)"
                                    />
                                </span>
                            </>
                        ) : (
                            <RollingValue isAnimated={shouldAnimateValue}>
                                {getHeadline()}
                            </RollingValue>
                        )}
                    </StyledStatTileValue>
                    {(hasChange || helpMessage || readLabel) && (
                        <StyledStatTileMeta {...slot('meta')}>
                            {readLabel ? (
                                renderNote(readLabel)
                            ) : (
                                <>
                                    {hasChange && <Change {...change} />}
                                    {helpMessage && renderNote(helpMessage)}
                                </>
                            )}
                        </StyledStatTileMeta>
                    )}
                </StyledStatTileMain>
                {(chart || hasTrend) && !loading && (
                    <StyledStatTileChart
                        {...slot('chart')}
                        $position={chartPosition}
                    >
                        {chart ?? (
                            <Trend
                                values={trend}
                                type={trendType}
                                labels={trendLabels}
                                formatValue={formatValue}
                                previous={previousTrend}
                                goal={trendGoal}
                                summary={getTrendSummary(trend)}
                                height={trendHeight}
                                activeIndex={activeIndex}
                                chartRef={chartRef}
                                hasTooltip={trendReadout === 'tooltip'}
                                isBackdrop={isBackdrop}
                                color={color === 'neutral' ? 'brand' : color}
                            />
                        )}
                    </StyledStatTileChart>
                )}
                {footer}
            </StyledStatTileLayout>
        </StyledStatTile>
    );
});

StatTile.displayName = 'NSStatTile';

export default configureStatTile(StatTile);
