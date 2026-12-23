import { CalendarView } from '../types';
import { addDays, addMonths } from '../utils';

export const shiftDateByView = (
    date: Date,
    view: CalendarView,
    amount: number
): Date =>
    view === 'monthly' ? addMonths(date, amount) : addDays(date, amount * 7);
