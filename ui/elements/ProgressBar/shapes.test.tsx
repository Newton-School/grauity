import '@testing-library/jest-dom';

import { act, fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import ProgressBar from '.';
import { getWavePath } from './shapes/Wave';
import { ProgressBarVariant } from './types';
import { getParts, getReachDelay, getThresholdBands } from './utils';

const VARIANTS: ProgressBarVariant[] = [
    'bar',
    'segments',
    'wave',
    'ring',
    'dial',
    'gauge',
    'liquid',
];

const getSlots = (name: string) =>
    Array.from(
        document.querySelectorAll<HTMLElement>(
            `[data-slot="progress-bar-${name}"]`
        )
    );

const getCss = () =>
    Array.from(document.querySelectorAll('style'), (style) => style.textContent)
        .join('')
        .replace(/\s+/g, '');

describe('ProgressBar shapes', () => {
    it.each(VARIANTS)('gives %s the same meaning', (variant) => {
        const { rerender } = render(
            <ProgressBar
                variant={variant}
                value={30}
                max={60}
                valueText="50%"
                label="Upload"
            />
        );
        const bar = screen.getByRole('progressbar', { name: 'Upload' });

        expect(bar).toHaveAttribute('aria-valuenow', '30');
        expect(bar).toHaveAttribute('aria-valuemax', '60');
        expect(bar).toHaveAttribute('aria-valuetext', '50%');

        rerender(
            <ProgressBar variant={variant} isIndeterminate label="Upload" />
        );
        expect(
            screen.getByRole('progressbar', { name: 'Upload' })
        ).not.toHaveAttribute('aria-valuenow');
    });

    it.each(VARIANTS)('renders %s on the server', (variant) => {
        expect(
            renderToString(
                <ProgressBar variant={variant} value={40} ariaLabel="Upload" />
            )
        ).toContain('role="progressbar"');
    });

    it('fills whole and part segments', () => {
        render(
            <ProgressBar
                variant="segments"
                steps={4}
                value={60}
                ariaLabel="Upload"
            />
        );
        expect(getSlots('segment')).toHaveLength(4);
        expect(
            getSlots('fill').map(({ style }) =>
                Number(style.transform.match(/[\d.]+/)[0]).toFixed(1)
            )
        ).toEqual(['1.0', '1.0', '0.4', '0.0']);
        expect(document.querySelectorAll('[data-filled]')).toHaveLength(2);
    });

    it('lights the ticks of a dial', () => {
        render(
            <ProgressBar
                variant="dial"
                steps={20}
                value={50}
                ariaLabel="Upload"
            />
        );
        expect(getSlots('segment')).toHaveLength(20);
        expect(document.querySelectorAll('[data-filled]')).toHaveLength(10);
    });

    it.each(['bar', 'ring'] as const)('stacks parts in a %s', (variant) => {
        render(
            <ProgressBar
                variant={variant}
                ariaLabel="Storage"
                parts={[
                    { label: 'Photos', value: 40, valueText: '40 GB' },
                    { label: 'Files', value: 20 },
                    { label: 'Empty', value: 0 },
                ]}
            />
        );
        expect(screen.getByRole('progressbar')).toHaveAttribute(
            'aria-valuenow',
            '60'
        );
        expect(getSlots('part')).toHaveLength(2);
        expect(
            screen.getAllByRole('listitem').map((item) => item.textContent)
        ).toEqual(['Photos40 GB', 'Files20', 'Empty0']);
    });

    it('shows the part under the pointer in the middle of a ring', () => {
        render(
            <ProgressBar
                variant="ring"
                ariaLabel="Storage"
                parts={[{ label: 'Photos', value: 40, valueText: '40 GB' }]}
            >
                Total
            </ProgressBar>
        );
        const content = getSlots('ring-content')[0];
        expect(content).toHaveTextContent('Total');
        fireEvent.pointerEnter(getSlots('part')[0]);
        expect(content).toHaveTextContent('40 GB');
        fireEvent.pointerLeave(getSlots('part')[0]);
        expect(content).toHaveTextContent('Total');
    });

    it('marks the milestones that are reached', () => {
        const { rerender } = render(
            <ProgressBar
                value={50}
                ariaLabel="Order"
                milestones={[
                    { value: 50, label: 'Packed' },
                    { value: 100, label: 'Delivered' },
                ]}
            />
        );
        expect(
            getSlots('milestone').map(({ dataset }) => dataset.reached)
        ).toEqual(['true', undefined]);
        rerender(
            <ProgressBar
                value={100}
                ariaLabel="Order"
                milestones={[{ value: 100, label: 'Delivered', icon: 'home' }]}
            />
        );
        expect(getSlots('milestone')[0].dataset.reached).toBe('true');
        expect(document.querySelector('.grauity-icon-home')).not.toBeNull();
    });

    it('shows the goal and the buffer', () => {
        render(
            <ProgressBar
                value={20}
                buffer={60}
                goal={{ value: 80, label: 'Goal' }}
                ariaLabel="Video"
            />
        );
        expect(getSlots('goal')[0]).toHaveStyle('left: 80%');
        expect(screen.getByText('Goal')).toBeInTheDocument();
        expect(getSlots('buffer')[0]).toHaveStyle(
            'transform: translateX(-40%)'
        );
    });

    it.each(['ring', 'dial', 'gauge', 'liquid'] as const)(
        'puts a zero in the middle of a %s',
        (variant) => {
            render(
                <ProgressBar variant={variant} ariaLabel="Upload">
                    {0}
                </ProgressBar>
            );
            expect(getSlots('ring-content')[0]).toHaveTextContent('0');
        }
    );

    it('gives a zero label the same place as other labels', () => {
        render(
            <ProgressBar
                ariaLabel="Order"
                milestones={[
                    { value: 0, label: 0 },
                    { value: 100, label: 100 },
                ]}
            />
        );
        expect(
            getSlots('milestone-label').map(({ textContent }) => textContent)
        ).toEqual(['0', '100']);
    });

    it('forgets the part under the pointer when the part goes away', () => {
        const getBar = (parts: { label: string; value: number }[]) => (
            <ProgressBar ariaLabel="Storage" parts={parts} />
        );
        const photos = { label: 'Photos', value: 40 };
        const { rerender } = render(
            getBar([photos, { label: 'Files', value: 20 }])
        );
        const { className } = getSlots('part')[0];
        fireEvent.pointerEnter(getSlots('part')[1]);
        expect(getSlots('part')[0].className).not.toBe(className);
        rerender(getBar([photos]));
        expect(getSlots('part')[0].className).toBe(className);
    });

    it.each(['bar', 'ring', 'gauge', 'wave'] as const)(
        'pauses the pulse of a %s without motion',
        (variant) => {
            render(
                <ProgressBar
                    variant={variant}
                    isIndeterminate
                    isPaused
                    ariaLabel="Upload"
                />
            );
            const bar = screen.getByRole('progressbar');
            const classNames = [bar]
                .concat(Array.from(bar.querySelectorAll('*')))
                .flatMap(({ classList }) => Array.from(classList));
            const pulses = getCss()
                .split('}')
                .filter(
                    (rule) =>
                        rule.includes('var(--motion-breathe') &&
                        classNames.some((name) => rule.includes(`.${name}`))
                );
            expect(pulses).toHaveLength(1);
            expect(pulses[0]).toMatch(/infinite;animation-play-state:paused;$/);
        }
    );

    it('slows the dial down when the motion tokens are zero', () => {
        render(
            <ProgressBar variant="dial" isIndeterminate ariaLabel="Upload" />
        );
        expect(getCss()).toContain(
            'calc(6400ms-3*var(--motion-duration-1600ms,1600ms))'
        );
    });

    it('does not pass its own props to the DOM', () => {
        const spy = jest.spyOn(console, 'error').mockImplementation(() => {});
        VARIANTS.forEach((variant) =>
            render(
                <ProgressBar
                    variant={variant}
                    value={40}
                    isPaused
                    shouldAnimateOnMount={false}
                    shouldCelebrate={false}
                    thresholds={[{ from: 0, color: 'error' }]}
                    ariaLabel={variant}
                />
            )
        );
        expect(spy).not.toHaveBeenCalled();
        spy.mockRestore();
    });
});

describe('ProgressBar wave', () => {
    const originalMatchMedia = window.matchMedia;
    const setReduced = (matches: boolean) => {
        window.matchMedia = () => ({ matches } as MediaQueryList);
    };
    const runFrames = () =>
        act(() => {
            jest.advanceTimersByTime(320);
        });

    beforeEach(() => {
        jest.useFakeTimers();
        jest.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(
            105
        );
    });

    afterEach(() => {
        jest.useRealTimers();
        jest.restoreAllMocks();
        window.matchMedia = originalMatchMedia;
    });

    it('shows a still, pulsing part without motion', () => {
        setReduced(true);
        render(
            <ProgressBar variant="wave" isIndeterminate ariaLabel="Upload" />
        );
        runFrames();
        const [fill] = getSlots('fill');

        expect(fill.getAttribute('d')).toMatch(
            /^M32\.50,6\.50 .*L72\.50,6\.50$/
        );
        expect(getCss()).toMatch(
            /@media\(prefers-reduced-motion:reduce\)\{\.\w+path\{animation:\w+var\(--motion-breathe/
        );
    });

    it('reads the motion setting when it starts and not in each frame', () => {
        setReduced(false);
        const { rerender } = render(
            <ProgressBar variant="wave" value={10} ariaLabel="Upload" />
        );
        runFrames();
        const getStyle = jest.spyOn(window, 'getComputedStyle');
        const path = getSlots('fill')[0].getAttribute('d');
        runFrames();
        expect(getSlots('fill')[0].getAttribute('d')).not.toBe(path);
        expect(getStyle).not.toHaveBeenCalled();

        rerender(<ProgressBar variant="wave" value={90} ariaLabel="Upload" />);
        expect(getStyle).toHaveBeenCalledTimes(1);
    });

    it('leaves the start of the rest line to the animation', () => {
        setReduced(false);
        const { rerender } = render(
            <ProgressBar variant="wave" value={10} ariaLabel="Upload" />
        );
        runFrames();
        const rest = screen.getByRole('progressbar').querySelector('line');
        const start = rest.getAttribute('x1');
        rerender(<ProgressBar variant="wave" value={90} ariaLabel="Upload" />);
        expect(rest).toHaveAttribute('x1', start);
    });
});

describe('ProgressBar helpers', () => {
    it('places parts one after the other and stops at the end', () => {
        const parts = getParts(
            [
                { label: 'a', value: 70 },
                { label: 'b', value: 50, color: 'error' },
            ],
            100
        );
        expect(parts.map(({ start, end }) => [start, end])).toEqual([
            [0, 70],
            [70, 100],
        ]);
        expect(parts.map(({ color }) => color)).toEqual(['brand', 'error']);
    });

    it('turns thresholds into bands in order', () => {
        expect(
            getThresholdBands(
                [
                    { from: 5, color: 'success' },
                    { from: 0, color: 'error' },
                ],
                10
            )
        ).toEqual([
            { start: 0, end: 50, color: 'error' },
            { start: 50, end: 100, color: 'success' },
        ]);
    });

    it('waits until the fill reaches a position', () => {
        expect(getReachDelay(50, 0, 100, 400)).toBeCloseTo(110, -1);
        expect(getReachDelay(0, 0, 100, 400)).toBe(0);
        expect(getReachDelay(100, 0, 100, 400)).toBe(400);
        expect(getReachDelay(10, 20, 100, 400)).toBe(0);
        expect(getReachDelay(50, 80, 20, 400)).toBe(0);
    });

    it('draws a dot when the wave has no length', () => {
        const options = { middle: 5, amplitude: 4, wavelength: 20, phase: 0 };
        expect(getWavePath({ ...options, start: 2, end: 2 })).toBe(
            'M2,5 L2.01,5'
        );
        expect(getWavePath({ ...options, start: 0, end: 30 })).toMatch(
            /^M0\.00,5\.00 L.* L30\.00,/
        );
    });
});
