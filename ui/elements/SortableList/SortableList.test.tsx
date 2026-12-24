import '@testing-library/jest-dom';

import { act, fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import ReactDOM from 'react-dom';
import { renderToString } from 'react-dom/server';

import SortableList from '.';
import { drag, moveTo, press, release } from './testUtils';
import { SortableListProps } from './types';
import { getTargetIndex, isInteractiveTarget, moveItem } from './utils';

const FILES = ['Plan', 'Budget', 'Notes', 'Report'];
const ROW = 50;

const mockLayout = () =>
    jest
        .spyOn(HTMLElement.prototype, 'getBoundingClientRect')
        .mockImplementation(function getRect(this: HTMLElement) {
            const index =
                this.tagName === 'LI'
                    ? Array.from(this.parentElement.children).indexOf(this)
                    : 0;
            const top = index * ROW;
            return {
                x: 0,
                y: top,
                top,
                left: 0,
                width: 200,
                height: 40,
                right: 200,
                bottom: top + 40,
                toJSON: () => null,
            };
        });

const setup = (props: Partial<SortableListProps<string>> = {}) => {
    const onReorder = jest.fn();
    const view = render(
        <SortableList<string>
            defaultItems={props.items ? undefined : FILES}
            getItemId={(file) => file}
            renderItem={(file) => <span>{file}</span>}
            onReorder={onReorder}
            ariaLabel="Files"
            {...props}
        />
    );
    return { onReorder, ...view };
};

const getOrder = () =>
    screen.getAllByRole('listitem').map((item) => item.textContent);
const getHandle = (name: string) =>
    screen.getByRole('button', { name: `Reorder ${name}` });

describe('SortableList', () => {
    beforeEach(() => {
        jest.useFakeTimers();
        mockLayout();
    });

    afterEach(() => {
        jest.useRealTimers();
        jest.restoreAllMocks();
    });

    it('moves an item with the pointer', () => {
        const { onReorder } = setup();
        drag(getHandle('Plan'), { x: 5, y: 20 }, { x: 5, y: 125 });
        expect(getOrder()).toEqual(['Budget', 'Notes', 'Plan', 'Report']);
        expect(onReorder).toHaveBeenCalledTimes(1);
        expect(onReorder).toHaveBeenCalledWith(
            ['Budget', 'Notes', 'Plan', 'Report'],
            { from: 0, to: 2 }
        );
    });

    it('moves the neighbours away and gives the drag state to the item', () => {
        setup({
            renderItem: (file, { isDragging }) => (
                <span>{isDragging ? `${file} lifted` : file}</span>
            ),
        });
        press(getHandle('Plan'), { x: 5, y: 20 });
        expect(screen.queryByText('Plan lifted')).toBeNull();
        moveTo({ x: 5, y: 80 });

        const items = screen.getAllByRole('listitem');
        expect(screen.getByText('Plan lifted')).toBeInTheDocument();
        expect(items[0].style.transform).toBe('translate3d(0, 60px, 0)');
        expect(items[1].style.transform).toBe('translate3d(0, -50px, 0)');
        expect(items[2].style.transform).toBe('translate3d(0, 0px, 0)');
        release();
        expect(getOrder()[1]).toBe('Plan');
    });

    it('cancels a pointer drag with Escape', () => {
        const { onReorder } = setup();
        press(getHandle('Plan'), { x: 5, y: 20 });
        moveTo({ x: 5, y: 125 });
        fireEvent.keyDown(document.body, { key: 'Escape' });
        release();
        expect(getOrder()).toEqual(FILES);
        expect(onReorder).not.toHaveBeenCalled();
        expect(screen.getByRole('status')).toHaveTextContent(
            'Cancelled. Plan is back at position 1 of 4.'
        );
    });

    it('moves an item with the keyboard and announces each step', () => {
        const { onReorder } = setup();
        const handle = getHandle('Budget');
        const status = screen.getByRole('status');
        handle.focus();
        fireEvent.keyDown(handle, { key: ' ' });
        expect(handle).toHaveAttribute('aria-pressed', 'true');
        expect(status).toHaveTextContent('Picked up Budget. Position 2 of 4.');

        fireEvent.keyDown(handle, { key: 'ArrowDown' });
        expect(status).toHaveTextContent('Budget is now at position 3 of 4.');
        expect(onReorder).not.toHaveBeenCalled();

        fireEvent.keyDown(handle, { key: 'End' });
        fireEvent.keyDown(handle, { key: 'ArrowDown' });
        fireEvent.keyDown(handle, { key: 'Enter' });
        expect(status).toHaveTextContent('Dropped Budget at position 4 of 4.');
        expect(getOrder()).toEqual(['Plan', 'Notes', 'Report', 'Budget']);
        expect(getHandle('Budget')).toHaveFocus();
    });

    it('cancels the keyboard move with Escape and on blur', () => {
        const { onReorder } = setup();
        const handle = getHandle('Budget');
        handle.focus();
        fireEvent.keyDown(handle, { key: 'Enter' });
        fireEvent.keyDown(handle, { key: 'ArrowUp' });
        fireEvent.keyDown(handle, { key: 'Escape' });
        expect(handle).toHaveAttribute('aria-pressed', 'false');

        fireEvent.keyDown(handle, { key: 'Enter' });
        fireEvent.keyDown(handle, { key: 'ArrowUp' });
        act(() => handle.blur());
        expect(getOrder()).toEqual(FILES);
        expect(onReorder).not.toHaveBeenCalled();
    });

    it('moves an item with one click', () => {
        const { onReorder } = setup();
        fireEvent.click(screen.getByRole('button', { name: 'Move Notes up' }));
        expect(getOrder()).toEqual(['Plan', 'Notes', 'Budget', 'Report']);
        expect(onReorder.mock.calls[0][1]).toEqual({ from: 2, to: 1 });

        const first = screen.getByRole('button', { name: 'Move Plan up' });
        expect(first).toHaveAttribute('aria-disabled', 'true');
        fireEvent.click(first);
        expect(onReorder).toHaveBeenCalledTimes(1);
    });

    it('stays the same when the parent does not take the new order', () => {
        const { onReorder } = setup({ items: FILES });
        drag(getHandle('Plan'), { x: 5, y: 20 }, { x: 5, y: 125 });
        expect(onReorder).toHaveBeenCalledTimes(1);
        expect(getOrder()).toEqual(FILES);
        screen
            .getAllByRole('listitem')
            .forEach((item) => expect(item.style.transform).toBe(''));
    });

    it('stops the drag when the items change', () => {
        const { onReorder, rerender } = setup({ items: FILES });
        press(getHandle('Plan'), { x: 5, y: 20 });
        moveTo({ x: 5, y: 125 });
        rerender(
            <SortableList
                items={FILES.slice(1)}
                getItemId={(file) => file}
                renderItem={(file) => file}
                onReorder={onReorder}
            />
        );
        release();
        expect(onReorder).not.toHaveBeenCalled();
        expect(getOrder()).toHaveLength(3);
    });

    it('stops the drag when the lifted item leaves the list', () => {
        const props = {
            getItemId: ({ name }: { name: string }) => name,
            getItemLabel: ({ name }: { name: string }) => name,
            renderItem: ({ name }: { name: string }) => name,
        };
        const files = FILES.map((name) => ({ name }));
        const { rerender } = render(<SortableList {...props} items={files} />);
        press(getHandle('Report'), { x: 5, y: 170 });
        moveTo({ x: 5, y: 20 });
        rerender(<SortableList {...props} items={files.slice(0, 3)} />);
        release();
        expect(screen.getAllByRole('listitem')).toHaveLength(3);
        expect(screen.getByRole('status')).not.toHaveTextContent('Cancelled');
    });

    it('announces the new position when the order changes in a drag', () => {
        const { rerender } = setup({ items: FILES });
        press(getHandle('Plan'), { x: 5, y: 20 });
        moveTo({ x: 5, y: 125 });
        rerender(
            <SortableList
                items={['Notes', 'Budget', 'Plan']}
                getItemId={(file) => file}
                renderItem={(file) => file}
            />
        );
        release();
        expect(screen.getByRole('status')).toHaveTextContent(
            'Cancelled. Plan is back at position 3 of 3.'
        );
    });

    it('drags the whole item, but not from a control inside it', () => {
        const onClick = jest.fn();
        const { onReorder } = setup({
            showDragHandle: false,
            showMoveButtons: false,
            renderItem: (file) => (
                <span>
                    {file}
                    <button type="button" onClick={onClick}>
                        {`Open ${file}`}
                    </button>
                </span>
            ),
        });
        const item = screen.getByRole('group', { name: 'Plan' });
        expect(item).toHaveAttribute('aria-roledescription', 'sortable item');

        drag(
            screen.getByRole('button', { name: 'Open Plan' }),
            { x: 5, y: 20 },
            { x: 5, y: 125 }
        );
        expect(onReorder).not.toHaveBeenCalled();
        fireEvent.click(screen.getByRole('button', { name: 'Open Plan' }));
        expect(onClick).toHaveBeenCalledTimes(1);

        drag(item, { x: 5, y: 20 }, { x: 5, y: 125 });
        expect(onReorder).toHaveBeenCalledTimes(1);
    });

    it('does not drag from content in a portal', () => {
        const { onReorder } = setup({
            showDragHandle: false,
            renderItem: (file) => (
                <span>
                    {file}
                    {ReactDOM.createPortal(
                        <p>{`Dialog of ${file}`}</p>,
                        document.body
                    )}
                </span>
            ),
        });
        drag(
            screen.getByText('Dialog of Plan'),
            { x: 5, y: 20 },
            { x: 5, y: 125 }
        );
        expect(onReorder).not.toHaveBeenCalled();
    });

    it('lifts the whole item on touch only after a hold', () => {
        const { onReorder } = setup({ showDragHandle: false });
        const item = screen.getByRole('group', { name: 'Plan' });
        press(item, { x: 5, y: 20 }, 'touch');
        moveTo({ x: 5, y: 125 });
        release();
        expect(onReorder).not.toHaveBeenCalled();

        press(item, { x: 5, y: 20 }, 'touch');
        act(() => {
            jest.advanceTimersByTime(300);
        });
        moveTo({ x: 5, y: 125 });
        release();
        expect(onReorder).toHaveBeenCalledTimes(1);
    });

    it('does not move disabled items', () => {
        const { onReorder } = setup({
            isItemDisabled: (file) => file === 'Plan',
        });
        expect(getHandle('Plan')).toBeDisabled();
        expect(getHandle('Budget')).toBeEnabled();
        fireEvent.click(screen.getByRole('button', { name: 'Move Plan down' }));
        drag(getHandle('Plan'), { x: 5, y: 20 }, { x: 5, y: 125 });
        expect(onReorder).not.toHaveBeenCalled();
    });

    it('uses custom labels, icons and state', () => {
        const { container } = setup({
            orientation: 'horizontal',
            dragHandleIcon: 'menu',
            labels: { handle: (label) => `Grab ${label}` },
            renderItem: (file, { index, isLast, move }) => (
                <button type="button" onClick={() => move(0)}>
                    {`${index} ${file}${isLast ? ' last' : ''}`}
                </button>
            ),
        });
        expect(
            screen.getByRole('button', { name: 'Grab Plan' })
        ).toBeInTheDocument();
        expect(
            screen.getByRole('button', { name: 'Move Plan right' })
        ).toBeInTheDocument();
        expect(container.querySelector('.grauity-icon-menu')).not.toBeNull();
        fireEvent.click(screen.getByRole('button', { name: '3 Report last' }));
        expect(
            screen.getByRole('button', { name: '0 Report' })
        ).toBeInTheDocument();
    });

    it('forwards the ref and DOM props and renders on the server', () => {
        const ref = React.createRef<HTMLDivElement>();
        render(
            <SortableList
                ref={ref}
                defaultItems={FILES}
                getItemId={(file) => file}
                renderItem={(file) => file}
                className="custom"
                data-testid="list"
            />
        );
        expect(screen.getByTestId('list')).toBe(ref.current);
        expect(ref.current).toHaveClass('custom');
        expect(
            renderToString(
                <SortableList
                    defaultItems={FILES}
                    getItemId={(file) => file}
                    renderItem={(file) => file}
                />
            )
        ).toContain('Report');
    });
});

describe('sortable helpers', () => {
    const slots = [40, 100, 40].reduce<
        { start: number; size: number; end: number }[]
    >((result, size) => {
        const start = result.length ? result[result.length - 1].end + 10 : 0;
        return [...result, { start, size, end: start + size }];
    }, []);

    it('knows the targets that must not start a drag', () => {
        const container = document.createElement('button');
        container.innerHTML = '<i></i><a href="#a"><b></b></a>';
        const [text, link] = Array.from(container.children);
        expect(isInteractiveTarget(container, container)).toBe(false);
        expect(isInteractiveTarget(text, container)).toBe(false);
        expect(isInteractiveTarget(link.firstChild, container)).toBe(true);
        expect(isInteractiveTarget(document.body, container)).toBe(true);
    });

    it('moves an item in a copy', () => {
        expect(moveItem(['a', 'b', 'c'], 0, 2)).toEqual(['b', 'c', 'a']);
        expect(moveItem(['a', 'b', 'c'], 2, 0)).toEqual(['c', 'a', 'b']);
    });

    it('needs to pass the middle of a neighbour of a different size', () => {
        expect(getTargetIndex(slots, 0, 59)).toBe(0);
        expect(getTargetIndex(slots, 0, 61)).toBe(1);
        expect(getTargetIndex(slots, 2, -59)).toBe(2);
        expect(getTargetIndex(slots, 2, -61)).toBe(1);
    });
});
