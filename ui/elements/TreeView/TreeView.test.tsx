import '@testing-library/jest-dom';

import { act, fireEvent, render, screen } from '@testing-library/react';
import React, { useState } from 'react';
import { renderToString } from 'react-dom/server';

import TreeView from './TreeView';
import { TreeViewItem, TreeViewProps } from './types';
import { getRange, getTreeRows } from './utils';

const items: TreeViewItem[] = [
    {
        id: 'projects',
        label: 'Projects',
        icon: 'folder',
        expandedIcon: 'folder-open',
        children: [
            {
                id: 'website',
                label: 'Website',
                badge: 2,
                children: [
                    { id: 'brief', label: 'Brief' },
                    { id: 'hero', label: 'Hero image' },
                ],
            },
            { id: 'mobile', label: 'Mobile app' },
        ],
    },
    {
        id: 'invoices',
        label: 'Invoices',
        children: [{ id: 'march', label: 'March' }],
    },
    {
        id: 'locked',
        label: 'Locked',
        isDisabled: true,
        children: [{ id: 'secret', label: 'Secret' }],
    },
    { id: 'notes', label: 'Notes' },
];

const renderTree = (props: Partial<TreeViewProps> = {}) =>
    render(<TreeView items={items} ariaLabel="Files" {...props} />);

const getItem = (name: string | RegExp) =>
    screen.getByRole('treeitem', { name });

const getNames = () =>
    screen.getAllByRole('treeitem').map((item) => item.textContent);

const press = (key: string, init = {}) =>
    fireEvent.keyDown(document.activeElement, { key, ...init });

const focus = (name: string | RegExp) => act(() => getItem(name).focus());

describe('TreeView', () => {
    it('shows a tree with levels, positions and expanded state', () => {
        renderTree({ defaultExpandedIds: ['projects'] });
        expect(screen.getByRole('tree', { name: 'Files' })).toBeInTheDocument();
        expect(getNames()).toEqual([
            'Projects',
            'Website2',
            'Mobile app',
            'Invoices',
            'Locked',
            'Notes',
        ]);
        const website = getItem(/Website/);
        expect(website).toHaveAttribute('aria-level', '2');
        expect(website).toHaveAttribute('aria-posinset', '1');
        expect(website).toHaveAttribute('aria-setsize', '2');
        expect(website).toHaveAttribute('aria-expanded', 'false');
        expect(getItem('Notes')).not.toHaveAttribute('aria-expanded');
        expect(getItem('Projects')).toHaveAttribute('aria-expanded', 'true');
    });

    it('expands with the chevron and does not select', () => {
        const onExpandedIdsChange = jest.fn();
        const onSelectedIdsChange = jest.fn();
        renderTree({ onExpandedIdsChange, onSelectedIdsChange });
        fireEvent.click(
            getItem('Projects').querySelector('[data-tree-part="toggle"]')
        );
        expect(onExpandedIdsChange).toHaveBeenCalledWith(['projects']);
        expect(onSelectedIdsChange).not.toHaveBeenCalled();
        expect(getItem('Mobile app')).toBeInTheDocument();
    });

    it('has one tab stop that follows the focus', () => {
        renderTree({ defaultSelectedIds: ['invoices'] });
        const getTabStops = () =>
            screen
                .getAllByRole('treeitem')
                .filter((item) => item.tabIndex === 0)
                .map((item) => item.textContent);
        expect(getTabStops()).toEqual(['Invoices']);
        focus('Invoices');
        press('End');
        expect(getItem('Notes')).toHaveFocus();
        expect(getTabStops()).toEqual(['Notes']);
    });

    it('moves with the arrow keys, Home and End', () => {
        renderTree();
        focus('Projects');
        press('ArrowUp');
        expect(getItem('Projects')).toHaveFocus();
        press('ArrowRight');
        expect(getItem('Projects')).toHaveAttribute('aria-expanded', 'true');
        expect(getItem('Projects')).toHaveFocus();
        press('ArrowRight');
        expect(getItem(/Website/)).toHaveFocus();
        press('ArrowDown');
        expect(getItem('Mobile app')).toHaveFocus();
        press('ArrowRight');
        expect(getItem('Mobile app')).toHaveFocus();
        press('ArrowLeft');
        expect(getItem('Projects')).toHaveFocus();
        press('ArrowLeft');
        expect(getItem('Projects')).toHaveAttribute('aria-expanded', 'false');
        press('End');
        expect(getItem('Notes')).toHaveFocus();
        press('ArrowDown');
        expect(getItem('Notes')).toHaveFocus();
        press('Home');
        expect(getItem('Projects')).toHaveFocus();
    });

    it('finds items by their first letters', () => {
        jest.useFakeTimers();
        renderTree();
        focus('Projects');
        press('n');
        expect(getItem('Notes')).toHaveFocus();
        act(() => {
            jest.runAllTimers();
        });
        press('i');
        press('n');
        expect(getItem('Invoices')).toHaveFocus();
        jest.useRealTimers();
    });

    it('expands all siblings with the asterisk key', () => {
        renderTree();
        focus('Projects');
        press('*');
        expect(getItem('Mobile app')).toBeInTheDocument();
        expect(getItem('March')).toBeInTheDocument();
        expect(
            screen.queryByRole('treeitem', { name: 'Secret' })
        ).not.toBeInTheDocument();
    });

    it('selects one item with a click, Enter and Space', () => {
        const onSelectedIdsChange = jest.fn();
        const onItemClick = jest.fn();
        renderTree({ onSelectedIdsChange, onItemClick });
        fireEvent.click(screen.getByText('Notes'));
        expect(onSelectedIdsChange).toHaveBeenLastCalledWith(['notes']);
        expect(getItem('Notes')).toHaveAttribute('aria-selected', 'true');
        focus('Invoices');
        press('Enter');
        expect(onSelectedIdsChange).toHaveBeenLastCalledWith(['invoices']);
        expect(getItem('Notes')).toHaveAttribute('aria-selected', 'false');
        expect(onItemClick).toHaveBeenCalledTimes(2);
        focus('Projects');
        press(' ');
        expect(onSelectedIdsChange).toHaveBeenLastCalledWith(['projects']);
        press(' ');
        expect(onSelectedIdsChange).toHaveBeenCalledTimes(3);
        expect(onItemClick).toHaveBeenCalledTimes(2);
    });

    it('selects many items', () => {
        const onSelectedIdsChange = jest.fn();
        renderTree({ selectionMode: 'multiple', onSelectedIdsChange });
        expect(screen.getByRole('tree')).toHaveAttribute(
            'aria-multiselectable',
            'true'
        );
        fireEvent.click(getItem('Projects'));
        fireEvent.click(getItem('Notes'), { shiftKey: true });
        expect(onSelectedIdsChange).toHaveBeenLastCalledWith([
            'projects',
            'invoices',
            'notes',
        ]);
        fireEvent.click(getItem('Projects'));
        expect(onSelectedIdsChange).toHaveBeenLastCalledWith([
            'invoices',
            'notes',
        ]);
        focus('Notes');
        press('a', { ctrlKey: true });
        expect(onSelectedIdsChange).toHaveBeenLastCalledWith([
            'invoices',
            'notes',
            'projects',
        ]);
    });

    it('extends the selection with Shift and an arrow key', () => {
        const onSelectedIdsChange = jest.fn();
        renderTree({ selectionMode: 'multiple', onSelectedIdsChange });
        focus('Projects');
        press('ArrowDown', { shiftKey: true });
        expect(getItem('Invoices')).toHaveFocus();
        expect(onSelectedIdsChange).toHaveBeenLastCalledWith([
            'projects',
            'invoices',
        ]);
    });

    it('expands on click when nothing can be selected', () => {
        renderTree({ selectionMode: 'none' });
        expect(getItem('Projects')).not.toHaveAttribute('aria-selected');
        fireEvent.click(getItem('Projects'));
        expect(getItem('Mobile app')).toBeInTheDocument();
        focus('Projects');
        press('Enter');
        expect(
            screen.queryByRole('treeitem', { name: 'Mobile app' })
        ).not.toBeInTheDocument();
    });

    it('does not react on a disabled item but lets it take focus', () => {
        const onSelectedIdsChange = jest.fn();
        const onItemClick = jest.fn();
        renderTree({ onSelectedIdsChange, onItemClick });
        fireEvent.click(getItem('Locked'));
        focus('Locked');
        press('Enter');
        press(' ');
        press('ArrowRight');
        expect(getItem('Locked')).toHaveFocus();
        expect(getItem('Locked')).toHaveAttribute('aria-disabled', 'true');
        expect(getItem('Locked')).toHaveAttribute('aria-expanded', 'false');
        expect(onSelectedIdsChange).not.toHaveBeenCalled();
        expect(onItemClick).not.toHaveBeenCalled();
    });

    it('takes controlled ids', () => {
        const onExpandedIdsChange = jest.fn();
        const onSelectedIdsChange = jest.fn();
        renderTree({
            expandedIds: [],
            selectedIds: ['notes'],
            onExpandedIdsChange,
            onSelectedIdsChange,
        });
        focus('Projects');
        press('ArrowRight');
        press('Enter');
        expect(onExpandedIdsChange).toHaveBeenCalledWith(['projects']);
        expect(onSelectedIdsChange).toHaveBeenCalledWith(['projects']);
        expect(getItem('Projects')).toHaveAttribute('aria-expanded', 'false');
        expect(getItem('Notes')).toHaveAttribute('aria-selected', 'true');
    });

    it('keeps the actions apart from the row', () => {
        const onItemClick = jest.fn();
        const onRename = jest.fn();
        renderTree({
            onItemClick,
            renderActions: (item) => (
                <button type="button" onClick={() => onRename(item.id)}>
                    Rename
                </button>
            ),
        });
        const button = getItem('Notes').querySelector('button');
        fireEvent.click(button);
        expect(onRename).toHaveBeenCalledWith('notes');
        expect(onItemClick).not.toHaveBeenCalled();
        act(() => button.focus());
        press('ArrowUp');
        press('Enter');
        expect(button).toHaveFocus();
        expect(onItemClick).not.toHaveBeenCalled();
    });

    it('loads children once and shows a loading row', async () => {
        const onLoadChildren = jest.fn();
        const Page = () => {
            const [tree, setTree] = useState<TreeViewItem[]>([
                { id: 'europe', label: 'Europe', hasLazyChildren: true },
            ]);
            return (
                <TreeView
                    items={tree}
                    onLoadChildren={async (item) => {
                        onLoadChildren(item.id);
                        await Promise.resolve();
                        setTree([
                            {
                                ...item,
                                children: [{ id: 'oslo', label: 'Oslo' }],
                            },
                        ]);
                    }}
                />
            );
        };
        render(<Page />);
        focus('Europe');
        press('ArrowRight');
        expect(screen.getByText('Loading')).toBeInTheDocument();
        expect(await screen.findByText('Oslo')).toBeInTheDocument();
        expect(screen.queryByText('Loading')).not.toBeInTheDocument();
        press('ArrowLeft');
        press('ArrowRight');
        expect(onLoadChildren).toHaveBeenCalledTimes(1);
    });

    it('does not load again when a waiting item closes and opens', () => {
        const onLoadChildren = jest.fn();
        renderTree({
            items: [{ id: 'europe', label: 'Europe', hasLazyChildren: true }],
            onLoadChildren,
        });
        focus('Europe');
        press('ArrowRight');
        press('ArrowLeft');
        press('ArrowRight');
        expect(onLoadChildren).toHaveBeenCalledTimes(1);
    });

    it('shows an error and loads again', async () => {
        const onLoadChildren = jest.fn(() =>
            Promise.reject(new Error('Offline'))
        );
        renderTree({
            items: [{ id: 'europe', label: 'Europe', hasLazyChildren: true }],
            defaultExpandedIds: ['europe'],
            onLoadChildren,
            labels: { retry: 'Again' },
        });
        const retry = await screen.findByRole('button', { name: 'Again' });
        await act(async () => {
            fireEvent.click(retry);
        });
        expect(onLoadChildren).toHaveBeenCalledTimes(2);
        expect(
            screen.getByText('Could not load the items')
        ).toBeInTheDocument();
    });

    it('keeps the focus in the tree after "Try again"', async () => {
        renderTree({
            items: [{ id: 'europe', label: 'Europe', hasLazyChildren: true }],
            defaultExpandedIds: ['europe'],
            onLoadChildren: () => Promise.reject(new Error('Offline')),
        });
        const retry = await screen.findByRole('button', { name: 'Try again' });
        retry.focus();
        await act(async () => {
            fireEvent.click(retry);
        });
        expect(getItem(/Europe/)).toHaveFocus();
        press('ArrowLeft');
        expect(getItem(/Europe/)).toHaveAttribute('aria-expanded', 'false');
    });

    it('takes own content', () => {
        renderTree({
            defaultExpandedIds: ['projects'],
            renderItem: (item, { level, isExpanded }) =>
                `${item.id} ${level} ${isExpanded}`,
        });
        expect(getItem('projects 1 true')).toBeInTheDocument();
        expect(getItem('website 2 false')).toBeInTheDocument();
    });

    it('gives ref, DOM props and handlers to the root', () => {
        const ref = React.createRef<HTMLDivElement>();
        const onClick = jest.fn();
        const onKeyDown = jest.fn((event) => event.preventDefault());
        renderTree({ ref, id: 'tree', onClick, onKeyDown } as any);
        expect(ref.current).toHaveAttribute('id', 'tree');
        fireEvent.click(getItem('Notes'));
        press('ArrowDown');
        focus('Projects');
        press('ArrowDown');
        expect(onClick).toHaveBeenCalledTimes(1);
        expect(onKeyDown).toHaveBeenCalled();
        expect(getItem('Projects')).toHaveFocus();
    });

    it('shows an empty tree and renders on the server', () => {
        renderTree({ items: [] });
        expect(screen.getByRole('tree')).toBeEmptyDOMElement();
        expect(renderToString(<TreeView items={items} />)).toContain(
            'Projects'
        );
    });
});

describe('tree helpers', () => {
    const rows = getTreeRows(items, {
        expandedIds: ['projects', 'locked'],
        failedIds: [],
    });

    it('lists the visible rows in order', () => {
        expect(rows.map(({ item }) => item.id)).toEqual([
            'projects',
            'website',
            'mobile',
            'invoices',
            'locked',
            'secret',
            'notes',
        ]);
    });

    it('gives a range in both directions without disabled items', () => {
        expect(getRange(rows, 'secret', 'invoices')).toEqual([
            'invoices',
            'secret',
        ]);
        expect(getRange(rows, 'gone', 'notes')).toEqual(['notes']);
    });
});
