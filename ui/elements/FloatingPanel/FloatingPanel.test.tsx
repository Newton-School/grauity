import '@testing-library/jest-dom';

import { act, fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import { drag, moveTo, press, release } from '../SortableList/testUtils';
import FloatingPanel from '.';
import { FloatingPanelProps } from './types';
import {
    addSample,
    DragSample,
    fitPosition,
    getPlacementPosition,
    getRestingPosition,
    getVelocity,
    resizeRect,
} from './utils';

const setup = (props: Partial<FloatingPanelProps> = {}) => {
    const handlers = {
        onClose: jest.fn(),
        onPositionChange: jest.fn(),
        onSizeChange: jest.fn(),
        onMinimizedChange: jest.fn(),
    };
    const renderPanel = (next: Partial<FloatingPanelProps> = {}) => (
        <FloatingPanel
            isOpen
            title="Comments"
            defaultPosition={{ x: 100, y: 100 }}
            defaultSize={{ width: 300, height: 200 }}
            {...handlers}
            {...props}
            {...next}
        >
            {props.children ?? <p>Content</p>}
        </FloatingPanel>
    );
    const view = render(renderPanel());
    return {
        ...handlers,
        ...view,
        update: (next: Partial<FloatingPanelProps>) =>
            view.rerender(renderPanel(next)),
    };
};

const mockBrowserFocus = () => {
    const { focus } = HTMLElement.prototype;
    return jest
        .spyOn(HTMLElement.prototype, 'focus')
        .mockImplementation(function focusVisible(
            this: HTMLElement,
            options?: Parameters<HTMLElement['focus']>[0]
        ) {
            if (window.getComputedStyle(this).visibility !== 'hidden') {
                focus.call(this, options);
            }
        });
};

const getPanel = (name = 'Comments') => screen.getByRole('dialog', { name });
const getButton = (name: string) => screen.getByRole('button', { name });
const at = (x: number, y: number) => ({ x, y });

describe('FloatingPanel', () => {
    beforeEach(() => {
        jest.useFakeTimers();
        Object.assign(window, { innerWidth: 1000, innerHeight: 800 });
    });

    afterEach(() => {
        jest.useRealTimers();
    });

    it('renders a labelled, non-modal dialog in the body', () => {
        const { container } = setup();
        const panel = getPanel();
        expect(panel).toHaveAttribute('aria-modal', 'false');
        expect(container).not.toContainElement(panel);
        expect(panel).toHaveStyle({ width: '300px', height: '200px' });
        expect(panel).toHaveFocus();
    });

    it('takes focus as soon as it opens, so Escape closes it', () => {
        const focus = mockBrowserFocus();
        const { onClose } = setup();
        focus.mockRestore();
        expect(getPanel()).toHaveFocus();
        fireEvent.keyDown(document.activeElement, { key: 'Escape' });
        expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('leaves focus on a field inside that takes it on mount', () => {
        const Field = () => {
            const ref = React.useRef<HTMLInputElement>(null);
            React.useEffect(() => ref.current.focus(), []);
            return <input ref={ref} aria-label="Comment" />;
        };
        const focus = mockBrowserFocus();
        setup({ children: <Field /> });
        focus.mockRestore();
        expect(screen.getByLabelText('Comment')).toHaveFocus();
    });

    it('moves with the title bar and stays inside the window', () => {
        const { onPositionChange } = setup();
        drag(screen.getByText('Comments'), at(150, 110), at(200, 150));
        expect(onPositionChange).toHaveBeenLastCalledWith({ x: 150, y: 140 });
        drag(screen.getByText('Comments'), at(200, 150), at(5000, 5000));
        expect(onPositionChange).toHaveBeenLastCalledWith({ x: 688, y: 588 });
    });

    it('goes back when Escape cancels the drag, and stays open', () => {
        const { onPositionChange, onClose } = setup();
        press(screen.getByText('Comments'), at(150, 110));
        moveTo(at(300, 300));
        fireEvent.keyDown(document.body, { key: 'Escape' });
        release();
        expect(onPositionChange).toHaveBeenLastCalledWith({ x: 100, y: 100 });
        expect(onClose).not.toHaveBeenCalled();
    });

    it('moves and resizes with the arrow keys', () => {
        const { onPositionChange, onSizeChange } = setup({ keyboardStep: 10 });
        fireEvent.keyDown(getButton('Move panel'), { key: 'ArrowDown' });
        expect(onPositionChange).toHaveBeenLastCalledWith({ x: 100, y: 110 });
        expect(screen.queryByRole('menu')).toBeNull();
        expect(screen.getByRole('status')).toHaveTextContent(
            'Panel moved. 100 from the left, 110 from the top.'
        );
        fireEvent.keyDown(getButton('Move panel'), {
            key: 'ArrowLeft',
            shiftKey: true,
        });
        expect(onPositionChange).toHaveBeenLastCalledWith({ x: 60, y: 110 });

        fireEvent.keyDown(getButton('Resize panel'), { key: 'ArrowRight' });
        expect(onSizeChange).toHaveBeenLastCalledWith({
            width: 310,
            height: 200,
        });
        expect(screen.getByRole('status')).toHaveTextContent(
            'Panel resized. Width 310, height 200.'
        );
    });

    it('moves and resizes with one click from a menu', () => {
        const { onPositionChange, onSizeChange } = setup();
        fireEvent.click(getButton('Move panel'));
        fireEvent.click(screen.getByRole('menuitem', { name: 'Bottom right' }));
        expect(onPositionChange).toHaveBeenLastCalledWith({ x: 688, y: 588 });
        fireEvent.click(getButton('Resize panel'));
        fireEvent.click(screen.getByRole('menuitem', { name: 'Smaller' }));
        expect(onSizeChange).toHaveBeenLastCalledWith({
            width: 240,
            height: 160,
        });
    });

    it('does not move when a press on a menu item slips', () => {
        const { onPositionChange } = setup();
        fireEvent.click(getButton('Move panel'));
        drag(
            screen.getByRole('menuitem', { name: 'Bottom right' }),
            at(150, 150),
            at(140, 150)
        );
        expect(onPositionChange).not.toHaveBeenCalled();
    });

    it('resizes with the corner and respects the limits', () => {
        const { onSizeChange } = setup({ maxSize: { width: 400 } });
        press(getButton('Resize panel'), at(400, 300));
        moveTo(at(450, 330));
        expect(onSizeChange).toHaveBeenLastCalledWith({
            width: 350,
            height: 230,
        });
        moveTo(at(900, 2000));
        release();
        expect(onSizeChange).toHaveBeenLastCalledWith({
            width: 400,
            height: 688,
        });
    });

    it('fits a smaller window without a change of its position', () => {
        const { onPositionChange } = setup({
            defaultPosition: 'bottom-right',
        });
        act(() => {
            Object.assign(window, { innerWidth: 260 });
            window.dispatchEvent(new Event('resize'));
        });
        expect(getPanel()).toHaveStyle({ width: '236px' });
        expect(onPositionChange).not.toHaveBeenCalled();
    });

    it('minimizes, restores and keeps the content', () => {
        const { onMinimizedChange } = setup();
        fireEvent.click(getButton('Minimize'));
        expect(onMinimizedChange).toHaveBeenLastCalledWith(true);
        expect(getPanel()).toHaveStyle({ height: '48px' });
        expect(screen.getByText('Content')).not.toBeVisible();
        expect(
            screen.queryByRole('button', { name: 'Resize panel' })
        ).toBeNull();

        fireEvent.doubleClick(screen.getByText('Comments'));
        expect(onMinimizedChange).toHaveBeenLastCalledWith(false);
        expect(screen.getByText('Content')).toBeVisible();
    });

    it('closes with the button, and with Escape only when it has focus', () => {
        const { onClose } = setup();
        fireEvent.click(getButton('Close'));
        expect(onClose).toHaveBeenCalledTimes(1);
        fireEvent.keyDown(getPanel(), { key: 'Escape' });
        expect(onClose).toHaveBeenCalledTimes(2);
        act(() => getPanel().blur());
        fireEvent.keyDown(document.body, { key: 'Escape' });
        expect(onClose).toHaveBeenCalledTimes(2);
    });

    it('closes the menu first with Escape', () => {
        const { onClose } = setup();
        fireEvent.click(getButton('Move panel'));
        fireEvent.keyDown(screen.getByRole('menu'), { key: 'Escape' });
        expect(onClose).not.toHaveBeenCalled();
    });

    it('brings the last used panel to the front', () => {
        render(
            <>
                <FloatingPanel isOpen title="Files" />
                <FloatingPanel isOpen title="Members" />
            </>
        );
        const files = getPanel('Files');
        const members = getPanel('Members');
        expect(members).toHaveAttribute('data-front');
        fireEvent.pointerDown(files);
        expect(files).toHaveAttribute('data-front');
        expect(members).not.toHaveAttribute('data-front');
    });

    it('hides the parts that are off and takes custom parts', () => {
        setup({
            isDraggable: false,
            isResizable: false,
            showMinimizeButton: false,
            closeIcon: 'check',
            labels: { close: 'Done' },
            actions: <button type="button">Pin</button>,
        });
        expect(
            screen.getAllByRole('button').map((button) => button.textContent)
        ).toEqual(['Pin', '']);
        expect(
            getButton('Done').querySelector('.grauity-icon-check')
        ).not.toBeNull();
    });

    it('renders in place, or inside a given element', () => {
        const { container, unmount } = setup({ boundary: 'parent' });
        expect(container).toContainElement(getPanel());
        unmount();

        const boundary = { current: document.createElement('div') };
        document.body.appendChild(boundary.current);
        setup({ boundary });
        expect(boundary.current).toContainElement(getPanel());
    });

    it('forwards the ref and DOM props and gives focus back', () => {
        const opener = document.createElement('button');
        document.body.appendChild(opener);
        opener.focus();
        const ref = React.createRef<HTMLDivElement>();
        const { unmount } = render(
            <FloatingPanel
                ref={ref}
                isOpen
                ariaLabel="Assistant"
                className="custom"
                style={{ marginTop: 4 }}
                data-testid="panel"
            />
        );
        expect(ref.current).toBe(screen.getByTestId('panel'));
        expect(ref.current).toHaveClass('custom');
        expect(ref.current).toHaveStyle({ marginTop: '4px' });
        expect(ref.current).toHaveAccessibleName('Assistant');
        unmount();
        expect(opener).toHaveFocus();
    });

    it('renders nothing when closed and on the server', () => {
        setup({ isOpen: false });
        expect(screen.queryByRole('dialog')).toBeNull();
        expect(renderToString(<FloatingPanel isOpen title="Files" />)).toBe('');
    });
});

describe('floating panel helpers', () => {
    const area = {
        bounds: { width: 1000, height: 800 },
        padding: 10,
        min: { width: 200, height: 100 },
        max: { width: 600, height: 500 },
    };
    const size = { width: 300, height: 200 };

    it('keeps a position inside the area', () => {
        expect(fitPosition({ x: -50, y: 900 }, size, area)).toEqual({
            x: 10,
            y: 590,
        });
        expect(getPlacementPosition('top-right', size, area)).toEqual({
            x: 690,
            y: 10,
        });
        expect(getPlacementPosition('center', size, area)).toEqual({
            x: 350,
            y: 300,
        });
    });

    it('keeps the other side in place', () => {
        const rect = { x: 100, y: 100, ...size };
        expect(resizeRect(rect, 'top-left', { x: 500, y: 20 }, area)).toEqual({
            x: 200,
            y: 120,
            width: 200,
            height: 180,
        });
        expect(resizeRect(rect, 'left', { x: -500, y: 50 }, area)).toEqual({
            x: 10,
            y: 100,
            width: 390,
            height: 200,
        });
    });
    it.each([
        ['corners', at(200, 550), { x: 12, y: 588 }],
        ['corners', at(800, 200), { x: 688, y: 12 }],
        ['edges', at(200, 310), { x: 12, y: 300 }],
        ['none', at(200, 310), { x: 150, y: 300 }],
    ] as const)('snaps to %s after a drop', (snapTo, point, position) => {
        const { onPositionChange } = setup({
            snapTo,
            shouldUseMomentum: false,
        });
        press(screen.getByText('Comments'), at(150, 110));
        moveTo(point);
        act(() => {
            jest.advanceTimersByTime(300);
        });
        release();
        expect(onPositionChange).toHaveBeenLastCalledWith(position);
    });
});

describe('the throw of a panel', () => {
    const area = {
        bounds: { width: 1000, height: 800 },
        padding: 10,
        min: { width: 100, height: 100 },
        max: { width: 900, height: 700 },
    };
    const size = { width: 200, height: 100 };

    it('keeps only the newest samples', () => {
        const samples: DragSample[] = [];
        [0, 50, 100, 300, 320].forEach((time) =>
            addSample(samples, { x: time, y: 0, time })
        );
        expect(samples.map(({ time }) => time)).toEqual([300, 320]);
        expect(getVelocity(samples)).toEqual({ x: 1, y: 0 });
    });

    it('has no speed for a slow or a very short drag', () => {
        const still = { x: 0, y: 0 };
        expect(
            getVelocity([
                { x: 0, y: 0, time: 0 },
                { x: 10, y: 0, time: 90 },
            ])
        ).toEqual(still);
        expect(
            getVelocity([
                { x: 0, y: 0, time: 0 },
                { x: 90, y: 0, time: 4 },
            ])
        ).toEqual(still);
    });

    it('glides in the direction of the throw and stays inside', () => {
        const glide = (x: number) =>
            getRestingPosition(
                { x: 300, y: 300 },
                { x, y: 0 },
                size,
                area,
                'none'
            ).x;
        expect(glide(1)).toBe(520);
        expect(glide(-1)).toBe(80);
        expect(glide(90)).toBe(790);
    });

    it('takes the corner that the throw points to', () => {
        expect(
            getRestingPosition(
                { x: 380, y: 100 },
                { x: 2, y: 2 },
                size,
                area,
                'corners'
            )
        ).toEqual({ x: 790, y: 690 });
    });
});
