import React, { forwardRef, useId, useMemo } from 'react';

import VisuallyHidden from '../VisuallyHidden';
import { StyledStreakCalendar } from './StreakCalendar.styles';
import StreakGrid from './StreakGrid';
import StreakWeek from './StreakWeek';
import { StreakCalendarProps } from './types';
import {
    addDays,
    getCells,
    getDatesBetween,
    getSummary,
    getWeekOffset,
    isValidDate,
} from './utils';

const DAYS_BEFORE_END = 364;

const StreakCalendar = forwardRef<HTMLDivElement, StreakCalendarProps>(
    (props, ref) => {
        const {
            days,
            endDate,
            startDate,
            today,
            variant = 'grid',
            weekStartsOn = 0,
            locale = 'en-US',
            getDayLabel,
            summary,
            ariaLabel = 'Activity calendar',
            ...rest
        } = props;

        const summaryId = useId();
        const isWeek = variant === 'week';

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
                getDayLabel
            );
        }, [
            days,
            startDate,
            endDate,
            isWeek,
            weekStartsOn,
            locale,
            getDayLabel,
        ]);

        if (cells.length === 0) {
            return null;
        }

        const View = isWeek ? StreakWeek : StreakGrid;

        return (
            <StyledStreakCalendar {...rest} ref={ref}>
                <VisuallyHidden id={summaryId}>
                    {summary ?? getSummary(cells, locale)}
                </VisuallyHidden>
                <View
                    cells={cells}
                    today={today}
                    weekStartsOn={weekStartsOn}
                    locale={locale}
                    ariaLabel={ariaLabel}
                    summaryId={summaryId}
                />
            </StyledStreakCalendar>
        );
    }
);

StreakCalendar.displayName = 'StreakCalendar';

export default StreakCalendar;
