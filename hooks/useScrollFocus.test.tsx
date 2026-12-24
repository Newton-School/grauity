import '@testing-library/jest-dom';

import { act, render, screen } from '@testing-library/react';
import React from 'react';

import useScrollFocus from './useScrollFocus';

let observers: { callback: () => void; nodes: Element[] }[] = [];

class FakeResizeObserver {
    entry: { callback: () => void; nodes: Element[] };

    constructor(callback: () => void) {
        this.entry = { callback, nodes: [] };
        observers.push(this.entry);
    }

    observe(node: Element) {
        this.entry.nodes.push(node);
    }

    disconnect() {
        this.entry.nodes = [];
    }
}

const setSize = (scrollHeight: number) =>
    Object.defineProperties(HTMLElement.prototype, {
        scrollHeight: { configurable: true, value: scrollHeight },
        clientHeight: { configurable: true, value: 100 },
    });

const measure = () =>
    act(() =>
        observers.forEach(({ callback, nodes }) => nodes.length && callback())
    );

const Area = ({
    isEnabled,
    children,
    ...rest
}: React.HTMLAttributes<HTMLDivElement> & { isEnabled?: boolean }) => (
    <div ref={useScrollFocus(isEnabled)} data-testid="area" {...rest}>
        {children}
    </div>
);

describe('useScrollFocus', () => {
    const { ResizeObserver: original } = window;

    beforeEach(() => {
        observers = [];
        window.ResizeObserver =
            FakeResizeObserver as unknown as typeof ResizeObserver;
        HTMLElement.prototype.getClientRects = () =>
            [{}] as unknown as DOMRectList;
    });

    afterEach(() => {
        window.ResizeObserver = original;
        delete (HTMLElement.prototype as any).scrollHeight;
        delete (HTMLElement.prototype as any).clientHeight;
        delete (HTMLElement.prototype as any).getClientRects;
    });

    it('adds a tab stop only while the area scrolls', () => {
        setSize(300);
        render(<Area>Long text</Area>);
        measure();
        expect(screen.getByTestId('area')).toHaveAttribute('tabindex', '0');
        setSize(80);
        measure();
        expect(screen.getByTestId('area')).not.toHaveAttribute('tabindex');
    });

    it('adds no tab stop when a control inside takes focus', () => {
        setSize(300);
        render(
            <Area>
                <button type="button">Save</button>
            </Area>
        );
        measure();
        expect(screen.getByTestId('area')).not.toHaveAttribute('tabindex');
    });

    it('keeps the tab index of the consumer', () => {
        setSize(80);
        render(<Area tabIndex={-1}>Text</Area>);
        measure();
        expect(screen.getByTestId('area')).toHaveAttribute('tabindex', '-1');
    });

    it('does nothing when it is disabled and stops on unmount', () => {
        setSize(300);
        const { rerender, unmount } = render(
            <Area isEnabled={false}>Text</Area>
        );
        expect(observers).toHaveLength(0);
        rerender(<Area>Text</Area>);
        expect(observers[0].nodes).toHaveLength(1);
        unmount();
        expect(observers[0].nodes).toHaveLength(0);
    });
});
