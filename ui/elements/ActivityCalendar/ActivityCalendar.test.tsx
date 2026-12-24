import '@testing-library/jest-dom';

import {
    act,
    createEvent,
    fireEvent,
    render,
    screen,
    within,
} from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import ActivityCalendar, { ActivityCalendarProps, ActivityDay } from '.';

const days: ActivityDay[] = [
    { date: '2026-01-05', level: 1, count: 1 },
    { date: '2026-01-06', level: 2, count: 4 },
    { date: '2026-01-07', level: 4, count: 12 },
    { date: '2026-01-20', level: 3 },
];

const setup = (props: Partial<ActivityCalendarProps> = {}) =>
    render(
        <ActivityCalendar
            days={days}
            startDate="2026-01-01"
            endDate="2026-01-31"
            {...props}
        />
    );

const getCell = (date: string) =>
    document.querySelector<HTMLElement>(`[data-date="${date}"]`);

const flush = () => act(async () => {});

describe('ActivityCalendar grid', () => {
    it('renders one cell for each day, by weekday row', () => {
        setup();
        const grid = screen.getByRole('grid', { name: 'Activity calendar' });
        expect(screen.getAllByRole('gridcell')).toHaveLength(31);
        const rows = Array.from(grid.querySelectorAll('tbody tr'));
        expect(rows).toHaveLength(7);
        expect(
            Array.from(rows[0].querySelectorAll('[data-date]')).map((cell) =>
                cell.getAttribute('data-date')
            )
        ).toEqual(['2026-01-04', '2026-01-11', '2026-01-18', '2026-01-25']);
    });

    it('starts the week on Monday when asked', () => {
        setup({ weekStartsOn: 1 });
        const firstRow = screen.getByRole('grid').querySelector('tbody tr');
        expect(
            firstRow.querySelector('[data-date]').getAttribute('data-date')
        ).toBe('2026-01-05');
    });

    it('labels days with the count, the level and the full date', () => {
        setup();
        expect(getCell('2026-01-05')).toHaveAttribute(
            'aria-label',
            '1 activity on Monday, January 5, 2026'
        );
        expect(getCell('2026-01-06')).toHaveAttribute(
            'aria-label',
            '4 activities on Tuesday, January 6, 2026'
        );
        expect(getCell('2026-01-20')).toHaveAttribute(
            'aria-label',
            'Active on Tuesday, January 20, 2026'
        );
        expect(getCell('2026-01-01')).toHaveAttribute(
            'aria-label',
            'No activity on Thursday, January 1, 2026'
        );
    });

    it('describes the grid with a text summary', () => {
        setup();
        expect(screen.getByRole('grid')).toHaveAccessibleDescription(
            '4 active days from January 1, 2026 to January 31, 2026. Longest streak: 3 days.'
        );
    });

    it('accepts a custom summary and day label', () => {
        setup({
            summary: '3 day streak with one freeze',
            getDayLabel: ({ date, level }) => `${date} level ${level}`,
        });
        expect(screen.getByRole('grid')).toHaveAccessibleDescription(
            '3 day streak with one freeze'
        );
        expect(getCell('2026-01-07')).toHaveAttribute(
            'aria-label',
            '2026-01-07 level 4'
        );
    });

    it('shows month labels and a year by default', () => {
        setup({ startDate: undefined, endDate: '2026-12-31' });
        expect(screen.getAllByRole('gridcell')).toHaveLength(365);
        const header = screen.getByRole('grid').querySelector('thead');
        expect(header.textContent).toBe('JanFebMarAprMayJunJulAugSepOctNovDec');
        const width = Array.from(header.querySelectorAll('td'))
            .slice(1)
            .reduce((total, cell) => total + cell.colSpan, 0);
        const firstRow = screen.getByRole('grid').querySelector('tbody tr');
        expect(width).toBe(firstRow.children.length - 1);
    });

    it('clamps levels and treats bad levels as zero', () => {
        setup({
            days: [
                { date: '2026-01-01', level: 9 },
                { date: '2026-01-02', level: -2 },
                { date: '2026-01-03', level: NaN },
            ],
        });
        expect(getCell('2026-01-01')).toHaveAttribute('data-level', '4');
        expect(getCell('2026-01-02')).toHaveAttribute('data-level', '0');
        expect(getCell('2026-01-03')).toHaveAttribute('data-level', '0');
    });

    it('marks today', () => {
        setup({ today: '2026-01-31' });
        expect(getCell('2026-01-31')).toHaveAttribute('aria-current', 'date');
        expect(document.querySelectorAll('[aria-current]')).toHaveLength(1);
    });

    it('has one tab stop that starts at the last day', () => {
        setup();
        expect(
            screen
                .getAllByRole('gridcell')
                .filter((cell) => cell.tabIndex === 0)
        ).toEqual([getCell('2026-01-31')]);
    });

    it('moves with the keyboard and keeps one tab stop', async () => {
        setup();
        act(() => getCell('2026-01-31').focus());
        const press = (key: string, init = {}) =>
            fireEvent.keyDown(document.activeElement, { key, ...init });
        press('ArrowUp');
        expect(getCell('2026-01-30')).toHaveFocus();
        press('ArrowLeft');
        expect(getCell('2026-01-23')).toHaveFocus();
        press('ArrowDown');
        expect(getCell('2026-01-24')).toHaveFocus();
        press('ArrowRight');
        expect(getCell('2026-01-31')).toHaveFocus();
        press('ArrowRight');
        expect(getCell('2026-01-31')).toHaveFocus();
        press('Home');
        expect(getCell('2026-01-03')).toHaveFocus();
        press('End');
        expect(getCell('2026-01-31')).toHaveFocus();
        press('Home', { ctrlKey: true });
        expect(getCell('2026-01-01')).toHaveFocus();
        expect(getCell('2026-01-01')).toHaveAttribute('tabindex', '0');
        expect(getCell('2026-01-31')).toHaveAttribute('tabindex', '-1');
        await flush();
    });

    it('stops the page from scrolling only for its own keys', async () => {
        setup();
        const cell = getCell('2026-01-10');
        const arrow = createEvent.keyDown(cell, { key: 'ArrowDown' });
        fireEvent(cell, arrow);
        expect(arrow.defaultPrevented).toBe(true);
        const tab = createEvent.keyDown(cell, { key: 'Tab' });
        fireEvent(cell, tab);
        expect(tab.defaultPrevented).toBe(false);
        await flush();
    });

    it('shows one tooltip on hover and hides it on leave', async () => {
        setup();
        fireEvent.mouseOver(getCell('2026-01-06'));
        await flush();
        expect(screen.getByRole('tooltip')).toHaveTextContent(
            '4 activities on Tuesday, January 6, 2026'
        );
        fireEvent.mouseOver(getCell('2026-01-07'));
        await flush();
        expect(screen.getAllByRole('tooltip')).toHaveLength(1);
        expect(screen.getByRole('tooltip')).toHaveTextContent('12 activities');
        fireEvent.mouseLeave(screen.getByRole('grid'));
        expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    });

    it('shows the tooltip on focus and hides it on Escape and blur', async () => {
        setup();
        const cell = getCell('2026-01-06');
        act(() => cell.focus());
        await flush();
        expect(screen.getByRole('tooltip')).toBeInTheDocument();
        fireEvent.keyDown(cell, { key: 'Escape' });
        expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
        expect(cell).toHaveFocus();
        act(() => cell.blur());
        act(() => cell.focus());
        await flush();
        expect(screen.getByRole('tooltip')).toBeInTheDocument();
        act(() => cell.blur());
        expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    });

    it('moves the tab stop back into range when the range changes', async () => {
        const { rerender } = setup();
        act(() => getCell('2026-01-05').focus());
        await flush();
        rerender(
            <ActivityCalendar
                days={days}
                startDate="2026-02-01"
                endDate="2026-02-10"
            />
        );
        expect(getCell('2026-02-10')).toHaveAttribute('tabindex', '0');
    });

    it('removes the tooltip on unmount', async () => {
        const { unmount } = setup();
        fireEvent.mouseOver(getCell('2026-01-06'));
        await flush();
        unmount();
        expect(document.querySelector('[role="tooltip"]')).toBeNull();
    });
});

describe('ActivityCalendar week', () => {
    it('renders seven days as a list with text for each day', () => {
        setup({ variant: 'week', endDate: '2026-01-07', today: '2026-01-07' });
        const items = within(
            screen.getByRole('list', { name: 'Activity calendar' })
        ).getAllByRole('listitem');
        expect(items).toHaveLength(7);
        expect(items[0]).toHaveTextContent(
            'No activity on Sunday, January 4, 2026'
        );
        expect(items[3]).toHaveTextContent('12 activities on Wednesday');
        expect(items[3]).toHaveAttribute('aria-current', 'date');
        expect(items[4]).toHaveTextContent('Thursday, not reached yet');
        expect(screen.getAllByTestId('testid-icon')).toHaveLength(3);
        expect(screen.getByRole('list')).toHaveAccessibleDescription(
            '3 active days from January 4, 2026 to January 7, 2026. Longest streak: 3 days.'
        );
    });

    it('starts on Monday when asked', () => {
        setup({ variant: 'week', endDate: '2026-01-04', weekStartsOn: 1 });
        expect(screen.getAllByRole('listitem')[0]).toHaveTextContent(
            'Monday, December 29, 2025'
        );
    });

    it('shows a tooltip on hover', async () => {
        setup({ variant: 'week', endDate: '2026-01-07' });
        fireEvent.mouseEnter(getCell('2026-01-06'));
        await flush();
        expect(screen.getByRole('tooltip')).toHaveTextContent('4 activities');
    });
});

describe('ActivityCalendar edges', () => {
    it.each([
        { endDate: 'not a date' },
        { endDate: undefined },
        { startDate: '2026-02-30' },
        { startDate: '2026-02-10' },
    ])('renders nothing for an unusable range: %j', (props) => {
        const { container } = setup(props);
        expect(container).toBeEmptyDOMElement();
    });

    it.each([[[]], [null], [undefined]])('renders with days %j', (list) => {
        setup({ days: list });
        expect(screen.getByRole('grid')).toHaveAccessibleDescription(
            /^0 active days .* Longest streak: 0 days\.$/
        );
    });

    it('renders a single day', () => {
        setup({ startDate: '2026-01-05', endDate: '2026-01-05' });
        expect(screen.getAllByRole('gridcell')).toHaveLength(1);
        expect(screen.getByRole('grid')).toHaveAccessibleDescription(
            /^1 active day .* Longest streak: 1 day\.$/
        );
    });

    it('forwards the ref, spreads DOM props and renders on the server', () => {
        const ref = React.createRef<HTMLDivElement>();
        setup({ id: 'streak', className: 'custom' });
        render(
            <ActivityCalendar
                ref={ref}
                days={days}
                endDate="2026-01-31"
                id="second"
            />
        );
        expect(ref.current).toHaveAttribute('id', 'second');
        expect(
            renderToString(
                <ActivityCalendar days={days} endDate="2026-01-31" />
            )
        ).toContain('12 activities');
    });
});
