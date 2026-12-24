import React, { forwardRef, useId, useMemo } from 'react';

import VisuallyHidden from '../VisuallyHidden';
import { StyledActivityCalendar } from './ActivityCalendar.styles';
import ActivityGrid from './ActivityGrid';
import ActivityWeek from './ActivityWeek';
import { configureActivityCalendar, useActivityCalendarSlot } from './config';
import { DEFAULT_ACTIVITY_LABELS } from './constants';
import { ActivityCalendarProps } from './types';
import {
    addDays,
    getCells,
    getDatesBetween,
    getSummary,
    getWeekOffset,
    isValidDate,
} from './utils';

const DAYS_BEFORE_END = 364;

const ActivityCalendar = forwardRef<HTMLDivElement, ActivityCalendarProps>(
    (props, ref) => {
        const {
            days,
            endDate,
            startDate,
            today,
            variant = 'grid',
            color = 'brand',
            size = 'medium',
            weekStartsOn = 0,
            locale = 'en-US',
            showMonthLabels = true,
            showWeekdayLabels = true,
            showLegend = true,
            shouldAnimateOnMount = true,
            legend,
            footer,
            activeIcon = 'check',
            labels: labelsProp,
            getDayLabel,
            renderTooltip,
            onDayClick,
            summary,
            ariaLabel = 'Activity calendar',
            ...rest
        } = props;
        const slot = useActivityCalendarSlot();

        const summaryId = useId();
        const isWeek = variant === 'week';
        const labels = { ...DEFAULT_ACTIVITY_LABELS, ...labelsProp };

        const cells = useMemo(() => {
            if (!isValidDate(endDate)) {
                return [];
            }
            const firstDate = isWeek
                ? addDays(endDate, -getWeekOffset(endDate, weekStartsOn))
                : startDate ?? addDays(endDate, -DAYS_BEFORE_END);
            return getCells(
                days ?? [],
                getDatesBetween(firstDate, endDate),
                locale,
                labels,
                getDayLabel
            );
        }, [
            days,
            startDate,
            endDate,
            isWeek,
            weekStartsOn,
            locale,
            labelsProp,
            getDayLabel,
        ]);

        if (cells.length === 0) {
            return null;
        }

        const View = isWeek ? ActivityWeek : ActivityGrid;

        return (
            <StyledActivityCalendar
                {...slot('root')}
                {...rest}
                ref={ref}
                $size={size}
                $color={color}
            >
                <VisuallyHidden id={summaryId}>
                    {summary ?? getSummary(cells, locale)}
                </VisuallyHidden>
                <View
                    cells={cells}
                    today={today}
                    color={color}
                    size={size}
                    weekStartsOn={weekStartsOn}
                    locale={locale}
                    showMonthLabels={showMonthLabels}
                    showWeekdayLabels={showWeekdayLabels}
                    showLegend={showLegend}
                    shouldAnimateOnMount={shouldAnimateOnMount}
                    legend={legend}
                    footer={footer}
                    activeIcon={activeIcon}
                    labels={labels}
                    renderTooltip={renderTooltip}
                    onDayClick={onDayClick}
                    ariaLabel={ariaLabel}
                    summaryId={summaryId}
                />
            </StyledActivityCalendar>
        );
    }
);

ActivityCalendar.displayName = 'NSActivityCalendar';

export default configureActivityCalendar(ActivityCalendar);
