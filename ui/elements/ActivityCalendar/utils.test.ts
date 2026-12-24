import {
    addDays,
    createDateFormatter,
    getDatesBetween,
    getTargetDate,
    getWeekday,
    getWeekOffset,
    isValidDate,
} from './utils';

describe('ActivityCalendar date helpers', () => {
    it.each([
        ['2026-03-08', '2026-03-09'],
        ['2026-11-01', '2026-11-02'],
        ['2026-03-29', '2026-03-30'],
        ['2026-10-25', '2026-10-26'],
        ['2024-02-28', '2024-02-29'],
        ['2026-02-28', '2026-03-01'],
        ['2026-12-31', '2027-01-01'],
    ])('adds one calendar day to %s', (date, next) => {
        expect(addDays(date, 1)).toBe(next);
        expect(addDays(next, -1)).toBe(date);
    });

    it('lists each date of a year once across clock changes', () => {
        const dates = getDatesBetween('2026-01-01', '2026-12-31');
        expect(dates).toHaveLength(365);
        expect(new Set(dates).size).toBe(365);
        expect(dates[0]).toBe('2026-01-01');
        expect(dates[364]).toBe('2026-12-31');
    });

    it('returns no dates when the start is after the end', () => {
        expect(getDatesBetween('2026-02-01', '2026-01-01')).toEqual([]);
        expect(getDatesBetween('bad', '2026-01-01')).toEqual([]);
    });

    it.each([
        ['2026-02-28', true],
        ['2026-02-30', false],
        ['2026-13-01', false],
        ['2026-2-1', false],
        ['2026-02-01T00:00:00Z', false],
        ['', false],
        [undefined, false],
    ])('validates %s as %s', (date, isValid) => {
        expect(isValidDate(date)).toBe(isValid);
    });

    it('reads the weekday and format from the date, not the time zone', () => {
        expect(getWeekday('2026-12-24')).toBe(4);
        expect(getWeekOffset('2026-12-27', 0)).toBe(0);
        expect(getWeekOffset('2026-12-27', 1)).toBe(6);
        const format = createDateFormatter('en-US', { dateStyle: 'long' });
        expect(format('2026-03-01')).toBe('March 1, 2026');
    });

    it.each([
        ['ArrowUp', false, '2026-01-13'],
        ['ArrowDown', false, '2026-01-15'],
        ['ArrowLeft', false, '2026-01-07'],
        ['ArrowRight', false, '2026-01-21'],
        ['Home', false, '2026-01-07'],
        ['End', false, '2026-01-28'],
        ['Home', true, '2026-01-01'],
        ['End', true, '2026-01-31'],
        ['Enter', false, null],
        ['a', false, null],
    ])('%s (whole range %s) moves to %s', (key, isWholeRange, expected) => {
        expect(
            getTargetDate(
                key,
                isWholeRange,
                '2026-01-14',
                '2026-01-01',
                '2026-01-31'
            )
        ).toBe(expected);
    });

    it.each([
        ['ArrowUp', '2026-01-01'],
        ['ArrowLeft', '2026-01-05'],
        ['ArrowDown', '2026-01-31'],
        ['ArrowRight', '2026-01-28'],
    ])('%s stays on %s at the edge', (key, date) => {
        expect(
            getTargetDate(key, false, date, '2026-01-01', '2026-01-31')
        ).toBe(date);
    });
});
