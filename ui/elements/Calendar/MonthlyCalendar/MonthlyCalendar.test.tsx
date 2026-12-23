import '@testing-library/jest-dom';

import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import React from 'react';

import MonthlyCalendar from './MonthlyCalendar';
import { MonthlyCalendarProps } from './types';

const renderEvent = (event: any) => <div>{event.title}</div>;

const defaultProps: MonthlyCalendarProps<any> = {
    events: [],
    eventRenderer: renderEvent,
    shouldShowMonthControls: true,
    date: new Date(),
    onDateChange: jest.fn(),
    loading: false,
    renderDayItem: null,
};

describe('MonthlyCalendar', () => {
    it('renders the MonthlyCalendar component', async () => {
        render(<MonthlyCalendar {...defaultProps} />);
        await waitFor(() => {
            expect(screen.getByText('Today')).toBeInTheDocument();
        });
    });

    it('renders controls disabled when loading is true', async () => {
        render(
            <MonthlyCalendar
                {...defaultProps}
                loading
                shouldShowMonthControls
            />
        );
        expect(screen.getByText('Today').parentElement).toBeDisabled();
    });

    it('should call onDateChange when clicking on the next month button', async () => {
        render(<MonthlyCalendar {...defaultProps} />);
        fireEvent.click(screen.getAllByLabelText(/Go to month/i)[0]);
        await waitFor(() => {
            expect(defaultProps.onDateChange).toHaveBeenCalled();
        });
    });
    it('should call onDateChange when clicking on the previous month button', async () => {
        render(<MonthlyCalendar {...defaultProps} />);
        fireEvent.click(screen.getAllByLabelText(/Go to month/i)[1]);
        await waitFor(() => {
            expect(defaultProps.onDateChange).toHaveBeenCalled();
        });
    });
    it('should call onDateChange when clicking on the today button', async () => {
        render(<MonthlyCalendar {...defaultProps} />);
        fireEvent.click(screen.getByText('Today'));
        await waitFor(() => {
            expect(defaultProps.onDateChange).toHaveBeenCalled();
        });
    });

    it('renders correctly with renderDayItem', async () => {
        render(
            <MonthlyCalendar
                {...defaultProps}
                renderDayItem={() => <div>Test renderDayItem Call</div>}
                events={[
                    { title: 'Test Event', start: new Date(), end: new Date() },
                ]}
            />
        );
        expect(
            screen.getAllByText('Test renderDayItem Call').length
        ).toBeGreaterThan(0);
    });

    it('applies custom class name', async () => {
        render(<MonthlyCalendar {...defaultProps} className="custom-class" />);
        await waitFor(() => {
            expect(
                screen.getByLabelText(/Monthly Calendar for the month/i)
            ).toHaveClass('custom-class');
        });
    });

    describe('with a fixed today', () => {
        beforeEach(() => {
            jest.useFakeTimers().setSystemTime(new Date(2024, 0, 31, 12));
        });

        afterEach(() => {
            jest.useRealTimers();
        });

        it('does not skip February from 31 January', () => {
            const handleDateChange = jest.fn();
            render(
                <MonthlyCalendar
                    {...defaultProps}
                    date={new Date(2024, 0, 31, 12)}
                    onDateChange={handleDateChange}
                />
            );
            fireEvent.click(screen.getAllByLabelText(/Go to month/i)[1]);
            expect(screen.getByText('Feb 2024')).toBeInTheDocument();
            expect(
                screen.getByLabelText('Monthly Calendar for the month Feb')
            ).toBeInTheDocument();
            expect(handleDateChange).toHaveBeenLastCalledWith(
                new Date(2024, 1, 29, 12)
            );
            fireEvent.click(screen.getAllByLabelText(/Go to month/i)[1]);
            expect(screen.getByText('Mar 2024')).toBeInTheDocument();
        });

        it('marks the days of the shown month as active', () => {
            render(
                <MonthlyCalendar
                    {...defaultProps}
                    date={new Date(2024, 1, 10)}
                />
            );
            const cell =
                screen.getAllByText('10')[0].parentElement.parentElement;
            expect(cell).toHaveStyle(
                'background: var(--bg-subtle-primary-default, #ffffff)'
            );
        });

        it('keeps the shown month when it renders again without a date', () => {
            const props = { ...defaultProps, date: undefined as Date };
            const { rerender } = render(<MonthlyCalendar {...props} />);
            fireEvent.click(screen.getAllByLabelText(/Go to month/i)[1]);
            jest.advanceTimersByTime(1000);
            rerender(<MonthlyCalendar {...props} />);
            expect(screen.getByText('Feb 2024')).toBeInTheDocument();
        });
    });

    it('does not change the order of the events array', () => {
        const now = new Date();
        const at = (hour: number) =>
            new Date(now.getFullYear(), now.getMonth(), 15, hour);
        const events = [
            { id: 1, title: 'Late', start: at(15), end: at(16) },
            { id: 2, title: 'Early', start: at(9), end: at(10) },
        ];
        const order: string[] = [];
        render(
            <MonthlyCalendar
                {...defaultProps}
                events={Object.freeze(events) as typeof events}
                eventRenderer={(event: any) => {
                    order.push(event.title);
                    return <div>{event.title}</div>;
                }}
            />
        );
        expect(events.map(({ title }) => title)).toEqual(['Late', 'Early']);
        expect(order.slice(0, 2)).toEqual(['Early', 'Late']);
    });
});
