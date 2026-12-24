import '@testing-library/jest-dom';

import { act, fireEvent, render, screen } from '@testing-library/react';
import React, { useState } from 'react';
import { renderToString } from 'react-dom/server';

import ReadMore from './ReadMore';

const TEXT = 'A long description of the project.';

let fullHeight = 200;
let resizeCallback: () => void;
const observe = jest.fn();
const disconnect = jest.fn();

class MockResizeObserver {
    constructor(callback: () => void) {
        resizeCallback = callback;
    }

    observe = observe;

    disconnect = disconnect;
}

const isClamped = (element: HTMLElement) =>
    element.getAttribute('data-clamped') === 'true';

const getContent = () => screen.getByText(TEXT);

describe('ReadMore', () => {
    beforeEach(() => {
        fullHeight = 200;
        observe.mockClear();
        disconnect.mockClear();
        Object.assign(window, { ResizeObserver: MockResizeObserver });
        jest.spyOn(
            HTMLElement.prototype,
            'scrollHeight',
            'get'
        ).mockImplementation(() => fullHeight);
        jest.spyOn(
            HTMLElement.prototype,
            'clientHeight',
            'get'
        ).mockImplementation(function getHeight(this: HTMLElement) {
            return isClamped(this) ? Math.min(66, fullHeight) : fullHeight;
        });
    });

    afterEach(() => {
        jest.restoreAllMocks();
        Object.assign(window, { ResizeObserver: undefined });
    });

    it('clamps the text and shows the toggle when it overflows', () => {
        render(<ReadMore>{TEXT}</ReadMore>);
        const toggle = screen.getByRole('button', { name: 'Read more' });

        expect(isClamped(getContent())).toBe(true);
        expect(toggle).toHaveAttribute('aria-expanded', 'false');
        expect(toggle).toHaveAttribute('aria-controls', getContent().id);
        expect(toggle).toHaveAttribute('type', 'button');
    });

    it('clamps to the given number of lines', () => {
        render(<ReadMore lines={5}>{TEXT}</ReadMore>);
        const css = Array.from(document.querySelectorAll('style'))
            .map((style) => style.textContent)
            .join('');
        expect(css).toMatch(/-webkit-line-clamp:\s*5/);
    });

    it('shows no toggle when the text fits', () => {
        fullHeight = 40;
        render(<ReadMore>{TEXT}</ReadMore>);

        expect(getContent()).toBeInTheDocument();
        expect(screen.queryByRole('button')).not.toBeInTheDocument();
    });

    it('expands and collapses', () => {
        const handleToggle = jest.fn();
        render(<ReadMore onToggle={handleToggle}>{TEXT}</ReadMore>);

        fireEvent.click(screen.getByRole('button', { name: 'Read more' }));
        const less = screen.getByRole('button', { name: 'Read less' });
        expect(less).toHaveAttribute('aria-expanded', 'true');
        expect(isClamped(getContent())).toBe(false);
        expect(handleToggle).toHaveBeenLastCalledWith(true);

        fireEvent.click(less);
        expect(
            screen.getByRole('button', { name: 'Read more' })
        ).toHaveAttribute('aria-expanded', 'false');
        expect(isClamped(getContent())).toBe(true);
        expect(handleToggle).toHaveBeenLastCalledWith(false);
        expect(handleToggle).toHaveBeenCalledTimes(2);
    });

    it('keeps the focus on the toggle', () => {
        render(<ReadMore>{TEXT}</ReadMore>);
        const toggle = screen.getByRole('button');

        toggle.focus();
        fireEvent.click(toggle);
        expect(screen.getByRole('button')).toBe(toggle);
        expect(toggle).toHaveFocus();
    });

    it('starts open with defaultExpanded and still offers to close', () => {
        render(<ReadMore defaultExpanded>{TEXT}</ReadMore>);

        expect(isClamped(getContent())).toBe(false);
        expect(
            screen.getByRole('button', { name: 'Read less' })
        ).toBeInTheDocument();
    });

    it('follows isExpanded when it is controlled', () => {
        const handleToggle = jest.fn();
        const { rerender } = render(
            <ReadMore isExpanded={false} onToggle={handleToggle}>
                {TEXT}
            </ReadMore>
        );
        fireEvent.click(screen.getByRole('button'));
        expect(handleToggle).toHaveBeenCalledWith(true);
        expect(isClamped(getContent())).toBe(true);

        rerender(
            <ReadMore isExpanded onToggle={handleToggle}>
                {TEXT}
            </ReadMore>
        );
        expect(isClamped(getContent())).toBe(false);
    });

    it('works with parent state', () => {
        const Example = () => {
            const [isExpanded, setIsExpanded] = useState(false);
            return (
                <ReadMore isExpanded={isExpanded} onToggle={setIsExpanded}>
                    {TEXT}
                </ReadMore>
            );
        };
        render(<Example />);
        fireEvent.click(screen.getByRole('button'));
        expect(isClamped(getContent())).toBe(false);
    });

    it('measures again on resize in both states', () => {
        render(<ReadMore>{TEXT}</ReadMore>);
        expect(observe).toHaveBeenCalledWith(getContent());

        fullHeight = 40;
        act(() => resizeCallback());
        expect(screen.queryByRole('button')).not.toBeInTheDocument();

        fullHeight = 300;
        act(() => resizeCallback());
        fireEvent.click(screen.getByRole('button'));

        fullHeight = 320;
        act(() => resizeCallback());
        expect(
            screen.getByRole('button', { name: 'Read less' })
        ).toBeInTheDocument();
        expect(isClamped(getContent())).toBe(false);
    });

    it('measures again when the text changes', () => {
        fullHeight = 40;
        const { rerender } = render(<ReadMore>Short</ReadMore>);
        expect(screen.queryByRole('button')).not.toBeInTheDocument();

        fullHeight = 200;
        rerender(<ReadMore>{TEXT}</ReadMore>);
        expect(screen.getByRole('button')).toBeInTheDocument();
    });

    it('works without ResizeObserver', () => {
        Object.assign(window, { ResizeObserver: undefined });
        render(<ReadMore>{TEXT}</ReadMore>);
        expect(screen.getByRole('button')).toBeInTheDocument();
    });

    it('stops observing when it unmounts', () => {
        const { unmount } = render(<ReadMore>{TEXT}</ReadMore>);
        expect(observe).toHaveBeenCalledTimes(1);
        unmount();
        expect(disconnect).toHaveBeenCalledTimes(1);
    });

    it('uses custom labels and accepts nodes', () => {
        render(
            <ReadMore moreText="Show all" lessText="Show less">
                <p>{TEXT}</p>
            </ReadMore>
        );
        fireEvent.click(screen.getByRole('button', { name: 'Show all' }));
        expect(
            screen.getByRole('button', { name: 'Show less' })
        ).toBeInTheDocument();
    });

    it('renders without children', () => {
        fullHeight = 0;
        const { container } = render(<ReadMore />);
        expect(container).toHaveTextContent('');
        expect(screen.queryByRole('button')).not.toBeInTheDocument();
    });

    it('forwards the ref, class name, style and DOM props', () => {
        const ref = React.createRef<HTMLDivElement>();
        render(
            <ReadMore
                ref={ref}
                data-testid="root"
                className="custom"
                style={{ maxWidth: 300 }}
            >
                {TEXT}
            </ReadMore>
        );
        const root = screen.getByTestId('root');

        expect(ref.current).toBe(root);
        expect(root).toHaveClass('custom');
        expect(root).toHaveStyle('max-width: 300px');
    });

    it('renders on the server', () => {
        const html = renderToString(<ReadMore>{TEXT}</ReadMore>);
        expect(html).toContain(TEXT);
        expect(html).not.toContain('<button');
    });

    it('keeps its height while it measures the open text', () => {
        const heights: string[] = [];
        jest.spyOn(
            HTMLElement.prototype,
            'scrollHeight',
            'get'
        ).mockImplementation(function getHeight(this: HTMLElement) {
            if (isClamped(this)) {
                heights.push(this.parentElement.style.minHeight);
            }
            return fullHeight;
        });
        const readMore = (
            <ReadMore
                defaultExpanded
                data-testid="root"
                style={{ height: 400, minHeight: 20 }}
            >
                {TEXT}
            </ReadMore>
        );
        const { rerender } = render(readMore);
        rerender(readMore);

        expect(heights.length).toBeGreaterThan(1);
        expect(new Set(heights)).toEqual(new Set(['400px']));
        expect(screen.getByTestId('root').style.minHeight).toBe('20px');
        expect(isClamped(getContent())).toBe(false);
    });

    it('changes nothing in the page to measure the closed text', () => {
        const { rerender } = render(<ReadMore>{TEXT}</ReadMore>);
        const setAttribute = jest.spyOn(getContent(), 'setAttribute');
        rerender(<ReadMore>{TEXT}</ReadMore>);
        act(() => resizeCallback());

        expect(setAttribute).not.toHaveBeenCalled();
    });
});
