import React, { useMemo } from 'react';

import { Icon } from '../Icon';
import Tooltip from '../Tooltip';
import VisuallyHidden from '../VisuallyHidden';
import {
    StyledWeek,
    StyledWeekDay,
    StyledWeekMark,
} from './StreakCalendar.styles';
import { StreakViewProps } from './types';
import { addDays, createDateFormatter, getWeekOffset } from './utils';

const DAYS_IN_WEEK = 7;

const CHECK_COLOR = 'var(--text-emphasis-white-default, #ffffff)';

const StreakWeek = ({
    cells,
    today,
    weekStartsOn,
    locale,
    ariaLabel,
    summaryId,
}: StreakViewProps) => {
    const week = useMemo(() => {
        const formatShort = createDateFormatter(locale, { weekday: 'narrow' });
        const formatLong = createDateFormatter(locale, { weekday: 'long' });
        const start = addDays(
            cells[0].date,
            -getWeekOffset(cells[0].date, weekStartsOn)
        );
        return Array.from({ length: DAYS_IN_WEEK }, (_, index) => {
            const date = addDays(start, index);
            const cell = cells.find((item) => item.date === date);
            return {
                date,
                initial: formatShort(date),
                isActive: cell?.level > 0,
                isUpcoming: !cell,
                label: cell?.label ?? `${formatLong(date)}, not reached yet`,
            };
        });
    }, [cells, weekStartsOn, locale]);

    return (
        <StyledWeek aria-label={ariaLabel} aria-describedby={summaryId}>
            {week.map(({ date, initial, isActive, isUpcoming, label }) => (
                <StyledWeekDay
                    key={date}
                    $isToday={date === today}
                    aria-current={date === today ? 'date' : undefined}
                >
                    <Tooltip content={label} isPortaled>
                        <StyledWeekMark
                            aria-hidden="true"
                            data-date={date}
                            $isActive={isActive}
                            $isUpcoming={isUpcoming}
                        >
                            {isActive && (
                                <Icon
                                    name="check"
                                    size="20"
                                    color={CHECK_COLOR}
                                />
                            )}
                        </StyledWeekMark>
                    </Tooltip>
                    <span aria-hidden="true">{initial}</span>
                    <VisuallyHidden>{label}</VisuallyHidden>
                </StyledWeekDay>
            ))}
        </StyledWeek>
    );
};

export default StreakWeek;
