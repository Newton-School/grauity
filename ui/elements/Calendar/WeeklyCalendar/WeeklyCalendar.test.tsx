import '@testing-library/jest-dom';

import {
    act,
    fireEvent,
    render,
    screen,
    waitFor,
} from '@testing-library/react';
import React from 'react';

import { getCurrentWeek } from '../utils';
import { WeeklyCalendarProps } from './types';
import { getWeekOffsetByDate } from './utils';
import WeeklyCalendar from './WeeklyCalendar';

const renderEvent = (event: any) => <div>{event.title}</div>;

const defaultProps: WeeklyCalendarProps<any> = {
    events: [],
    eventRenderer: renderEvent,
    shouldShowWeekControls: true,
    weekOffset: 0,
    onWeekChange: jest.fn(),
};

describe('WeeklyCalendar', () => {
    window.scrollTo = jest.fn();
    it('renders the WeeklyCalendar component', async () => {
        render(<WeeklyCalendar {...defaultProps} />);
        await waitFor(() => {
            expect(
                screen.getByLabelText(
                    /Weekly Calendar for the week starting from/i
                )
            ).toBeInTheDocument();
        });
    });

    // Week Controls
    it('renders the week controls', async () => {
        render(<WeeklyCalendar {...defaultProps} />);
        await waitFor(() => {
            expect(
                screen.getAllByLabelText(/Go to week starting from/i)
            ).toHaveLength(2);
            expect(screen.getByText('Today')).toBeInTheDocument();
        });
    });
    it('calls onWeekChange with -1 when "Previous" is clicked', async () => {
        render(<WeeklyCalendar {...defaultProps} />);
        fireEvent.click(
            screen.getAllByLabelText(/Go to week starting from/i)[0]
        );
        await waitFor(() => {
            expect(defaultProps.onWeekChange).toHaveBeenCalledWith(-1);
        });
    });
    it('calls onWeekChange with 1 when "Next" is clicked', async () => {
        render(<WeeklyCalendar {...defaultProps} />);
        fireEvent.click(
            screen.getAllByLabelText(/Go to week starting from/i)[1]
        );
        await waitFor(() => {
            expect(defaultProps.onWeekChange).toHaveBeenCalledWith(1);
        });
    });
    it('calls onWeekChange with 0 when "Today" is clicked', async () => {
        render(<WeeklyCalendar {...defaultProps} />);
        fireEvent.click(screen.getByText('Today'));
        await waitFor(() => {
            expect(defaultProps.onWeekChange).toHaveBeenCalledWith(0);
        });
    });

    it('applies custom class name', async () => {
        render(<WeeklyCalendar {...defaultProps} className="custom-class" />);
        await waitFor(() => {
            expect(
                screen.getByLabelText(
                    /Weekly Calendar for the week starting from/i
                )
            ).toHaveClass('custom-class');
        });
    });

    it('reports the first day of the new week', async () => {
        const handleDateChange = jest.fn();
        const handleWeekChange = jest.fn();
        render(
            <WeeklyCalendar
                {...defaultProps}
                weekOffset={undefined}
                date={new Date(2024, 4, 15)}
                onDateChange={handleDateChange}
                onWeekChange={handleWeekChange}
            />
        );
        await act(async () => {});
        expect(handleDateChange).toHaveBeenLastCalledWith(
            new Date(2024, 4, 12)
        );
        fireEvent.click(
            screen.getAllByLabelText(/Go to week starting from/i)[1]
        );
        expect(handleDateChange).toHaveBeenLastCalledWith(
            new Date(2024, 4, 19)
        );
        fireEvent.click(
            screen.getAllByLabelText(/Go to week starting from/i)[0]
        );
        fireEvent.click(
            screen.getAllByLabelText(/Go to week starting from/i)[0]
        );
        expect(handleDateChange).toHaveBeenLastCalledWith(new Date(2024, 4, 5));
    });

    it('finds the right week for each day of a year', () => {
        const [sunday] = getCurrentWeek();
        for (let day = -200; day <= 200; day += 1) {
            const date = new Date(
                sunday.getFullYear(),
                sunday.getMonth(),
                sunday.getDate() + day
            );
            expect(getWeekOffsetByDate(date)).toBe(Math.floor(day / 7));
        }
    });
});
