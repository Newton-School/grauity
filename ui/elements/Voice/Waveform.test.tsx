import '@testing-library/jest-dom';

import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';

import Waveform from './Waveform';

const PEAKS = [0.1, 0.6, 1, 0.4];

const getPaths = (container: HTMLElement) =>
    Array.from(container.querySelectorAll('path')).map((path) =>
        path.getAttribute('d')
    );

describe('Waveform', () => {
    it('is decoration when it has no name and no seek', () => {
        const { container } = render(<Waveform peaks={PEAKS} />);
        expect(container.firstChild).toHaveAttribute('aria-hidden', 'true');
        expect(screen.queryByRole('slider')).toBeNull();
        const [track, played] = getPaths(container);
        expect(track).toBeTruthy();
        expect(played).toBe(track);
    });

    it('is an image when it has a name', () => {
        render(<Waveform peaks={PEAKS} ariaLabel="Voice note" />);
        expect(
            screen.getByRole('img', { name: 'Voice note' })
        ).toBeInTheDocument();
    });

    it('is a slider that says the time', () => {
        render(
            <Waveform
                peaks={PEAKS}
                progress={0.5}
                duration={80}
                onSeek={jest.fn()}
                aria-label="Position"
            />
        );
        const slider = screen.getByRole('slider', { name: 'Position' });
        expect(slider).toHaveAttribute('aria-valuenow', '40');
        expect(slider).toHaveAttribute('aria-valuemax', '80');
        expect(slider).toHaveAttribute('aria-valuetext', '0:40 / 1:20');
    });

    it('seeks with the keyboard and stays in range', () => {
        const onSeek = jest.fn();
        render(
            <Waveform
                peaks={PEAKS}
                progress={0.95}
                duration={50}
                onSeek={onSeek}
            />
        );
        const slider = screen.getByRole('slider');
        ['ArrowRight', 'ArrowLeft', 'PageDown', 'Home', 'End', 'a'].forEach(
            (key) => fireEvent.keyDown(slider, { key })
        );
        const values = onSeek.mock.calls.map(([value]) =>
            Number(value.toFixed(2))
        );
        expect(values).toEqual([1, 0.85, 0.85, 0, 1]);
    });

    it('seeks with the pointer and shows the time under it', () => {
        const onSeek = jest.fn();
        render(<Waveform peaks={PEAKS} duration={100} onSeek={onSeek} />);
        const slider = screen.getByRole('slider');
        slider.getBoundingClientRect = () =>
            ({ left: 0, width: 200 } as DOMRect);
        const at = (type: string, clientX: number) =>
            fireEvent(slider, new MouseEvent(type, { bubbles: true, clientX }));
        at('pointermove', 50);
        expect(onSeek).not.toHaveBeenCalled();
        expect(screen.getByText('0:25')).toBeInTheDocument();
        at('pointerdown', 100);
        at('pointermove', 150);
        at('pointerup', 150);
        at('pointermove', 20);
        expect(onSeek.mock.calls).toEqual([[0.5], [0.75]]);
        at('pointerout', 20);
        expect(screen.queryByText('0:10')).toBeNull();
    });

    it('shows no time while the duration is unknown', () => {
        const { container } = render(
            <Waveform peaks={PEAKS} duration={0} onSeek={jest.fn()} />
        );
        fireEvent.pointerMove(screen.getByRole('slider'));
        expect(container).toHaveTextContent(/^$/);
    });

    it.each([
        ['with', jest.fn()],
        ['without', undefined],
    ])('gives the events to its owner %s a seek', (_, onSeek) => {
        const handlers = {
            onKeyDown: jest.fn(),
            onPointerDown: jest.fn(),
            onPointerMove: jest.fn(),
            onPointerUp: jest.fn(),
            onPointerCancel: jest.fn(),
            onPointerLeave: jest.fn(),
        };
        const { container } = render(
            <Waveform peaks={PEAKS} onSeek={onSeek} {...handlers} />
        );
        const wave = container.firstChild;
        fireEvent.keyDown(wave, { key: 'a' });
        fireEvent.pointerDown(wave);
        fireEvent.pointerMove(wave);
        fireEvent.pointerUp(wave);
        fireEvent.pointerCancel(wave);
        fireEvent.pointerLeave(wave);
        Object.values(handlers).forEach((handler) =>
            expect(handler).toHaveBeenCalledTimes(1)
        );
    });

    it('does nothing when it is disabled', () => {
        const onSeek = jest.fn();
        render(<Waveform peaks={PEAKS} onSeek={onSeek} isDisabled />);
        const slider = screen.getByRole('slider');
        expect(slider).toHaveAttribute('aria-disabled', 'true');
        expect(slider).toHaveAttribute('tabindex', '-1');
        fireEvent.keyDown(slider, { key: 'End' });
        fireEvent.pointerDown(slider);
        expect(onSeek).not.toHaveBeenCalled();
    });

    it('draws a live level without a played layer', () => {
        const getLevel = jest.fn(() => 0.8);
        const { container, rerender } = render(
            <Waveform getLevel={getLevel} />
        );
        expect(getLevel).toHaveBeenCalled();
        expect(getPaths(container)).toHaveLength(1);
        getLevel.mockClear();
        rerender(<Waveform getLevel={getLevel} isPaused />);
        expect(getLevel).not.toHaveBeenCalled();
        rerender(<Waveform peaks={PEAKS} />);
        expect(getPaths(container)).toHaveLength(2);
    });

    it.each(['bars', 'baseline', 'ribbon'] as const)('draws %p', (variant) => {
        const { container } = render(
            <Waveform peaks={PEAKS} variant={variant} />
        );
        expect(getPaths(container)[0]).toMatch(/^M/);
    });

    it('takes no peaks, a ref, classes and styles for its parts', () => {
        const ref = React.createRef<HTMLDivElement>();
        const { container } = render(
            <Waveform
                ref={ref}
                className="wave"
                classNames={{ played: 'played' }}
                styles={{ track: { opacity: 0.5 } }}
            />
        );
        expect(ref.current).toHaveClass('wave');
        expect(container.querySelector('.played')).toHaveAttribute(
            'data-slot',
            'waveform-played'
        );
        expect(
            container.querySelector('[data-slot="waveform-track"]')
        ).toHaveStyle({ opacity: 0.5 });
    });
});
