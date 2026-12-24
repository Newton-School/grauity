import '@testing-library/jest-dom';

import { fireEvent, render, screen } from '@testing-library/react';
import React, { useRef } from 'react';

import { UseSwipeParams } from './types';
import useSwipe from './useSwipe';
import useSwipePanel from './useSwipePanel';
import {
    clamp,
    getDragOffset,
    getReleaseOffset,
    getSpringOffsets,
} from './utils';

const release = {
    offset: 0,
    startOffset: 0,
    velocity: 0,
    size: 800,
    restOffsets: [0, 300, 600],
    closeDistance: 60,
    canClose: true,
};

describe('getReleaseOffset', () => {
    it('goes to the nearest point after a slow drag', () => {
        expect(getReleaseOffset({ ...release, offset: 140 })).toBe(0);
        expect(getReleaseOffset({ ...release, offset: 160 })).toBe(300);
    });

    it('goes to the next point after a flick', () => {
        expect(
            getReleaseOffset({ ...release, offset: 40, velocity: 0.8 })
        ).toBe(300);
        expect(
            getReleaseOffset({
                ...release,
                startOffset: 600,
                offset: 560,
                velocity: -0.8,
            })
        ).toBe(300);
    });

    it('closes after a very fast flick', () => {
        expect(
            getReleaseOffset({ ...release, offset: 100, velocity: 5 })
        ).toBeNull();
    });

    it('ignores the speed of a very small movement', () => {
        expect(getReleaseOffset({ ...release, offset: 10, velocity: 2 })).toBe(
            0
        );
    });

    it('closes only past the threshold, and only when it can close', () => {
        expect(getReleaseOffset({ ...release, offset: 660 })).toBe(600);
        expect(getReleaseOffset({ ...release, offset: 661 })).toBeNull();
        expect(
            getReleaseOffset({ ...release, offset: 700, canClose: false })
        ).toBe(600);
        expect(
            getReleaseOffset({
                ...release,
                startOffset: 600,
                offset: 640,
                velocity: 3,
                canClose: false,
            })
        ).toBe(600);
    });
});

describe('clamp', () => {
    it('keeps the minimum when the limits cross', () => {
        expect(clamp(5, 0, 10)).toBe(5);
        expect(clamp(-5, 0, 10)).toBe(0);
        expect(clamp(15, 0, 10)).toBe(10);
        expect(clamp(5, 8, 2)).toBe(8);
    });
});

describe('getDragOffset', () => {
    it('resists past both ends', () => {
        expect(getDragOffset(120, 300)).toBe(120);
        expect(getDragOffset(-100, 300)).toBeLessThan(0);
        expect(getDragOffset(-100, 300)).toBeGreaterThan(-48);
        expect(getDragOffset(400, 300)).toBeLessThan(348);
    });
});

describe('getSpringOffsets', () => {
    it('starts and ends exactly on the given offsets', () => {
        const offsets = getSpringOffsets(200, 0, 0);
        expect(offsets[0]).toBe(200);
        expect(offsets[offsets.length - 1]).toBe(0);
        expect(offsets.every((value, i) => !i || value < offsets[i - 1])).toBe(
            true
        );
    });
});

describe('useSwipe', () => {
    const Surface = (props: Partial<UseSwipeParams>) => {
        const ref = useRef<HTMLDivElement>(null);
        useSwipe({
            axis: 'y',
            onMove: () => {},
            onEnd: () => {},
            ...props,
            ref,
        });
        return (
            <div ref={ref} data-testid="surface">
                <span>Row</span>
                <input aria-label="Name" />
                <div data-no-drag>
                    <span>Chart</span>
                </div>
                <div data-testid="scroller" style={{ overflowY: 'auto' }}>
                    <span>Long text</span>
                </div>
            </div>
        );
    };

    const swipeWithoutRelease = (target: HTMLElement, x: number, y: number) => {
        fireEvent.touchStart(target, {
            touches: [{ identifier: 1, clientX: 0, clientY: 0 }],
        });
        fireEvent.touchMove(target, {
            touches: [{ identifier: 1, clientX: x, clientY: y }],
        });
    };

    const swipe = (target: HTMLElement, x: number, y: number) => {
        swipeWithoutRelease(target, x, y);
        fireEvent.touchEnd(target, { touches: [] });
    };

    it('reports the distance along its axis', () => {
        const onMove = jest.fn();
        const onEnd = jest.fn();
        render(<Surface onMove={onMove} onEnd={onEnd} />);
        swipe(screen.getByText('Row'), 4, 50);
        expect(onMove).toHaveBeenCalledWith(50);
        expect(onEnd).toHaveBeenCalledWith(
            expect.objectContaining({ distance: 50, isCancelled: false })
        );
    });

    it('cancels the swipe when it is turned off', () => {
        const onEnd = jest.fn();
        const { rerender } = render(<Surface onEnd={onEnd} />);
        swipeWithoutRelease(screen.getByText('Row'), 0, 50);
        rerender(<Surface onEnd={onEnd} isEnabled={false} />);
        expect(onEnd).toHaveBeenCalledTimes(1);
        expect(onEnd).toHaveBeenCalledWith(
            expect.objectContaining({ velocity: 0, isCancelled: true })
        );
        fireEvent.touchEnd(screen.getByText('Row'), { touches: [] });
        expect(onEnd).toHaveBeenCalledTimes(1);
    });

    it('does not call onEnd after an unmount', () => {
        const onEnd = jest.fn();
        const { unmount } = render(<Surface onEnd={onEnd} />);
        swipeWithoutRelease(screen.getByText('Row'), 0, 50);
        unmount();
        expect(onEnd).not.toHaveBeenCalled();
    });

    it('puts a panel back when it is turned off in a swipe', () => {
        const Panel = ({ isEnabled }: { isEnabled: boolean }) => {
            const ref = useRef<HTMLDivElement>(null);
            const backdropRef = useRef<HTMLDivElement>(null);
            useSwipePanel({
                panelRef: ref,
                surfaceRef: ref,
                backdropRef,
                side: 'bottom',
                isOpen: true,
                isEnabled,
                closeThreshold: 0.5,
                onClose: () => {},
            });
            return <div ref={ref}>Panel</div>;
        };
        const { rerender } = render(<Panel isEnabled />);
        const panel = screen.getByText('Panel');
        swipeWithoutRelease(panel, 0, 50);
        expect(panel.style.translate).toBe('0px 50px');
        expect(panel).toHaveAttribute('data-dragging');
        rerender(<Panel isEnabled={false} />);
        expect(panel.style.translate).toBe('');
        expect(panel).not.toHaveAttribute('data-dragging');
    });

    it('leaves the other axis alone', () => {
        const onMove = jest.fn();
        render(<Surface onMove={onMove} />);
        swipe(screen.getByText('Row'), 50, 10);
        expect(onMove).not.toHaveBeenCalled();
    });

    it('does not start on a field or on data-no-drag', () => {
        const onMove = jest.fn();
        render(<Surface onMove={onMove} />);
        swipe(screen.getByLabelText('Name'), 0, 50);
        swipe(screen.getByText('Chart'), 0, 50);
        expect(onMove).not.toHaveBeenCalled();
    });

    it('lets a scroll area scroll until it is at its edge', () => {
        const onMove = jest.fn();
        render(<Surface onMove={onMove} />);
        const scroller = screen.getByTestId('scroller');
        Object.defineProperties(scroller, {
            scrollHeight: { value: 500 },
            clientHeight: { value: 100 },
        });
        scroller.scrollTop = 40;
        swipe(screen.getByText('Long text'), 0, 50);
        expect(onMove).not.toHaveBeenCalled();
        scroller.scrollTop = 0;
        swipe(screen.getByText('Long text'), 0, 50);
        expect(onMove).toHaveBeenCalledTimes(1);
        swipe(screen.getByText('Long text'), 0, -50);
        expect(onMove).toHaveBeenCalledTimes(1);
    });
});
