import '@testing-library/jest-dom';

import {
    act,
    fireEvent,
    render,
    screen,
    waitFor,
} from '@testing-library/react';
import React, { useState } from 'react';

import UnifiedCalendar, { UnifiedCalendarProps } from './UnifiedCalendar';

const renderEvent = (event: any) => <div>{event.title}</div>;

const defaultProps: UnifiedCalendarProps<any> = {
    events: [],
    eventRenderer: renderEvent,
    shouldShowControls: true,
    date: new Date(),
    onDateChange: jest.fn(),
    loading: false,
    onViewChange: jest.fn(),
};

describe('UnifiedCalendar', () => {
    it('renders UnifiedCalendar without crashing', async () => {
        render(<UnifiedCalendar {...defaultProps} />);
        await waitFor(() => {
            expect(screen.getByText('Today')).toBeInTheDocument();
        });
    });

    it('renders WeeklyCalendar when default view is weekly', async () => {
        render(<UnifiedCalendar {...defaultProps} view="weekly" />);
        await waitFor(() => {
            expect(
                screen.getByLabelText(
                    /Weekly Calendar for the week starting from/i
                )
            ).toBeInTheDocument();
        });
    });

    it('renders MonthlyCalendar when default view is monthly', async () => {
        render(<UnifiedCalendar {...defaultProps} view="monthly" />);
        await waitFor(() => {
            expect(
                screen.getByLabelText(/Monthly Calendar for the month/i)
            ).toBeInTheDocument();
        });
    });

    it('switch from monthlyCalendar to weeklyCalendar when clicked switch', async () => {
        render(<UnifiedCalendar {...defaultProps} view="monthly" />);
        await waitFor(() => {
            const weeklyButton = screen.getByText('weekly');
            expect(weeklyButton).toBeInTheDocument();
            fireEvent.click(weeklyButton);
            expect(defaultProps.onViewChange).toHaveBeenCalledWith('weekly');
        });
    });

    it('switch from weeklyCalendar to monthlyCalenda when clicked switch', async () => {
        render(<UnifiedCalendar {...defaultProps} view="weekly" />);
        await waitFor(() => {
            const weeklyButton = screen.getByText('monthly');
            expect(weeklyButton).toBeInTheDocument();
            fireEvent.click(weeklyButton);
            expect(defaultProps.onViewChange).toHaveBeenCalledWith('monthly');
        });
    });

    it('applies custom class name', async () => {
        render(
            <UnifiedCalendar
                {...defaultProps}
                view="weekly"
                className="custom-class"
            />
        );
        await waitFor(() => {
            expect(
                screen.getByLabelText(
                    /Weekly Calendar for the week starting from/i
                )
            ).toHaveClass('custom-class');
        });
    });

    describe('date changes', () => {
        window.scrollTo = jest.fn();

        const settle = () => act(async () => {});

        const renderCalendar = (
            props: Partial<UnifiedCalendarProps<any>> = {}
        ) => {
            const handleDateChange = jest.fn();
            const utils = render(
                <UnifiedCalendar
                    {...defaultProps}
                    onDateChange={handleDateChange}
                    {...props}
                />
            );
            const [previous, next] = screen.getAllByLabelText(/^Go to/);
            return { handleDateChange, previous, next, ...utils };
        };

        it('reports the new date in the weekly view', async () => {
            const { handleDateChange, previous, next } = renderCalendar({
                view: 'weekly',
                date: new Date(2024, 4, 15, 10),
            });
            await settle();
            expect(handleDateChange.mock.calls).toEqual([
                [new Date(2024, 4, 15, 10)],
            ]);
            fireEvent.click(next);
            expect(handleDateChange).toHaveBeenLastCalledWith(
                new Date(2024, 4, 22, 10)
            );
            fireEvent.click(previous);
            fireEvent.click(previous);
            expect(handleDateChange).toHaveBeenLastCalledWith(
                new Date(2024, 4, 8, 10)
            );
            expect(
                screen.getByLabelText(
                    'Weekly Calendar for the week starting from Sun, 5 May 2024'
                )
            ).toBeInTheDocument();
        });

        it('goes one week back from a Saturday afternoon', async () => {
            const { previous } = renderCalendar({
                view: 'weekly',
                date: new Date(2024, 4, 18, 18),
            });
            await settle();
            fireEvent.click(previous);
            expect(
                screen.getByLabelText(
                    'Weekly Calendar for the week starting from Sun, 5 May 2024'
                )
            ).toBeInTheDocument();
        });

        it.each([
            ['next', new Date(2024, 0, 31), new Date(2024, 1, 29), 'Feb'],
            ['previous', new Date(2024, 2, 31), new Date(2024, 1, 29), 'Feb'],
            ['previous', new Date(2024, 2, 1), new Date(2024, 1, 1), 'Feb'],
            ['next', new Date(2023, 11, 15), new Date(2024, 0, 15), 'Jan'],
        ])(
            'goes one month to the %s from %s',
            async (direction, date, expected, label) => {
                const { handleDateChange, previous, next } = renderCalendar({
                    view: 'monthly',
                    date,
                });
                await settle();
                fireEvent.click(direction === 'next' ? next : previous);
                expect(handleDateChange).toHaveBeenLastCalledWith(expected);
                expect(screen.getByText(`${label} 2024`)).toBeInTheDocument();
            }
        );

        it('works with a parent that makes a new date on each render', async () => {
            const Parent = () => {
                const [time, setTime] = useState(
                    new Date(2024, 4, 15).getTime()
                );
                return (
                    <UnifiedCalendar
                        {...defaultProps}
                        view="monthly"
                        date={new Date(time)}
                        onDateChange={(date) => setTime(date.getTime())}
                    />
                );
            };
            render(<Parent />);
            await settle();
            fireEvent.click(screen.getAllByLabelText(/^Go to/)[1]);
            expect(screen.getByText('Jun 2024')).toBeInTheDocument();
            fireEvent.click(screen.getAllByLabelText(/^Go to/)[1]);
            expect(screen.getByText('Jul 2024')).toBeInTheDocument();
        });

        it('keeps the shown month when it renders again without a date', async () => {
            const { next, rerender } = renderCalendar({
                view: 'monthly',
                date: undefined,
            });
            await settle();
            fireEvent.click(next);
            const label = screen.getByLabelText(/^Monthly Calendar/);
            const before = label.getAttribute('aria-label');
            rerender(
                <UnifiedCalendar
                    {...defaultProps}
                    view="monthly"
                    date={undefined}
                />
            );
            expect(
                screen
                    .getByLabelText(/^Monthly Calendar/)
                    .getAttribute('aria-label')
            ).toBe(before);
        });
    });
});
