import React, { memo } from 'react';

import Tooltip from '../Tooltip';
import { StyledWeekdayLabel } from './ActivityCalendar.styles';
import { useActivityCalendarSlot } from './config';
import { ActivityCell, ActivityDay } from './types';
import { toDay } from './utils';

const TOOLTIP_CONFIG = { tooltip: { padding: '8px' } };

interface ActivityRowProps {
    cells: (ActivityCell | null)[];
    weekday?: string;
    showWeekdayLabel: boolean;
    today?: string;
    tabbableDate: string | null;
    tooltipDate: string | null;
    renderTooltip?: (day: ActivityDay, label: string) => React.ReactNode;
}

const ActivityRow = ({
    cells,
    weekday,
    showWeekdayLabel,
    today,
    tabbableDate,
    tooltipDate,
    renderTooltip,
}: ActivityRowProps) => {
    const slot = useActivityCalendarSlot();
    const cellProps = slot('cell');
    const dayProps = slot('day');

    return (
        <tr>
            {showWeekdayLabel && (
                <StyledWeekdayLabel
                    {...slot('weekdayLabel')}
                    aria-hidden="true"
                >
                    {weekday}
                </StyledWeekdayLabel>
            )}
            {cells.map((cell, week) => {
                if (!cell) {
                    return <td key={`empty-${week + 1}`} aria-hidden="true" />;
                }
                const { date, label, level } = cell;
                const isToday = date === today;
                const day = (
                    <span
                        {...dayProps}
                        data-day={level}
                        data-today={isToday || undefined}
                    />
                );
                return (
                    <td
                        {...cellProps}
                        key={date}
                        role="gridcell"
                        tabIndex={date === tabbableDate ? 0 : -1}
                        aria-label={label}
                        aria-current={isToday ? 'date' : undefined}
                        data-date={date}
                        data-level={level}
                    >
                        {date === tooltipDate ? (
                            <Tooltip
                                isOpen
                                isPortaled
                                content={
                                    renderTooltip
                                        ? renderTooltip(toDay(cell), label)
                                        : label
                                }
                                config={TOOLTIP_CONFIG}
                            >
                                {day}
                            </Tooltip>
                        ) : (
                            day
                        )}
                    </td>
                );
            })}
        </tr>
    );
};

export default memo(ActivityRow);
