import React, { useMemo } from 'react';

import { IconSlot } from '../Icon';
import Tooltip from '../Tooltip';
import VisuallyHidden from '../VisuallyHidden';
import {
    StyledActivityFooter,
    StyledWeek,
    StyledWeekDay,
    StyledWeekMark,
} from './ActivityCalendar.styles';
import { useActivityCalendarSlot } from './config';
import { ActivityViewProps } from './types';
import { addDays, createDateFormatter, getWeekOffset, toDay } from './utils';

const DAYS_IN_WEEK = 7;

const ActivityWeek = ({
    cells,
    today,
    color,
    size,
    weekStartsOn,
    locale,
    showWeekdayLabels,
    footer,
    activeIcon,
    labels,
    renderTooltip,
    onDayClick,
    ariaLabel,
    summaryId,
}: ActivityViewProps) => {
    const slot = useActivityCalendarSlot();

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
                cell,
                initial: formatShort(date),
                isActive: cell?.level > 0,
                label: cell?.label ?? `${formatLong(date)}, ${labels.upcoming}`,
            };
        });
    }, [cells, weekStartsOn, locale, labels.upcoming]);

    return (
        <>
            <StyledWeek
                {...slot('week')}
                aria-label={ariaLabel}
                aria-describedby={summaryId}
            >
                {week.map(({ date, cell, initial, isActive, label }, index) => {
                    const isToday = date === today;
                    const isClickable = Boolean(onDayClick && cell);
                    return (
                        <StyledWeekDay
                            {...slot('weekDay')}
                            key={date}
                            aria-current={isToday ? 'date' : undefined}
                            $color={color}
                            $isToday={isToday}
                            $isJoinedBefore={
                                isActive && Boolean(week[index - 1]?.isActive)
                            }
                            $isJoinedAfter={
                                isActive && Boolean(week[index + 1]?.isActive)
                            }
                        >
                            <Tooltip
                                content={
                                    renderTooltip && cell
                                        ? renderTooltip(toDay(cell), label)
                                        : label
                                }
                                isPortaled
                            >
                                <StyledWeekMark
                                    {...slot('weekMark')}
                                    data-date={date}
                                    $color={color}
                                    $isActive={isActive}
                                    $isUpcoming={!cell}
                                    $isToday={isToday}
                                    $isClickable={isClickable}
                                    {...(isClickable
                                        ? {
                                            as: 'button',
                                            type: 'button',
                                            'aria-label': label,
                                            onClick: () =>
                                                onDayClick(toDay(cell)),
                                        }
                                        : { 'aria-hidden': true })}
                                >
                                    {isActive && (
                                        <IconSlot
                                            icon={activeIcon}
                                            size={
                                                size === 'small' ? '16' : '20'
                                            }
                                            color="currentColor"
                                        />
                                    )}
                                </StyledWeekMark>
                            </Tooltip>
                            {showWeekdayLabels && (
                                <span aria-hidden="true">{initial}</span>
                            )}
                            {!isClickable && (
                                <VisuallyHidden>{label}</VisuallyHidden>
                            )}
                        </StyledWeekDay>
                    );
                })}
            </StyledWeek>
            {footer && (
                <StyledActivityFooter {...slot('footer')}>
                    {footer}
                </StyledActivityFooter>
            )}
        </>
    );
};

export default ActivityWeek;
