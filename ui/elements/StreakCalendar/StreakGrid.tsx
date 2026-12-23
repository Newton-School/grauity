import React, { useMemo, useRef, useState } from 'react';

import { useEscapeKey } from '../../../hooks';
import Tooltip from '../Tooltip';
import {
    StyledCell,
    StyledDay,
    StyledGrid,
    StyledGridScroll,
    StyledLegend,
    StyledLegendText,
    StyledMonth,
    StyledWeekdayLabel,
} from './StreakCalendar.styles';
import { StreakViewProps } from './types';
import {
    createDateFormatter,
    getMonthSpans,
    getTargetDate,
    getWeekdayRows,
} from './utils';

const LEVELS = [0, 1, 2, 3, 4];

const TOOLTIP_CONFIG = { tooltip: { padding: '8px' } };

const getEventDate = (event: React.SyntheticEvent) =>
    (event.target as HTMLElement).closest<HTMLElement>('[data-date]')?.dataset
        .date ?? null;

const scrollToEnd = (node: HTMLDivElement | null) => {
    if (node) {
        Object.assign(node, { scrollLeft: node.scrollWidth });
    }
};

const StreakGrid = ({
    cells,
    today,
    weekStartsOn,
    locale,
    ariaLabel,
    summaryId,
}: StreakViewProps) => {
    const gridRef = useRef<HTMLTableElement>(null);
    const [focusedDate, setFocusedDate] = useState<string | null>(null);
    const [tooltipDate, setTooltipDate] = useState<string | null>(null);

    useEscapeKey(tooltipDate !== null, () => setTooltipDate(null));

    const { rows, months, weekdays } = useMemo(() => {
        const weekdayRows = getWeekdayRows(cells, weekStartsOn);
        const formatMonth = createDateFormatter(locale, { month: 'short' });
        const formatWeekday = createDateFormatter(locale, { weekday: 'short' });
        return {
            rows: weekdayRows,
            months: getMonthSpans(weekdayRows).map(({ date, span }) => ({
                date,
                span,
                text: span > 1 ? formatMonth(date) : '',
            })),
            weekdays: weekdayRows.map((row) => {
                const cell = row.find(Boolean);
                return cell ? formatWeekday(cell.date) : '';
            }),
        };
    }, [cells, weekStartsOn, locale]);

    const firstDate = cells[0].date;
    const lastDate = cells[cells.length - 1].date;
    const tabbableDate =
        focusedDate >= firstDate && focusedDate <= lastDate
            ? focusedDate
            : lastDate;

    const handleKeyDown = (event: React.KeyboardEvent) => {
        const date = getEventDate(event);
        const target =
            date &&
            getTargetDate(
                event.key,
                event.ctrlKey || event.metaKey,
                date,
                firstDate,
                lastDate
            );
        if (!target) {
            return;
        }
        event.preventDefault();
        gridRef.current
            ?.querySelector<HTMLElement>(`[data-date="${target}"]`)
            ?.focus();
    };

    const handleFocus = (event: React.FocusEvent) => {
        const date = getEventDate(event);
        setFocusedDate(date);
        setTooltipDate(date);
    };

    return (
        <>
            <StyledGridScroll ref={scrollToEnd}>
                <StyledGrid
                    ref={gridRef}
                    role="grid"
                    aria-label={ariaLabel}
                    aria-describedby={summaryId}
                    aria-readonly="true"
                    onKeyDown={handleKeyDown}
                    onFocus={handleFocus}
                    onBlur={() => setTooltipDate(null)}
                    onMouseOver={(event) => setTooltipDate(getEventDate(event))}
                    onMouseLeave={() => setTooltipDate(null)}
                >
                    <thead aria-hidden="true">
                        <tr>
                            <StyledMonth />
                            {months.map(({ date, span, text }) => (
                                <StyledMonth key={date} colSpan={span}>
                                    {text}
                                </StyledMonth>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((row, weekday) => (
                            <tr key={weekdays[weekday] || weekday}>
                                <StyledWeekdayLabel aria-hidden="true">
                                    {weekday % 2 === 1 ? weekdays[weekday] : ''}
                                </StyledWeekdayLabel>
                                {row.map((cell, week) => {
                                    if (!cell) {
                                        return (
                                            <td
                                                key={`empty-${week + 1}`}
                                                aria-hidden="true"
                                            />
                                        );
                                    }
                                    const { date, label, level } = cell;
                                    const isToday = date === today;
                                    const day = (
                                        <StyledDay
                                            $level={level}
                                            $isToday={isToday}
                                        />
                                    );
                                    return (
                                        <StyledCell
                                            key={date}
                                            role="gridcell"
                                            tabIndex={
                                                date === tabbableDate ? 0 : -1
                                            }
                                            aria-label={label}
                                            aria-current={
                                                isToday ? 'date' : undefined
                                            }
                                            data-date={date}
                                            data-level={level}
                                        >
                                            {date === tooltipDate ? (
                                                <Tooltip
                                                    isOpen
                                                    isPortaled
                                                    content={label}
                                                    config={TOOLTIP_CONFIG}
                                                >
                                                    {day}
                                                </Tooltip>
                                            ) : (
                                                day
                                            )}
                                        </StyledCell>
                                    );
                                })}
                            </tr>
                        ))}
                    </tbody>
                </StyledGrid>
            </StyledGridScroll>
            <StyledLegend aria-hidden="true">
                <StyledLegendText>Less</StyledLegendText>
                {LEVELS.map((level) => (
                    <StyledDay key={level} $level={level} />
                ))}
                <StyledLegendText>More</StyledLegendText>
            </StyledLegend>
        </>
    );
};

export default StreakGrid;
