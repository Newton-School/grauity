import '@testing-library/jest-dom';

import { fireEvent, render, screen, within } from '@testing-library/react';
import React from 'react';

import StatTile, { StatGroup } from '.';

const getSlot = (name: string, root: Document | HTMLElement = document) =>
    root.querySelector<HTMLElement>(`[data-slot="stat-tile-${name}"]`);

const getSlots = (name: string) =>
    Array.from(
        document.querySelectorAll<HTMLElement>(
            `[data-slot="stat-tile-${name}"]`
        )
    );

const hover = (chart: HTMLElement, clientX: number) => {
    Object.assign(chart, {
        getBoundingClientRect: () => ({ left: 0, width: 100 } as DOMRect),
    });
    fireEvent(chart, new MouseEvent('pointermove', { bubbles: true, clientX }));
};

const leave = (chart: HTMLElement) =>
    fireEvent(chart, new MouseEvent('pointerout', { bubbles: true }));

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu'];

describe('StatTile trends', () => {
    it('describes the trend for a screen reader', () => {
        const { rerender } = render(
            <StatTile label="Orders" value={9} trend={[1200, 1500, 900]} />
        );
        expect(
            screen.getByRole('img', {
                name: 'Trend from 1,200 to 900. Lowest 900, highest 1,500.',
            })
        ).toBeInTheDocument();

        rerender(
            <StatTile
                label="Orders"
                value={9}
                trend={[1, 2]}
                getTrendSummary={(trend) => `${trend.length} points`}
            />
        );
        expect(
            screen.getByRole('img', { name: '2 points' })
        ).toBeInTheDocument();
    });

    it('draws bars from zero and marks the last bar', () => {
        render(
            <StatTile
                label="Orders"
                trendType="bars"
                trend={[50, 100, 25]}
                previousTrend={[40, 60, 80]}
            />
        );
        const bars = getSlots('bar');

        expect(bars.map((bar) => bar.style.height)).toEqual([
            '50%',
            '100%',
            '25%',
        ]);
        expect(bars.map((bar) => bar.dataset.active)).toEqual([
            undefined,
            undefined,
            'true',
        ]);
        expect(getSlots('previous').map((mark) => mark.style.bottom)).toEqual([
            '40%',
            '60%',
            '80%',
        ]);
    });

    it('draws changes above and below zero', () => {
        render(
            <StatTile label="Net" trendType="change" trend={[30, -10, 0]} />
        );
        const bars = getSlots('bar');

        expect(bars.map((bar) => bar.style.bottom)).toEqual([
            '25%',
            '0%',
            '25%',
        ]);
        expect(bars[0].style.height).toBe('75%');
        expect(bars[1].style.height).toBe('25%');
    });

    it('fills the dots by value and keeps one dot for a small value', () => {
        render(
            <StatTile label="Visits" trendType="dots" trend={[60, 1, 0, 30]} />
        );
        expect(
            Array.from(document.querySelectorAll('[data-rows]')).map((dots) =>
                dots.getAttribute('data-rows')
            )
        ).toEqual(['6', '1', '0', '3']);
    });

    it('puts the goal on the scale of the trend', () => {
        render(
            <StatTile
                label="Orders"
                trendType="bars"
                trend={[50, 100]}
                trendGoal={{ value: 75, label: 'Goal 75' }}
            />
        );
        expect(getSlot('goal')).toHaveStyle('top: 25%');
        expect(screen.getByText('Goal 75')).toBeInTheDocument();
    });

    it('shows the hovered point as the headline', () => {
        render(
            <StatTile
                label="Sales"
                value="$9"
                helpMessage="today"
                trend={[1, 2, 3, 4]}
                trendLabels={DAYS}
                formatTrendValue={(value) => `$${value}`}
            />
        );
        const chart = getSlot('sparkline');

        hover(chart, 34);
        expect(getSlot('value')).toHaveTextContent('$2');
        expect(getSlot('meta')).toHaveTextContent(/^Tue$/);
        expect(getSlot('sparkline-label')).toBeNull();

        leave(chart);
        expect(getSlot('value')).toHaveTextContent('$9');
        expect(getSlot('meta')).toHaveTextContent(/^today$/);
    });

    it('ignores the pointer without a readout', () => {
        render(
            <StatTile
                label="Sales"
                value="$9"
                trend={[1, 2]}
                trendReadout="none"
            />
        );
        hover(getSlot('sparkline'), 10);
        expect(getSlot('sparkline-label')).toBeNull();
        expect(getSlot('value')).toHaveTextContent('$9');
    });

    it('reads the same position in each tile of a group', () => {
        render(
            <StatGroup variant="joined" ariaLabel="This week">
                <StatTile
                    label="Sales"
                    trend={[1, 2, 3, 4]}
                    formatTrendValue={(value) => `$${value}`}
                />
                <StatTile
                    label="Orders"
                    trendType="bars"
                    trend={[10, 20, 30, 40]}
                    formatTrendValue={(value) => value}
                />
            </StatGroup>
        );
        const group = screen.getByRole('group', { name: 'This week' });
        const orders = within(group).getByRole('group', { name: 'Orders' });

        hover(getSlots('sparkline')[0], 100);
        expect(getSlot('value', orders)).toHaveTextContent('40');
        leave(getSlots('sparkline')[0]);
        expect(getSlot('value', orders)).toHaveTextContent('–');
    });

    it('keeps the tiles apart without synced hover', () => {
        render(
            <StatGroup shouldSyncHover={false}>
                <StatTile
                    label="Sales"
                    value="a"
                    trend={[1, 2]}
                    formatTrendValue={(value) => value}
                />
                <StatTile
                    label="Orders"
                    value="b"
                    trend={[3, 4]}
                    formatTrendValue={(value) => value}
                />
            </StatGroup>
        );
        hover(getSlots('sparkline')[0], 100);
        expect(getSlots('value')[0]).toHaveTextContent('2');
        expect(getSlots('value')[1]).toHaveTextContent('b');
    });

    it('reads the trend of a clickable tile through its action', () => {
        const onClick = jest.fn();
        const onPointerMove = jest.fn();
        const onPointerLeave = jest.fn();
        render(
            <StatTile
                label="Orders"
                value={9}
                trend={[1, 2, 3, 4]}
                trendLabels={DAYS}
                onClick={onClick}
                onPointerMove={onPointerMove}
                onPointerLeave={onPointerLeave}
            />
        );
        getSlot('sparkline').getBoundingClientRect = () =>
            ({ left: 20, top: 50, width: 100, height: 40 } as DOMRect);
        const action = screen.getByRole('button');
        const move = (clientX: number, clientY: number) =>
            fireEvent(
                action,
                new MouseEvent('pointermove', {
                    bubbles: true,
                    clientX,
                    clientY,
                })
            );

        move(53, 60);
        expect(getSlot('sparkline-label')).toHaveTextContent('Tue2');
        move(53, 40);
        expect(getSlot('sparkline-label')).toBeNull();
        move(130, 60);
        expect(getSlot('sparkline-label')).toBeNull();
        move(120, 90);
        expect(getSlot('sparkline-label')).toHaveTextContent('Thu4');
        leave(action);
        expect(getSlot('sparkline-label')).toBeNull();

        expect(onPointerMove).toHaveBeenCalledTimes(4);
        expect(onPointerLeave).toHaveBeenCalledTimes(1);
        expect(
            screen
                .getByRole('group', { name: 'Orders' })
                .style.getPropertyValue('--light-x')
        ).toBe('120px');
        fireEvent.click(action);
        expect(onClick).toHaveBeenCalledTimes(1);
    });
});
