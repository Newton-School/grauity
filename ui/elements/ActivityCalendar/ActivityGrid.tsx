import React, { useMemo, useRef, useState } from 'react';

import { useEscapeKey } from '../../../hooks';
import {
    StyledActivityFooter,
    StyledGrid,
    StyledGridScroll,
    StyledLegend,
    StyledLegendText,
    StyledMonth,
} from './ActivityCalendar.styles';
import ActivityRow from './ActivityRow';
import { useActivityCalendarSlot } from './config';
import { LEVELS } from './constants';
import { ActivityViewProps } from './types';
import {
    createDateFormatter,
    getMonthSpans,
    getTargetDate,
    getWeekdayRows,
    toDay,
} from './utils';

const getEventDate = (event: React.SyntheticEvent) =>
    (event.target as HTMLElement).closest<HTMLElement>('[data-date]')?.dataset
        .date ?? null;

const scrollToEnd = (node: HTMLDivElement | null) => {
    if (node) {
        Object.assign(node, { scrollLeft: node.scrollWidth });
    }
};

const ActivityGrid = ({
    cells,
    today,
    weekStartsOn,
    locale,
    showMonthLabels,
    showWeekdayLabels,
    showLegend,
    shouldAnimateOnMount,
    legend,
    footer,
    labels,
    renderTooltip,
    onDayClick,
    ariaLabel,
    summaryId,
}: ActivityViewProps) => {
    const slot = useActivityCalendarSlot();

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

    const handleSelect = (date: string | null) => {
        const cell = cells.find((item) => item.date === date);
        if (cell) {
            onDayClick?.(toDay(cell));
        }
    };

    const handleKeyDown = (event: React.KeyboardEvent) => {
        const date = getEventDate(event);
        if (onDayClick && (event.key === 'Enter' || event.key === ' ')) {
            event.preventDefault();
            handleSelect(date);
            return;
        }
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
            <StyledGridScroll {...slot('gridScroll')} ref={scrollToEnd}>
                <StyledGrid
                    $shouldAnimateOnMount={shouldAnimateOnMount}
                    $isClickable={Boolean(onDayClick)}
                    {...slot('grid')}
                    ref={gridRef}
                    role="grid"
                    aria-label={ariaLabel}
                    aria-describedby={summaryId}
                    aria-readonly="true"
                    onKeyDown={handleKeyDown}
                    onClick={(event) => handleSelect(getEventDate(event))}
                    onFocus={handleFocus}
                    onBlur={() => setTooltipDate(null)}
                    onMouseOver={(event) => setTooltipDate(getEventDate(event))}
                    onMouseLeave={() => setTooltipDate(null)}
                >
                    {showMonthLabels && (
                        <thead aria-hidden="true">
                            <tr>
                                {showWeekdayLabels && (
                                    <StyledMonth {...slot('month')} />
                                )}
                                {months.map(({ date, span, text }) => (
                                    <StyledMonth
                                        {...slot('month')}
                                        key={date}
                                        colSpan={span}
                                    >
                                        {text}
                                    </StyledMonth>
                                ))}
                            </tr>
                        </thead>
                    )}
                    <tbody>
                        {rows.map((row, weekday) => {
                            const keepInRow = (date: string | null) =>
                                row.some((cell) => cell?.date === date)
                                    ? date
                                    : null;
                            return (
                                <ActivityRow
                                    key={weekdays[weekday] || weekday}
                                    cells={row}
                                    weekday={
                                        weekday % 2 === 1
                                            ? weekdays[weekday]
                                            : ''
                                    }
                                    showWeekdayLabel={showWeekdayLabels}
                                    today={today}
                                    tabbableDate={keepInRow(tabbableDate)}
                                    tooltipDate={keepInRow(tooltipDate)}
                                    renderTooltip={renderTooltip}
                                />
                            );
                        })}
                    </tbody>
                </StyledGrid>
            </StyledGridScroll>
            {(showLegend || footer) && (
                <StyledActivityFooter {...slot('footer')}>
                    {footer}
                    {showLegend &&
                        (legend ?? (
                            <StyledLegend
                                {...slot('legend')}
                                aria-hidden="true"
                            >
                                <StyledLegendText {...slot('legendText')}>
                                    {labels.less}
                                </StyledLegendText>
                                {LEVELS.map((level) => (
                                    <span
                                        {...slot('day')}
                                        key={level}
                                        data-day={level}
                                    />
                                ))}
                                <StyledLegendText {...slot('legendText')}>
                                    {labels.more}
                                </StyledLegendText>
                            </StyledLegend>
                        ))}
                </StyledActivityFooter>
            )}
        </>
    );
};

export default ActivityGrid;
