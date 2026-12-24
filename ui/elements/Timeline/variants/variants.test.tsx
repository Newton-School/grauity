import '@testing-library/jest-dom';

import { act, fireEvent, render, screen, within } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import Timeline from '..';
import { TimelineItemData, TimelineProps, TimelineVariant } from '../types';
import { getRulerScale } from './dateScale';
import { getBendPath, getMetroMap } from './metroMap';

const items: TimelineItemData[] = [
    {
        id: 'plan',
        title: 'Plan',
        description: 'The scope is final.',
        timestamp: '1 Jan',
        dateTime: '2026-01-01',
        status: 'completed',
        track: 'design',
        attachments: [{ label: 'Brief', href: '#brief' }],
    },
    {
        id: 'build',
        title: 'Build',
        timestamp: '1 Mar',
        dateTime: '2026-03-01',
        status: 'current',
        track: ['design', 'product'],
    },
    {
        id: 'launch',
        title: 'Launch',
        timestamp: '1 May',
        dateTime: '2026-05-01',
        status: 'pending',
        track: 'product',
    },
];

const LISTS: TimelineVariant[] = ['line', 'river', 'metro'];
const TABS: TimelineVariant[] = ['orbit', 'tunnel', 'ruler'];

const renderTimeline = (props: Partial<TimelineProps> = {}) =>
    render(<Timeline items={items} ariaLabel="Launch plan" {...props} />);

const mockFocusVisible = () => {
    const { matches } = Element.prototype;
    return jest
        .spyOn(Element.prototype, 'matches')
        .mockImplementation(function match(this: Element, selector: string) {
            return selector === ':focus-visible'
                ? this === document.activeElement
                : matches.call(this, selector);
        });
};

const focus = (element: HTMLElement) => {
    const matches = mockFocusVisible();
    act(() => element.focus());
    matches.mockRestore();
};

const mockBrowserFocus = () => {
    const { focus: focusElement } = HTMLElement.prototype;
    return jest
        .spyOn(HTMLElement.prototype, 'focus')
        .mockImplementation(function focusVisible(
            this: HTMLElement,
            options?: Parameters<HTMLElement['focus']>[0]
        ) {
            if (window.getComputedStyle(this).visibility !== 'hidden') {
                focusElement.call(this, options);
            }
        });
};

const selected = () => screen.getByRole('tab', { selected: true });

describe('Timeline variants', () => {
    let consoleError: jest.SpyInstance;

    beforeEach(() => {
        consoleError = jest.spyOn(console, 'error');
    });

    afterEach(() => {
        expect(consoleError).not.toHaveBeenCalled();
        consoleError.mockRestore();
    });

    describe.each(LISTS)('%s', (variant) => {
        it('is an ordered list with a current step', () => {
            renderTimeline({ variant });
            const list = screen.getByRole('list', { name: 'Launch plan' });
            const entries = Array.from(list.children);
            expect(list.tagName).toBe('OL');
            expect(entries).toHaveLength(3);
            expect(entries[1]).toHaveAttribute('aria-current', 'step');
            expect(entries[0]).toHaveTextContent('Completed');
            expect(screen.getByRole('link', { name: 'Brief' })).toHaveAttribute(
                'href',
                '#brief'
            );
        });

        it('shows more items on request', () => {
            renderTimeline({ variant, maxVisibleItems: 1 });
            expect(screen.queryByText('Launch')).not.toBeInTheDocument();
            fireEvent.click(screen.getByRole('button', { name: /Show more/ }));
            expect(screen.getByText('Launch')).toBeInTheDocument();
        });
    });

    describe.each(TABS)('%s', (variant) => {
        it('selects the current item and shows its panel', () => {
            renderTimeline({ variant });
            expect(
                screen.getByRole('tablist', { name: 'Launch plan' })
            ).toBeInTheDocument();
            expect(selected()).toHaveAccessibleName('Build Current');
            const panel = document.getElementById(
                selected().getAttribute('aria-controls')
            );
            expect(panel).toHaveAttribute('role', 'tabpanel');
            expect(panel).toHaveTextContent('Build');
            expect(panel).not.toHaveAttribute('aria-hidden');
        });

        it('moves with the keyboard and keeps one tab stop', () => {
            const onActiveIndexChange = jest.fn();
            renderTimeline({ variant, onActiveIndexChange });
            fireEvent.keyDown(selected(), { key: 'ArrowRight' });
            expect(selected()).toHaveAccessibleName('Launch Pending');
            expect(selected()).toHaveFocus();
            fireEvent.keyDown(selected(), { key: 'ArrowRight' });
            expect(onActiveIndexChange).toHaveBeenCalledTimes(1);
            fireEvent.keyDown(selected(), { key: 'Home' });
            expect(onActiveIndexChange).toHaveBeenLastCalledWith(0);
            fireEvent.keyDown(selected(), { key: 'End' });
            expect(onActiveIndexChange).toHaveBeenLastCalledWith(2);
            fireEvent.keyDown(selected(), { key: 'a' });
            expect(onActiveIndexChange).toHaveBeenCalledTimes(3);
            expect(
                screen.getAllByRole('tab').filter((tab) => tab.tabIndex === 0)
            ).toHaveLength(1);
        });

        it('supports the controlled state', () => {
            const onActiveIndexChange = jest.fn();
            renderTimeline({ variant, activeIndex: 0, onActiveIndexChange });
            fireEvent.click(screen.getAllByRole('tab')[2]);
            expect(onActiveIndexChange).toHaveBeenCalledWith(2);
            expect(selected()).toHaveAccessibleName('Plan Completed');
        });

        it('limits an index that is out of range', () => {
            renderTimeline({ variant, activeIndex: 40 });
            expect(selected()).toHaveAccessibleName('Launch Pending');
        });

        it('previews an item on hover', () => {
            jest.useFakeTimers();
            renderTimeline({ variant });
            const tab = screen.getAllByRole('tab')[0];
            fireEvent(tab, new MouseEvent('pointerenter'));
            act(() => {
                jest.advanceTimersByTime(300);
            });
            const card = document.getElementById(
                tab.getAttribute('aria-describedby')
            );
            expect(card).toHaveTextContent('The scope is final.');
            jest.useRealTimers();
        });
    });

    it.each([...LISTS, ...TABS])('renders %s on the server', (variant) => {
        expect(
            renderToString(<Timeline items={items} variant={variant} />)
        ).toContain('Launch');
    });

    it.each([...LISTS, ...TABS])('takes children in %s', (variant) => {
        render(
            <Timeline variant={variant}>
                <Timeline.Item title="First" className="mine" />
                <Timeline.Item title="Second" />
            </Timeline>
        );
        expect(screen.getAllByText('First').length).toBeGreaterThan(0);
        expect(document.querySelector('.mine')).toBeInTheDocument();
    });

    it.each([...LISTS, ...TABS])('renders one item in %s', (variant) => {
        renderTimeline({ variant, items: [{ title: 'Only' }] });
        expect(screen.getAllByText('Only').length).toBeGreaterThan(0);
    });

    it('shows the skeleton for each variant', () => {
        renderTimeline({ variant: 'orbit', loading: true });
        expect(screen.queryByRole('tab')).not.toBeInTheDocument();
        expect(screen.getByRole('list')).toBeInTheDocument();
    });

    it('selects the closest item on a click on the ruler', () => {
        renderTimeline({ variant: 'ruler' });
        const scale = screen.getByRole('tablist');
        jest.spyOn(scale, 'getBoundingClientRect').mockReturnValue({
            left: 0,
            width: 100,
        } as DOMRect);
        fireEvent.click(scale, { clientX: 92 });
        expect(selected()).toHaveAccessibleName('Launch Pending');
        fireEvent.click(scale, { clientX: 4 });
        expect(selected()).toHaveAccessibleName('Plan Completed');
    });

    it('keeps the selection on a click inside a preview of the ruler', () => {
        jest.useFakeTimers();
        renderTimeline({ variant: 'ruler' });
        jest.spyOn(
            screen.getByRole('tablist'),
            'getBoundingClientRect'
        ).mockReturnValue({ left: 0, width: 100 } as DOMRect);
        fireEvent(
            screen.getAllByRole('tab')[0],
            new MouseEvent('pointerenter')
        );
        act(() => {
            jest.advanceTimersByTime(300);
        });
        const texts = screen.getAllByText('The scope is final.');
        const text = texts[texts.length - 1];
        expect(screen.getByRole('tablist')).not.toContainElement(text);
        const move = new MouseEvent('pointermove', {
            bubbles: true,
            buttons: 1,
            clientX: 92,
        });
        fireEvent(text, move);
        fireEvent.click(text, { clientX: 92 });
        expect(selected()).toHaveAccessibleName('Build Current');
        jest.useRealTimers();
    });

    it('keeps focus on the selected tab after a long jump in the orbit', () => {
        renderTimeline({
            variant: 'orbit',
            items: Array.from({ length: 10 }, (_, index) => ({
                title: `Step ${index + 1}`,
            })),
        });
        act(() => selected().focus());
        const mock = mockBrowserFocus();
        fireEvent.keyDown(selected(), { key: 'End' });
        mock.mockRestore();
        expect(selected()).toHaveAccessibleName('Step 10');
        expect(selected()).toHaveFocus();
    });

    it.each(TABS)('keeps the id of an item in %s', (variant) => {
        render(
            <Timeline variant={variant}>
                <Timeline.Item id="first" title="First" />
                <Timeline.Item title="Second" />
            </Timeline>
        );
        const panel = document.getElementById('first');
        expect(panel).toHaveAttribute('role', 'tabpanel');
        expect(selected()).toHaveAttribute('aria-controls', 'first');
        expect(panel).toHaveAttribute('aria-labelledby', selected().id);
    });

    it('calls onClick of an item in the tunnel', () => {
        const onClick = jest.fn();
        render(
            <Timeline variant="tunnel">
                <Timeline.Item id="first" title="First" onClick={onClick} />
                <Timeline.Item id="second" title="Second" onClick={onClick} />
            </Timeline>
        );
        fireEvent.click(document.getElementById('first'));
        expect(onClick).toHaveBeenCalledTimes(1);
        fireEvent.click(document.getElementById('second'));
        expect(onClick).toHaveBeenCalledTimes(2);
        expect(selected()).toHaveAccessibleName('Second');
    });

    it('brings a card behind to the front in the tunnel', () => {
        renderTimeline({ variant: 'tunnel', defaultActiveIndex: 0 });
        fireEvent.click(document.querySelectorAll('[role="tabpanel"]')[2]);
        expect(selected()).toHaveAccessibleName('Launch Pending');
    });

    it('highlights one track of the metro map', () => {
        renderTimeline({
            variant: 'metro',
            tracks: [
                { id: 'design', label: 'Design' },
                { id: 'product', label: 'Product' },
            ],
        });
        const track = screen.getByRole('button', { name: 'Design' });
        fireEvent.click(track);
        expect(track).toHaveAttribute('aria-pressed', 'true');
        fireEvent.click(track);
        expect(track).toHaveAttribute('aria-pressed', 'false');
    });
});

describe('Timeline attachments', () => {
    const attachments = ['One', 'Two', 'Three', 'Four', 'Five'].map(
        (label) => ({ id: label, label })
    );

    it('hides the attachments above the limit', () => {
        renderTimeline({
            items: [{ title: 'Plan', attachments }],
            maxVisibleAttachments: 2,
        });
        expect(screen.queryByText('Three')).not.toBeInTheDocument();
        const button = screen.getByRole('button', { name: '3 more' });
        expect(button).toHaveAttribute('aria-expanded', 'false');
        fireEvent.click(button);
        expect(screen.getByText('Five')).toBeInTheDocument();
        fireEvent.click(screen.getByRole('button', { name: 'Show less' }));
        expect(screen.queryByText('Five')).not.toBeInTheDocument();
    });

    it('takes links, actions, media and elements', () => {
        const onClick = jest.fn();
        renderTimeline({
            items: [
                {
                    title: 'Plan',
                    attachments: [
                        { label: 'Site', href: '#site', target: '_blank' },
                        { label: 'Play', onClick },
                        <strong key="custom">Custom</strong>,
                    ],
                },
            ],
        });
        expect(screen.getByRole('link', { name: 'Site' })).toHaveAttribute(
            'rel',
            'noopener noreferrer'
        );
        fireEvent.click(screen.getByRole('button', { name: 'Play' }));
        expect(onClick).toHaveBeenCalledTimes(1);
        expect(screen.getByText('Custom').tagName).toBe('STRONG');
    });

    it('shows the details of a node and of an attachment', () => {
        renderTimeline({
            items: [
                {
                    title: 'Plan',
                    details: 'Nine people agreed.',
                    attachments: [{ label: 'Brief', details: 'Four pages.' }],
                },
            ],
        });
        focus(screen.getByRole('button', { name: 'Details Plan' }));
        expect(screen.getByText('Nine people agreed.')).toBeInTheDocument();
        focus(screen.getByRole('button', { name: 'Brief' }));
        expect(screen.getByText('Four pages.')).toBeInTheDocument();
        const list = screen.getAllByRole('list')[0];
        expect(within(list).queryByText('Four pages.')).not.toBeInTheDocument();
    });
});

describe('getRulerScale', () => {
    it('places items by date', () => {
        const { positions, ticks } = getRulerScale([
            { entryKey: 'a', dateTime: '2026-01-01' },
            { entryKey: 'b', dateTime: '2026-01-11' },
            { entryKey: 'c', dateTime: '2026-02-10' },
        ]);
        expect(positions[0]).toBe(0);
        expect(positions[1]).toBeCloseTo(25);
        expect(positions[2]).toBe(100);
        expect(ticks.filter(({ label }) => label).length).toBeLessThan(8);
        ticks.forEach(({ position }) => {
            expect(position).toBeGreaterThanOrEqual(0);
            expect(position).toBeLessThanOrEqual(100);
        });
    });

    it.each([
        ['hours', '2026-01-01T08:00', '2026-01-01T18:00'],
        ['days', '2026-01-01', '2026-01-20'],
        ['months', '2026-01-01', '2026-12-20'],
        ['years', '1990-01-01', '2026-01-01'],
        ['centuries', '1000-01-01', '2026-01-01'],
    ])('uses few labels for %s', (_, start, end) => {
        const { ticks } = getRulerScale([
            { entryKey: 'a', dateTime: start },
            { entryKey: 'b', dateTime: end },
        ]);
        const labels = ticks.filter(({ label }) => label);
        expect(labels.length).toBeGreaterThan(0);
        expect(labels.length).toBeLessThan(13);
    });

    it('spreads items without dates and stacks close items', () => {
        expect(
            getRulerScale([{ entryKey: 'a' }, { entryKey: 'b' }]).positions
        ).toEqual([0, 100]);
        expect(
            getRulerScale([
                { entryKey: 'a', dateTime: '2026-01-01' },
                { entryKey: 'b', dateTime: '2026-01-02' },
                { entryKey: 'c', dateTime: '2026-06-01' },
            ]).levels
        ).toEqual([0, 1, 0]);
    });

    it('uses formatDate', () => {
        const { ticks } = getRulerScale(
            [
                { entryKey: 'a', dateTime: '2026-01-01' },
                { entryKey: 'b', dateTime: '2026-05-01' },
            ],
            (date) => `M${date.getMonth() + 1}`
        );
        expect(ticks.some(({ label }) => label === 'M2')).toBe(true);
    });
});

describe('getMetroMap', () => {
    it('draws a line only between the first and the last station', () => {
        const { rows, tracks } = getMetroMap([
            { entryKey: 'a', track: 'x' },
            { entryKey: 'b', track: ['x', 'y'] },
            { entryKey: 'c', track: 'y' },
        ]);
        expect(tracks.map(({ id }) => id)).toEqual(['x', 'y']);
        expect(
            rows.map(({ segments }) => segments.map(({ track }) => track.id))
        ).toEqual([['x'], ['y'], []]);
        expect(rows[1].stationEnd).toBeGreaterThan(rows[1].stationStart);
    });

    it('marks the part after the current station as not travelled', () => {
        const { rows } = getMetroMap([
            { entryKey: 'a', status: 'completed' },
            { entryKey: 'b', status: 'current' },
            { entryKey: 'c', status: 'pending' },
        ]);
        expect(rows[0].segments[0].isTravelled).toBe(true);
        expect(rows[1].segments[0].isTravelled).toBe(false);
    });

    it('starts and ends each bend on its lane', () => {
        expect(getBendPath(14, 14)).toBe('M14 0V40');
        expect(getBendPath(14, 42)).toMatch(/^M14 0.*Q42 .*V40$/);
        expect(getBendPath(98, 14)).toMatch(/^M98 0.*Q14 .*V40$/);
    });
});
