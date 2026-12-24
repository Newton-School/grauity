import '@testing-library/jest-dom';

import {
    act,
    fireEvent,
    render,
    screen,
    waitFor,
    within,
} from '@testing-library/react';
import * as framerMotion from 'framer-motion';
import React, { useRef } from 'react';
import { renderToString } from 'react-dom/server';

import Button, { IconButton } from '../Button';
import ThemeScope from '../ThemeScope';
import Menu from '.';
import { MenuEntry } from './types';
import {
    findTypeaheadMatch,
    getEntryByKey,
    getNextIndex,
    getTransformOrigin,
} from './utils';

const getItems = (
    handlers: Partial<Record<string, () => void>> = {}
): MenuEntry[] => [
    {
        label: 'Rename',
        icon: 'pen',
        shortcut: 'F2',
        description: 'Change the file name',
        onSelect: handlers.rename,
    },
    { label: 'Duplicate', onSelect: handlers.duplicate },
    { label: 'Archive', isDisabled: true, onSelect: handlers.archive },
    { type: 'divider' },
    {
        type: 'group',
        label: 'Share',
        items: [
            {
                type: 'submenu',
                label: 'Send to',
                items: [
                    { label: 'Email', onSelect: handlers.email },
                    { label: 'WhatsApp', onSelect: handlers.whatsapp },
                ],
            },
            { label: 'Copy link', onSelect: handlers.copy },
        ],
    },
    { label: 'Delete', isDanger: true, onSelect: handlers.remove },
];

const trigger = <Button>Actions</Button>;
const getTrigger = () => screen.getByRole('button', { name: 'Actions' });
const getItem = (name: string) => screen.getByRole('menuitem', { name });
const press = (key: string, init = {}) =>
    fireEvent.keyDown(document.activeElement, { key, ...init });
const openWithKeyboard = () => {
    getTrigger().focus();
    fireEvent.click(getTrigger());
};

describe('Menu', () => {
    let consoleError: jest.SpyInstance;

    beforeEach(() => {
        consoleError = jest.spyOn(console, 'error');
    });

    afterEach(() => {
        expect(consoleError).not.toHaveBeenCalled();
        consoleError.mockRestore();
        jest.useRealTimers();
    });

    describe('trigger and roles', () => {
        it('marks the trigger as a menu button', () => {
            render(<Menu trigger={trigger} items={getItems()} />);

            expect(getTrigger()).toHaveAttribute('aria-haspopup', 'menu');
            expect(getTrigger()).toHaveAttribute('aria-expanded', 'false');
            expect(getTrigger()).not.toHaveAttribute('aria-controls');
            expect(screen.queryByRole('menu')).toBeNull();
        });

        it('links the open menu and the trigger', () => {
            render(<Menu trigger={trigger} items={getItems()} />);
            fireEvent.click(getTrigger());
            const menu = screen.getByRole('menu', { name: 'Actions' });

            expect(getTrigger()).toHaveAttribute('aria-expanded', 'true');
            expect(getTrigger()).toHaveAttribute('aria-controls', menu.id);
        });

        it('works with an IconButton, which drops unknown props', () => {
            render(
                <Menu
                    trigger={
                        <IconButton
                            icon="kebab-vertical"
                            ariaLabel="More actions"
                        />
                    }
                    items={getItems()}
                />
            );
            const button = screen.getByRole('button', { name: 'More actions' });
            expect(button).toHaveAttribute('aria-haspopup', 'menu');

            fireEvent.click(button);
            expect(
                screen.getByRole('menu', { name: 'More actions' })
            ).toBeInTheDocument();
        });

        it('keeps the ref, id and onClick of the trigger', () => {
            const onClick = jest.fn();
            const ref = React.createRef<HTMLButtonElement>();
            render(
                <Menu
                    trigger={
                        <button
                            type="button"
                            id="my-trigger"
                            ref={ref}
                            onClick={onClick}
                        >
                            Actions
                        </button>
                    }
                    items={getItems()}
                />
            );
            fireEvent.click(getTrigger());

            expect(ref.current).toBe(getTrigger());
            expect(getTrigger()).toHaveAttribute('id', 'my-trigger');
            expect(onClick).toHaveBeenCalledTimes(1);
            expect(screen.getByRole('menu')).toHaveAttribute(
                'aria-labelledby',
                'my-trigger'
            );
        });

        it('does not open from a disabled trigger', () => {
            render(
                <Menu
                    trigger={<Button disabled>Actions</Button>}
                    items={getItems()}
                />
            );
            fireEvent.click(getTrigger());
            expect(screen.queryByRole('menu')).toBeNull();
        });

        it('renders items, a group, a divider and descriptions', () => {
            const { baseElement } = render(
                <Menu trigger={trigger} items={getItems()} defaultOpen />
            );

            expect(screen.getAllByRole('menuitem')).toHaveLength(6);
            expect(screen.getByRole('separator')).toBeInTheDocument();
            expect(
                within(
                    screen.getByRole('group', { name: 'Share' })
                ).getAllByRole('menuitem')
            ).toHaveLength(2);
            expect(getItem('Rename')).toHaveAccessibleDescription(
                'Change the file name F2'
            );
            expect(
                baseElement.querySelector('.grauity-icon-pen')
            ).toBeInTheDocument();
            expect(getItem('Archive')).toHaveAttribute('aria-disabled', 'true');
        });

        it('uses ariaLabel and spreads DOM props on the menu', () => {
            const ref = React.createRef<HTMLDivElement>();
            render(
                <Menu
                    ref={ref}
                    trigger={trigger}
                    items={getItems()}
                    defaultOpen
                    ariaLabel="File actions"
                    id="file-menu"
                    className="custom"
                    style={{ minWidth: 300 }}
                    data-testid="menu"
                />
            );
            const menu = screen.getByRole('menu', { name: 'File actions' });

            expect(menu).toBe(screen.getByTestId('menu'));
            expect(menu).toHaveClass('custom');
            expect(menu).toHaveStyle({ minWidth: '300px' });
            expect(menu.id).toBe('file-menu');
            expect(ref.current).toBe(menu);
        });

        it.each([[[]], [undefined], [null]])(
            'does not render a menu when items is %p',
            (items) => {
                render(<Menu trigger={trigger} items={items} defaultOpen />);
                expect(screen.queryByRole('menu')).toBeNull();
            }
        );
    });

    describe('selection', () => {
        it('calls onSelect once, closes and returns focus', () => {
            const rename = jest.fn();
            render(<Menu trigger={trigger} items={getItems({ rename })} />);
            fireEvent.click(getTrigger());
            fireEvent.click(getItem('Rename'));

            expect(rename).toHaveBeenCalledTimes(1);
            expect(screen.queryByRole('menu')).toBeNull();
            expect(getTrigger()).toHaveFocus();
        });

        it('has focus on the trigger before onSelect runs', () => {
            let focused: Element | null = null;
            const rename = () => {
                focused = document.activeElement;
            };
            render(<Menu trigger={trigger} items={getItems({ rename })} />);
            openWithKeyboard();
            press('Enter');

            expect(focused).toBe(getTrigger());
        });

        it('ignores a disabled item', () => {
            const archive = jest.fn();
            render(
                <Menu
                    trigger={trigger}
                    items={getItems({ archive })}
                    defaultOpen
                />
            );
            fireEvent.click(getItem('Archive'));
            getItem('Archive').focus();
            press('Enter');
            press(' ');

            expect(archive).not.toHaveBeenCalled();
            expect(screen.getByRole('menu')).toBeInTheDocument();
        });

        it('does not leak clicks to React parents of the menu', () => {
            const onRowClick = jest.fn();
            render(
                <div onClick={onRowClick} role="presentation">
                    <Menu trigger={trigger} items={getItems()} defaultOpen />
                </div>
            );
            fireEvent.click(getItem('Duplicate'));
            expect(onRowClick).not.toHaveBeenCalled();
        });
    });

    describe('checkbox and radio items', () => {
        const onToggle = jest.fn();
        const onSort = jest.fn();
        const choiceItems: MenuEntry[] = [
            {
                type: 'checkbox',
                label: 'Show archived',
                isChecked: true,
                onSelect: onToggle,
            },
            {
                type: 'radio',
                label: 'Newest first',
                isChecked: false,
                onSelect: onSort,
            },
        ];

        beforeEach(() => {
            onToggle.mockClear();
            onSort.mockClear();
            render(<Menu trigger={trigger} items={choiceItems} />);
            openWithKeyboard();
        });

        it('exposes the checked state', () => {
            const checkbox = screen.getByRole('menuitemcheckbox', {
                name: 'Show archived',
            });
            const radio = screen.getByRole('menuitemradio', {
                name: 'Newest first',
            });

            expect(checkbox).toHaveAttribute('aria-checked', 'true');
            expect(
                checkbox.querySelector('[data-mark="check"]')
            ).toBeInTheDocument();
            expect(radio).toHaveAttribute('aria-checked', 'false');
        });

        it('keeps the menu open when a checkbox is clicked', () => {
            fireEvent.click(screen.getByRole('menuitemcheckbox'));
            expect(onToggle).toHaveBeenCalledTimes(1);
            expect(screen.getByRole('menu')).toBeInTheDocument();
        });

        it('closes when a radio is clicked', () => {
            fireEvent.click(screen.getByRole('menuitemradio'));
            expect(onSort).toHaveBeenCalledTimes(1);
            expect(screen.queryByRole('menu')).toBeNull();
        });

        it('keeps the menu open with Space and closes it with Enter', () => {
            press(' ');
            expect(onToggle).toHaveBeenCalledTimes(1);
            press('ArrowDown');
            press(' ');
            expect(onSort).toHaveBeenCalledTimes(1);
            expect(screen.getByRole('menu')).toBeInTheDocument();

            press('Enter');
            expect(onSort).toHaveBeenCalledTimes(2);
            expect(screen.queryByRole('menu')).toBeNull();
        });
    });

    describe('open state', () => {
        it('toggles with the trigger when it is uncontrolled', () => {
            const onToggle = jest.fn();
            render(
                <Menu
                    trigger={trigger}
                    items={getItems()}
                    onToggle={onToggle}
                />
            );
            fireEvent.click(getTrigger());
            fireEvent.click(getTrigger());

            expect(onToggle.mock.calls).toEqual([[true], [false]]);
            expect(screen.queryByRole('menu')).toBeNull();
        });

        it('follows isOpen when it is controlled', () => {
            const onToggle = jest.fn();
            const props = { trigger, items: getItems(), onToggle };
            const { rerender } = render(<Menu {...props} isOpen={false} />);

            fireEvent.click(getTrigger());
            expect(onToggle).toHaveBeenCalledWith(true);
            expect(screen.queryByRole('menu')).toBeNull();

            rerender(<Menu {...props} isOpen />);
            expect(screen.getByRole('menu')).toBeInTheDocument();
            press('Escape');
            expect(onToggle).toHaveBeenLastCalledWith(false);
            expect(screen.getByRole('menu')).toBeInTheDocument();
        });

        it('calls the latest onToggle', () => {
            const first = jest.fn();
            const second = jest.fn();
            const props = { trigger, items: getItems() };
            const { rerender } = render(<Menu {...props} onToggle={first} />);
            rerender(<Menu {...props} onToggle={second} />);
            fireEvent.click(getTrigger());

            expect(first).not.toHaveBeenCalled();
            expect(second).toHaveBeenCalledTimes(1);
        });

        it('closes on a press outside, not on a press inside', () => {
            const onToggle = jest.fn();
            render(
                <Menu
                    trigger={trigger}
                    items={getItems()}
                    defaultOpen
                    onToggle={onToggle}
                />
            );
            fireEvent.mouseDown(getItem('Archive'));
            fireEvent.mouseDown(getTrigger());
            expect(screen.getByRole('menu')).toBeInTheDocument();

            fireEvent.mouseDown(document.body);
            expect(screen.queryByRole('menu')).toBeNull();
            expect(onToggle).toHaveBeenCalledTimes(1);
        });
    });

    describe('keyboard', () => {
        it('focuses the first item on a keyboard click', () => {
            render(<Menu trigger={trigger} items={getItems()} />);
            openWithKeyboard();
            expect(getItem('Rename')).toHaveFocus();
        });

        it('focuses the menu itself on a mouse click', () => {
            render(<Menu trigger={trigger} items={getItems()} />);
            fireEvent.click(getTrigger(), { detail: 1 });
            expect(screen.getByRole('menu')).toHaveFocus();

            press('ArrowDown');
            expect(getItem('Rename')).toHaveFocus();
        });

        it('opens on the first item with ArrowDown and the last with ArrowUp', () => {
            render(<Menu trigger={trigger} items={getItems()} />);
            getTrigger().focus();
            press('ArrowDown');
            expect(getItem('Rename')).toHaveFocus();
            press('Escape');
            press('ArrowUp');
            expect(getItem('Delete')).toHaveFocus();
        });

        it('moves with the arrow keys, wraps and includes disabled items', () => {
            render(<Menu trigger={trigger} items={getItems()} />);
            openWithKeyboard();
            press('ArrowDown');
            press('ArrowDown');
            expect(getItem('Archive')).toHaveFocus();
            press('ArrowUp');
            expect(getItem('Duplicate')).toHaveFocus();
            press('End');
            expect(getItem('Delete')).toHaveFocus();
            press('ArrowDown');
            expect(getItem('Rename')).toHaveFocus();
            press('ArrowUp');
            expect(getItem('Delete')).toHaveFocus();
            press('Home');
            expect(getItem('Rename')).toHaveFocus();
        });

        it.each(['Enter', ' '])('selects with %p', (key) => {
            const duplicate = jest.fn();
            render(<Menu trigger={trigger} items={getItems({ duplicate })} />);
            openWithKeyboard();
            press('ArrowDown');
            press(key);

            expect(duplicate).toHaveBeenCalledTimes(1);
            expect(screen.queryByRole('menu')).toBeNull();
        });

        it('closes with Escape and returns focus to the trigger', () => {
            render(<Menu trigger={trigger} items={getItems()} />);
            openWithKeyboard();
            press('Escape');

            expect(screen.queryByRole('menu')).toBeNull();
            expect(getTrigger()).toHaveFocus();
        });

        it('closes with Tab without blocking the default action', () => {
            render(<Menu trigger={trigger} items={getItems()} />);
            openWithKeyboard();
            const wasNotPrevented = press('Tab');

            expect(wasNotPrevented).toBe(true);
            expect(screen.queryByRole('menu')).toBeNull();
            expect(getTrigger()).toHaveFocus();
        });

        it('finds items by type-ahead', () => {
            jest.useFakeTimers();
            render(<Menu trigger={trigger} items={getItems()} />);
            openWithKeyboard();

            press('d');
            expect(getItem('Duplicate')).toHaveFocus();
            press('e');
            expect(getItem('Delete')).toHaveFocus();
            act(() => jest.advanceTimersByTime(500));
            press('S');
            expect(getItem('Send to')).toHaveFocus();
            act(() => jest.advanceTimersByTime(500));
            press('z');
            expect(getItem('Send to')).toHaveFocus();
            act(() => jest.advanceTimersByTime(500));
            press('d', { metaKey: true });
            expect(getItem('Send to')).toHaveFocus();
        });
    });

    describe('sub-menu', () => {
        const openSubmenu = () => {
            openWithKeyboard();
            press('s');
            press('ArrowRight');
        };

        it('opens with ArrowRight on the first item', () => {
            render(<Menu trigger={trigger} items={getItems()} />);
            openWithKeyboard();
            press('s');
            expect(getItem('Send to')).toHaveAttribute('aria-haspopup', 'menu');
            expect(getItem('Send to')).toHaveAttribute(
                'aria-expanded',
                'false'
            );
            press('ArrowRight');

            expect(
                screen.getByRole('menu', { name: 'Send to' })
            ).toBeInTheDocument();
            expect(getItem('Send to')).toHaveAttribute('aria-expanded', 'true');
            expect(getItem('Email')).toHaveFocus();
        });

        it.each(['ArrowLeft', 'Escape'])(
            'closes only the sub-menu with %s',
            (key) => {
                render(<Menu trigger={trigger} items={getItems()} />);
                openSubmenu();
                press(key);

                expect(screen.getAllByRole('menu')).toHaveLength(1);
                expect(getItem('Send to')).toHaveFocus();
                press('Escape');
                expect(screen.queryByRole('menu')).toBeNull();
            }
        );

        it('selects an item, closes both menus and returns focus', () => {
            const whatsapp = jest.fn();
            render(<Menu trigger={trigger} items={getItems({ whatsapp })} />);
            openSubmenu();
            press('ArrowDown');
            press('Enter');

            expect(whatsapp).toHaveBeenCalledTimes(1);
            expect(screen.queryByRole('menu')).toBeNull();
            expect(getTrigger()).toHaveFocus();
        });

        it('opens on click and stays open for a press inside', () => {
            const email = jest.fn();
            render(<Menu trigger={trigger} items={getItems({ email })} />);
            fireEvent.click(getTrigger());
            fireEvent.click(getItem('Send to'));
            fireEvent.mouseDown(getItem('Email'));
            fireEvent.click(getItem('Email'));

            expect(email).toHaveBeenCalledTimes(1);
        });

        it('opens and closes on hover after a delay', () => {
            jest.useFakeTimers();
            render(<Menu trigger={trigger} items={getItems()} />);
            fireEvent.click(getTrigger());

            fireEvent.mouseMove(getItem('Send to'));
            expect(screen.getAllByRole('menu')).toHaveLength(1);
            act(() => jest.advanceTimersByTime(120));
            expect(screen.getAllByRole('menu')).toHaveLength(2);

            fireEvent.mouseMove(getItem('Copy link'));
            fireEvent.mouseEnter(screen.getByRole('menu', { name: 'Send to' }));
            act(() => jest.advanceTimersByTime(500));
            expect(screen.getAllByRole('menu')).toHaveLength(2);

            fireEvent.mouseMove(getItem('Copy link'));
            act(() => jest.advanceTimersByTime(120));
            expect(screen.getAllByRole('menu')).toHaveLength(1);
        });

        it('clears the hover timer on unmount', () => {
            jest.useFakeTimers();
            const { unmount } = render(
                <Menu trigger={trigger} items={getItems()} defaultOpen />
            );
            fireEvent.mouseMove(getItem('Send to'));
            unmount();
            expect(jest.getTimerCount()).toBe(0);
        });
    });

    describe('right-click trigger', () => {
        const renderArea = () =>
            render(
                <>
                    <button type="button">Before</button>
                    <Menu
                        triggerOn="contextmenu"
                        ariaLabel="Row actions"
                        trigger={<div data-testid="row">Row</div>}
                        items={getItems()}
                    />
                </>
            );

        it('opens on right-click only, at the pointer', async () => {
            renderArea();
            const row = screen.getByTestId('row');
            fireEvent.click(row);
            expect(screen.queryByRole('menu')).toBeNull();

            const wasNotPrevented = fireEvent.contextMenu(row, {
                clientX: 120,
                clientY: 80,
            });
            expect(wasNotPrevented).toBe(false);
            const menu = screen.getByRole('menu', { name: 'Row actions' });
            await waitFor(() => expect(menu.style.left).not.toBe(''));
            expect(row).not.toHaveAttribute('aria-expanded');
        });

        it('returns focus to the element that had it', () => {
            renderArea();
            const before = screen.getByRole('button', { name: 'Before' });
            before.focus();
            fireEvent.contextMenu(screen.getByTestId('row'));
            press('Escape');

            expect(screen.queryByRole('menu')).toBeNull();
            expect(before).toHaveFocus();
        });

        it('closes on a press in the trigger area', () => {
            renderArea();
            fireEvent.contextMenu(screen.getByTestId('row'));
            fireEvent.mouseDown(screen.getByTestId('row'));
            expect(screen.queryByRole('menu')).toBeNull();
        });
    });

    describe('opened again during its exit animation', () => {
        const EndlessExit = ({ children }: { children?: React.ReactNode }) => {
            const lastChildren = useRef(children);
            lastChildren.current = children || lastChildren.current;
            return <>{lastChildren.current}</>;
        };

        let presence: jest.SpyInstance;

        beforeEach(() => {
            presence = jest
                .spyOn(framerMotion, 'AnimatePresence')
                .mockImplementation(EndlessExit);
        });

        afterEach(() => presence.mockRestore());

        it('takes focus on a second right-click and closes a sub-menu', () => {
            render(
                <Menu
                    trigger={<div>Area</div>}
                    triggerOn="contextmenu"
                    items={getItems()}
                />
            );
            const area = screen.getByText('Area');
            fireEvent.contextMenu(area, { clientX: 10, clientY: 10 });
            const menu = screen.getByRole('menu');
            act(() => getItem('Send to').focus());
            press('ArrowRight');
            expect(getItem('Email')).toHaveFocus();

            fireEvent.mouseDown(area);
            act(() => (document.activeElement as HTMLElement).blur());
            fireEvent.contextMenu(area, { clientX: 50, clientY: 50 });
            expect(screen.getByRole('menu')).toBe(menu);
            expect(menu).toHaveFocus();
            press('ArrowDown');
            expect(getItem('Rename')).toHaveFocus();
        });

        it('takes focus when the trigger closes and opens it', () => {
            render(<Menu trigger={trigger} items={getItems()} />);
            openWithKeyboard();
            fireEvent.click(getTrigger());
            expect(getTrigger()).toHaveFocus();
            fireEvent.click(getTrigger());
            expect(getItem('Rename')).toHaveFocus();
        });
    });

    it('keeps the scoped theme in the portal', () => {
        render(
            <ThemeScope applyTheme="dark">
                <Menu trigger={trigger} items={getItems()} defaultOpen />
            </ThemeScope>
        );
        expect(screen.getByRole('menu').closest('.grauity-theme-dark')).toBe(
            document.body.lastElementChild
        );
    });

    it('removes the portal and listeners on unmount', () => {
        const { unmount } = render(
            <Menu trigger={trigger} items={getItems()} defaultOpen />
        );
        unmount();
        expect(screen.queryByRole('menu')).toBeNull();
        fireEvent.keyDown(document.body, { key: 'Escape' });
        fireEvent.mouseDown(document.body);
    });

    it('renders only the trigger on the server', () => {
        const html = renderToString(
            <Menu trigger={trigger} items={getItems()} defaultOpen />
        );
        expect(html).toContain('Actions');
        expect(html).not.toContain('role="menu"');
    });
});

describe('Menu utils', () => {
    it('finds type-ahead matches', () => {
        const labels = ['save', 'send', 'sort', ''];
        expect(findTypeaheadMatch(labels, 's', 0)).toBe(1);
        expect(findTypeaheadMatch(labels, 'ss', 1)).toBe(2);
        expect(findTypeaheadMatch(labels, 'so', 0)).toBe(2);
        expect(findTypeaheadMatch(labels, 'sa', 0)).toBe(0);
        expect(findTypeaheadMatch(labels, 'x', -1)).toBe(-1);
        expect(findTypeaheadMatch([], 'x', -1)).toBe(-1);
    });

    it('gets the next index', () => {
        expect(getNextIndex('ArrowDown', -1, 3)).toBe(0);
        expect(getNextIndex('ArrowUp', -1, 3)).toBe(2);
        expect(getNextIndex('ArrowDown', 0, 0)).toBeNull();
        expect(getNextIndex('a', 0, 3)).toBeNull();
    });

    it('gets entries by key', () => {
        const items = getItems();
        expect(getEntryByKey(items, '0')).toBe(items[0]);
        expect(getEntryByKey(items, '4-1')).toMatchObject({
            label: 'Copy link',
        });
        expect(getEntryByKey(items, '99')).toBeUndefined();
    });

    it.each([
        ['bottom-start', 'top left'],
        ['top-end', 'bottom right'],
        ['right-start', 'left top'],
        ['left-end', 'right bottom'],
        ['bottom', 'top center'],
    ] as const)('grows from the trigger for %s', (placement, origin) => {
        expect(getTransformOrigin(placement)).toBe(origin);
    });
});
