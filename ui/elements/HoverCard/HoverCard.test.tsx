import '@testing-library/jest-dom';

import { act, fireEvent, render, screen } from '@testing-library/react';
import React, { createRef } from 'react';
import { renderToString } from 'react-dom/server';

import { ConfigProvider } from '../../config';
import HoverCard from '.';
import { HoverCardProps } from './types';

const renderCard = (props: Partial<HoverCardProps> = {}) =>
    render(
        <HoverCard content="More details" {...props}>
            <button type="button">Trigger</button>
        </HoverCard>
    );

const trigger = () => screen.getByRole('button', { name: 'Trigger' });

const point = (element: Element, name: string, pointerType = 'mouse') => {
    const event = new MouseEvent(name, {
        bubbles: ['pointerdown', 'pointerout'].includes(name),
    });
    Object.assign(event, { pointerType });
    fireEvent(element, event);
};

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

const wait = (duration: number) =>
    act(() => {
        jest.advanceTimersByTime(duration);
    });

describe('HoverCard', () => {
    let consoleError: jest.SpyInstance;

    beforeEach(() => {
        jest.useFakeTimers();
        jest.setSystemTime(Date.now() + 100000);
        consoleError = jest.spyOn(console, 'error');
    });

    afterEach(() => {
        expect(consoleError).not.toHaveBeenCalled();
        consoleError.mockRestore();
        jest.useRealTimers();
    });

    it('opens after the delay and describes the trigger', () => {
        renderCard({ id: 'details' });
        point(trigger(), 'pointerenter');
        wait(299);
        expect(screen.queryByText('More details')).not.toBeInTheDocument();
        wait(1);
        expect(screen.getByText('More details')).toHaveAttribute(
            'id',
            'details'
        );
        expect(trigger()).toHaveAttribute('aria-describedby', 'details');
    });

    it('does not open when the pointer leaves before the delay', () => {
        const onToggle = jest.fn();
        renderCard({ onToggle });
        point(trigger(), 'pointerenter');
        wait(200);
        point(trigger(), 'pointerleave');
        wait(1000);
        expect(onToggle).not.toHaveBeenCalled();
    });

    it('waits for a move when the trigger comes under a still pointer', () => {
        const onToggle = jest.fn();
        renderCard({ onToggle });
        const enter = new MouseEvent('pointerenter');
        Object.assign(enter, { pointerType: 'mouse' });
        Object.defineProperties(enter, {
            movementX: { value: 0 },
            movementY: { value: 0 },
        });
        fireEvent(trigger(), enter);
        wait(1000);
        expect(onToggle).not.toHaveBeenCalled();
        point(trigger(), 'pointermove');
        wait(300);
        expect(onToggle).toHaveBeenLastCalledWith(true);
    });

    it('sees a move in a browser that reports no distance', () => {
        const onToggle = jest.fn();
        renderCard({ onToggle });
        const move = (screenX: number) => {
            const event = new MouseEvent('pointermove', { screenX });
            Object.assign(event, { pointerType: 'mouse' });
            Object.defineProperties(event, {
                movementX: { value: 0 },
                movementY: { value: 0 },
            });
            fireEvent(trigger(), event);
        };
        move(10);
        move(10);
        wait(1000);
        expect(onToggle).not.toHaveBeenCalled();
        move(11);
        wait(300);
        expect(onToggle).toHaveBeenLastCalledWith(true);
    });

    it('stays open while the pointer is on the card', () => {
        const onToggle = jest.fn();
        renderCard({ onToggle, defaultOpen: true });
        point(trigger(), 'pointerleave');
        wait(100);
        fireEvent.pointerEnter(screen.getByText('More details'));
        wait(1000);
        expect(onToggle).not.toHaveBeenCalled();
        fireEvent.pointerLeave(screen.getByText('More details'));
        wait(160);
        expect(onToggle).toHaveBeenLastCalledWith(false);
    });

    it('opens on focus and closes on Escape', () => {
        const onToggle = jest.fn();
        renderCard({ onToggle });
        const matches = mockFocusVisible();
        act(() => trigger().focus());
        matches.mockRestore();
        expect(onToggle).toHaveBeenLastCalledWith(true);
        fireEvent.keyDown(document, { key: 'Escape' });
        expect(onToggle).toHaveBeenLastCalledWith(false);
    });

    it('toggles on a tap and closes on a tap outside', () => {
        const onToggle = jest.fn();
        renderCard({ onToggle });
        point(trigger(), 'pointerenter', 'touch');
        wait(1000);
        expect(onToggle).not.toHaveBeenCalled();
        point(trigger(), 'pointerdown', 'touch');
        fireEvent.click(trigger());
        expect(onToggle).toHaveBeenLastCalledWith(true);
        point(document.body, 'pointerdown', 'touch');
        expect(onToggle).toHaveBeenLastCalledWith(false);
    });

    it('stays open when a finger leaves the card', () => {
        const onToggle = jest.fn();
        renderCard({ onToggle, defaultOpen: true });
        point(screen.getByText('More details'), 'pointerout', 'touch');
        wait(1000);
        expect(onToggle).not.toHaveBeenCalled();
        point(screen.getByText('More details'), 'pointerout');
        wait(160);
        expect(onToggle).toHaveBeenLastCalledWith(false);
    });

    it('stays open when focus moves from the trigger to the card', () => {
        const onToggle = jest.fn();
        renderCard({ onToggle, defaultOpen: true });
        act(() => trigger().focus());
        act(() => screen.getByText('More details').focus());
        expect(screen.getByText('More details')).toHaveFocus();
        wait(1000);
        expect(onToggle).not.toHaveBeenCalled();
    });

    it('calls the handlers of the consumer and keeps its own', () => {
        const names = [
            'onPointerEnter',
            'onPointerLeave',
            'onFocus',
            'onBlur',
        ] as const;
        const onToggle = jest.fn();
        const handlers = {
            onPointerEnter: jest.fn(),
            onPointerLeave: jest.fn(),
            onFocus: jest.fn(),
            onBlur: jest.fn(),
        };
        renderCard({ ...handlers, onToggle, defaultOpen: true });
        const card = screen.getByText('More details');
        fireEvent.pointerEnter(card);
        fireEvent.pointerLeave(card);
        act(() => card.focus());
        act(() => card.blur());
        names.forEach((name) =>
            expect(handlers[name]).toHaveBeenCalledTimes(1)
        );
        wait(160);
        expect(onToggle).toHaveBeenLastCalledWith(false);
    });

    it('does not react to a mouse click', () => {
        const onToggle = jest.fn();
        renderCard({ onToggle });
        point(trigger(), 'pointerdown');
        fireEvent.click(trigger());
        expect(onToggle).not.toHaveBeenCalled();
    });

    it('opens the next card at once and closes the first card', () => {
        const onFirst = jest.fn();
        const onSecond = jest.fn();
        render(
            <>
                <HoverCard content="First card" onToggle={onFirst}>
                    <button type="button">First</button>
                </HoverCard>
                <HoverCard content="Second card" onToggle={onSecond}>
                    <button type="button">Second</button>
                </HoverCard>
            </>
        );
        point(screen.getByText('First'), 'pointerenter');
        wait(300);
        expect(onFirst).toHaveBeenLastCalledWith(true);
        point(screen.getByText('First'), 'pointerleave');
        point(screen.getByText('Second'), 'pointerenter');
        expect(onSecond).toHaveBeenLastCalledWith(true);
        expect(onFirst).toHaveBeenLastCalledWith(false);
    });

    it('supports the controlled state', () => {
        const onToggle = jest.fn();
        const { rerender } = renderCard({ isOpen: true, onToggle });
        expect(screen.getByText('More details')).toBeInTheDocument();
        fireEvent.keyDown(document, { key: 'Escape' });
        expect(onToggle).toHaveBeenCalledWith(false);
        expect(trigger()).toHaveAttribute('aria-describedby');
        rerender(
            <HoverCard content="More details" isOpen={false}>
                <button type="button">Trigger</button>
            </HoverCard>
        );
        expect(trigger()).not.toHaveAttribute('aria-describedby');
    });

    it('stays closed without content and when it is disabled', () => {
        const onToggle = jest.fn();
        const { rerender } = renderCard({ content: null, onToggle });
        point(trigger(), 'pointerenter');
        wait(1000);
        rerender(
            <HoverCard content="More details" isDisabled onToggle={onToggle}>
                <button type="button">Trigger</button>
            </HoverCard>
        );
        point(trigger(), 'pointerenter');
        wait(1000);
        expect(onToggle).not.toHaveBeenCalled();
    });

    it('calls a content function only while the card is open', () => {
        const content = jest.fn(() => 'Lazy details');
        renderCard({ content });
        expect(content).not.toHaveBeenCalled();
        point(trigger(), 'pointerenter');
        wait(300);
        expect(screen.getByText('Lazy details')).toBeInTheDocument();
    });

    it('keeps the ref and the description of the trigger', () => {
        const cardRef = createRef<HTMLDivElement>();
        const triggerRef = createRef<HTMLButtonElement>();
        render(
            <HoverCard
                ref={cardRef}
                id="card"
                content="More details"
                className="mine"
                defaultOpen
            >
                <button type="button" ref={triggerRef} aria-describedby="hint">
                    Trigger
                </button>
            </HoverCard>
        );
        expect(triggerRef.current).toBe(trigger());
        expect(trigger()).toHaveAttribute('aria-describedby', 'hint card');
        expect(cardRef.current).toHaveClass('mine');
        expect(cardRef.current).toHaveAttribute('data-slot', 'hover-card');
    });

    it('takes default props from the config', () => {
        render(
            <ConfigProvider components={{ NSHoverCard: { openDelay: 0 } }}>
                <HoverCard content="More details">
                    <button type="button">Trigger</button>
                </HoverCard>
            </ConfigProvider>
        );
        point(trigger(), 'pointerenter');
        expect(screen.getByText('More details')).toBeInTheDocument();
    });

    it('renders on the server', () => {
        expect(
            renderToString(
                <HoverCard content="More details" defaultOpen>
                    <button type="button">Trigger</button>
                </HoverCard>
            )
        ).toContain('Trigger');
    });

    it('removes its timers and listeners on unmount', () => {
        const onToggle = jest.fn();
        const { unmount } = renderCard({ onToggle });
        point(trigger(), 'pointerenter');
        unmount();
        wait(1000);
        expect(onToggle).not.toHaveBeenCalled();
    });
});
