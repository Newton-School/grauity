import '@testing-library/jest-dom';

import { act, fireEvent, render, screen } from '@testing-library/react';
import React, { useState } from 'react';
import { renderToString } from 'react-dom/server';

import CommandPalette from './CommandPalette';
import { getTextParts, matchItem, matchText } from './matching';
import { CommandPaletteGroup, CommandPaletteProps } from './types';

const createGroups = (onSelect = jest.fn()): CommandPaletteGroup[] => [
    {
        id: 'actions',
        label: 'Actions',
        items: [
            { id: 'task', label: 'Create task', shortcut: ['C'], onSelect },
            {
                id: 'locked',
                label: 'Close project',
                isDisabled: true,
                onSelect,
            },
            {
                id: 'theme',
                label: 'Change theme',
                placeholder: 'Choose a theme',
                items: [
                    { id: 'light', label: 'Light', onSelect },
                    { id: 'dark', label: 'Dark', onSelect },
                ],
            },
        ],
    },
    {
        id: 'files',
        label: 'Files',
        items: [
            {
                id: 'invoice',
                label: 'Invoice 2041',
                keywords: ['bill'],
                description: 'Paid in March',
                onSelect,
            },
        ],
    },
];

const renderPalette = (props: Partial<CommandPaletteProps> = {}) => {
    const onClose = jest.fn();
    const utils = render(
        <CommandPalette
            isOpen
            onClose={onClose}
            groups={createGroups()}
            {...props}
        />
    );
    return { ...utils, onClose };
};

const getInput = () => screen.getByRole('combobox');

const press = (key: string, init = {}) =>
    fireEvent.keyDown(getInput(), { key, ...init });

const type = (value: string) =>
    fireEvent.change(getInput(), { target: { value } });

const getLabels = () =>
    screen.queryAllByRole('option').map((option) => option.textContent);

const getActive = () => {
    const id = getInput().getAttribute('aria-activedescendant');
    const active = id && document.getElementById(id);
    if (active) {
        expect(active).toHaveAttribute('aria-selected', 'true');
    }
    return active?.textContent ?? null;
};

describe('CommandPalette', () => {
    it('shows nothing while it is closed', () => {
        renderPalette({ isOpen: false });
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('is a dialog with a combobox and grouped options', () => {
        renderPalette();
        expect(
            screen.getByRole('dialog', { name: 'Command palette' })
        ).toHaveAttribute('aria-modal', 'true');
        expect(getInput()).toHaveFocus();
        expect(getInput()).toHaveAttribute(
            'aria-controls',
            screen.getByRole('listbox').id
        );
        expect(
            screen.getByRole('group', { name: 'Actions' })
        ).toBeInTheDocument();
        expect(screen.getAllByRole('option')).toHaveLength(4);
        expect(getActive()).toContain('Create task');
    });

    it('moves with the arrow keys, skips disabled items and loops', () => {
        renderPalette();
        press('ArrowDown');
        expect(getActive()).toContain('Change theme');
        press('ArrowDown');
        expect(getActive()).toContain('Invoice');
        press('ArrowDown');
        expect(getActive()).toContain('Create task');
        press('ArrowUp');
        expect(getActive()).toContain('Invoice');
        expect(getInput()).toHaveFocus();
    });

    it('stops at the end while a key repeats or when it does not loop', () => {
        renderPalette({ shouldLoop: false });
        press('End');
        expect(getActive()).toContain('Invoice');
        press('ArrowDown');
        expect(getActive()).toContain('Invoice');
        press('Home');
        press('ArrowUp');
        expect(getActive()).toContain('Create task');
    });

    it('does not loop while the arrow key repeats', () => {
        renderPalette();
        press('End');
        press('ArrowDown', { repeat: true });
        expect(getActive()).toContain('Invoice');
    });

    it('leaves keys with a modifier to the input', () => {
        renderPalette();
        press('End', { shiftKey: true });
        press('ArrowDown', { metaKey: true });
        expect(getActive()).toContain('Create task');
    });

    it('selects with Enter and closes', () => {
        const onSelect = jest.fn();
        const onItemSelect = jest.fn();
        const { onClose } = renderPalette({
            groups: createGroups(onSelect),
            onItemSelect,
        });
        press('Enter');
        expect(onSelect).toHaveBeenCalledTimes(1);
        expect(onSelect.mock.calls[0][0].id).toBe('task');
        expect(onItemSelect).toHaveBeenCalledTimes(1);
        expect(onClose).toHaveBeenCalledWith('select');
    });

    it('ignores a held Enter key and text composition', () => {
        const { onClose } = renderPalette();
        press('Enter', { repeat: true });
        press('Enter', { isComposing: true });
        press('Enter', { keyCode: 229 });
        expect(onClose).not.toHaveBeenCalled();
    });

    it('selects with a click and ignores a disabled item', () => {
        const onSelect = jest.fn();
        const { onClose } = renderPalette({ groups: createGroups(onSelect) });
        const disabled = screen.getByRole('option', { name: /Close project/ });
        expect(disabled).toHaveAttribute('aria-disabled', 'true');
        fireEvent.click(disabled);
        expect(onSelect).not.toHaveBeenCalled();
        fireEvent.click(screen.getByRole('option', { name: /Invoice/ }));
        expect(onSelect).toHaveBeenCalledTimes(1);
        expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('stays open when an item or the palette asks for it', () => {
        const groups = createGroups();
        const { onClose, rerender } = renderPalette({
            closeOnSelect: false,
            groups,
        });
        press('Enter');
        expect(onClose).not.toHaveBeenCalled();
        groups[0].items[0].closeOnSelect = true;
        rerender(
            <CommandPalette
                isOpen
                onClose={onClose}
                groups={[...groups]}
                closeOnSelect={false}
            />
        );
        press('Enter');
        expect(onClose).toHaveBeenCalledWith('select');
    });

    it('filters, ranks and highlights the matches', () => {
        renderPalette();
        type('inv');
        expect(getLabels()).toHaveLength(1);
        expect(document.querySelector('mark')).toHaveTextContent('Inv');
        expect(screen.getByRole('status')).toHaveTextContent('1 result');
        type('bill');
        expect(getActive()).toContain('Invoice');
        type('zzz');
        expect(getLabels()).toHaveLength(0);
        expect(getInput()).toHaveAttribute('aria-expanded', 'false');
        expect(getInput()).not.toHaveAttribute('aria-activedescendant');
        expect(screen.getAllByText('No results for “zzz”').length).toBe(2);
    });

    it('finds nested items and names their parent', () => {
        const { unmount } = renderPalette();
        type('dark');
        expect(getLabels()).toEqual(['Change themeDark']);
        unmount();
        renderPalette({ shouldSearchNestedItems: false });
        type('dark');
        expect(getLabels()).toEqual([]);
    });

    it('opens a nested page and goes back with Backspace', () => {
        const { onClose } = renderPalette();
        press('ArrowDown');
        press('Enter');
        expect(onClose).not.toHaveBeenCalled();
        expect(getLabels()).toEqual(['Light', 'Dark']);
        expect(getInput()).toHaveAttribute('placeholder', 'Choose a theme');
        expect(getInput()).toHaveValue('');

        type('d');
        press('Backspace');
        expect(getLabels()).toEqual(['Dark']);
        type('');
        press('Backspace', { repeat: true });
        expect(getLabels()).toEqual(['Light', 'Dark']);
        press('Backspace');
        expect(getActive()).toContain('Change theme');
        expect(getInput()).toHaveFocus();
    });

    it('goes back with the back button', () => {
        renderPalette();
        fireEvent.click(screen.getByRole('option', { name: /Change theme/ }));
        fireEvent.click(screen.getByRole('button', { name: 'Back' }));
        expect(screen.getAllByRole('option')).toHaveLength(4);
    });

    it('takes a controlled search and leaves server results alone', () => {
        const onSearchChange = jest.fn();
        renderPalette({ search: 'zzz', onSearchChange, filter: false });
        expect(screen.getAllByRole('option')).toHaveLength(4);
        type('abc');
        expect(onSearchChange).toHaveBeenCalledWith('abc');
        expect(getInput()).toHaveValue('zzz');
    });

    it('takes an own filter that returns a score', () => {
        renderPalette({
            defaultSearch: 'x',
            filter: (item) => (item.id === 'invoice' ? 2 : item.id === 'task'),
        });
        expect(getLabels()[0]).toContain('Invoice');
        expect(getLabels()).toHaveLength(2);
    });

    it('closes with Escape, the overlay and the close button', () => {
        const { onClose } = renderPalette();
        fireEvent.keyDown(document.body, { key: 'Escape' });
        expect(onClose).toHaveBeenLastCalledWith('escape');
        fireEvent.click(screen.getByTestId('testid-command-palette-overlay'));
        expect(onClose).toHaveBeenLastCalledWith('overlay');
        fireEvent.click(screen.getByRole('button', { name: 'Close' }));
        expect(onClose).toHaveBeenLastCalledWith('close-button');
        expect(onClose).toHaveBeenCalledTimes(3);
    });

    it('asks to open and to close with the hotkey', () => {
        const onOpenRequest = jest.fn();
        const { onClose, rerender } = renderPalette({
            isOpen: false,
            hotkey: ['ctrl', 'k'],
            onOpenRequest,
        });
        fireEvent.keyDown(document.body, { key: 'k' });
        expect(onOpenRequest).not.toHaveBeenCalled();
        fireEvent.keyDown(document.body, { key: 'k', ctrlKey: true });
        expect(onOpenRequest).toHaveBeenCalledTimes(1);
        rerender(
            <CommandPalette
                isOpen
                groups={[]}
                hotkey={['ctrl', 'k']}
                onOpenRequest={onOpenRequest}
                onClose={onClose}
            />
        );
        fireEvent.keyDown(document.body, { key: 'k', ctrlKey: true });
        expect(onClose).toHaveBeenCalledWith('hotkey');
    });

    it('gives focus back and starts again after it closes', () => {
        const Page = () => {
            const [isOpen, setIsOpen] = useState(false);
            return (
                <>
                    <button type="button" onClick={() => setIsOpen(true)}>
                        Open
                    </button>
                    <CommandPalette
                        isOpen={isOpen}
                        onClose={() => setIsOpen(false)}
                        groups={createGroups()}
                    />
                </>
            );
        };
        render(<Page />);
        const trigger = screen.getByText('Open');
        act(() => trigger.focus());
        fireEvent.click(trigger);
        type('inv');
        press('Enter');
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
        expect(trigger).toHaveFocus();
        expect(document.body).not.toHaveStyle('overflow: hidden');
        fireEvent.click(trigger);
        expect(getInput()).toHaveValue('');
    });

    it('shows the loading state and keeps results that exist', () => {
        const { rerender, onClose } = renderPalette({
            groups: [],
            loading: true,
        });
        expect(screen.getByRole('status')).toHaveTextContent('Loading');
        expect(screen.queryByText('Nothing here yet')).not.toBeInTheDocument();
        rerender(
            <CommandPalette
                isOpen
                loading
                onClose={onClose}
                groups={createGroups()}
            />
        );
        expect(screen.getAllByRole('option')).toHaveLength(4);
        expect(screen.getByRole('listbox')).toHaveAttribute(
            'aria-busy',
            'true'
        );
    });

    it('takes own slots, labels and DOM props', () => {
        const ref = React.createRef<HTMLDivElement>();
        renderPalette({
            ref,
            id: 'palette',
            className: 'own',
            defaultSearch: 'task',
            labels: { close: 'Schließen' },
            footer: ({ activeItem }) => <b>{activeItem?.label} footer</b>,
            renderItem: (item, { isActive, label }) => (
                <i>
                    {label} {String(isActive)}
                </i>
            ),
        } as Partial<CommandPaletteProps>);
        expect(ref.current).toBe(screen.getByRole('dialog'));
        expect(ref.current).toHaveClass('own');
        expect(ref.current).toHaveAttribute('id', 'palette');
        expect(getLabels()[0]).toBe('Create task true');
        expect(screen.getByText('Create task footer')).toBeInTheDocument();
        expect(
            screen.getByRole('button', { name: 'Schließen' })
        ).toBeInTheDocument();
    });

    it('takes an own empty state and no footer', () => {
        renderPalette({
            defaultSearch: 'zzz',
            footer: null,
            emptyState: ({ search }) => <p>Create “{search}”</p>,
        });
        expect(screen.getByText('Create “zzz”')).toBeInTheDocument();
        expect(screen.queryByText('Navigate')).not.toBeInTheDocument();
    });

    it('renders on the server', () => {
        expect(() =>
            renderToString(
                <CommandPalette
                    isOpen={false}
                    onClose={() => {}}
                    groups={createGroups()}
                />
            )
        ).not.toThrow();
    });
});

describe('matching', () => {
    const rank = (search: string, labels: string[]) =>
        labels
            .map((label) => ({
                label,
                score: matchItem({ id: label, label }, search)?.score ?? 0,
            }))
            .filter(({ score }) => score > 0)
            .sort((first, second) => second.score - first.score)
            .map(({ label }) => label);

    it('puts a prefix before a word start before the middle of a word', () => {
        expect(rank('set', ['Reset', 'Open settings', 'Settings'])).toEqual([
            'Settings',
            'Open settings',
            'Reset',
        ]);
    });

    it('finds initials and skipped letters', () => {
        expect(rank('np', ['New project', 'Snap'])[0]).toBe('New project');
        expect(rank('stngs', ['Invoices', 'Settings'])).toEqual(['Settings']);
    });

    it('drops letters that lie far apart', () => {
        expect(rank('set', ['Show release notes'])).toEqual([]);
    });

    it('takes words in any order and ignores case and accents', () => {
        expect(rank('task create', ['Create task'])).toHaveLength(1);
        expect(rank('cafe', ['Café menu'])).toHaveLength(1);
        expect(matchText('Café', 'FÉ').indexes).toEqual([2, 3]);
    });

    it('prefers letters that follow each other', () => {
        expect(matchText('Main invoice', 'in').indexes).toEqual([5, 6]);
    });

    it('does not match an empty search', () => {
        expect(matchText('Task', ' ')).toBeNull();
    });

    it('stays quick with long text', () => {
        const start = Date.now();
        matchText('a'.repeat(300), 'a'.repeat(40));
        expect(Date.now() - start).toBeLessThan(1000);
    });

    it('splits text into parts', () => {
        expect(getTextParts('Task', [0, 1])).toEqual([
            { text: 'Ta', start: 0, isMatch: true },
            { text: 'sk', start: 2, isMatch: false },
        ]);
    });
});
