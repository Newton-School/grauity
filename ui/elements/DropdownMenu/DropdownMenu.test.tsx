import '@testing-library/jest-dom';

import { act, fireEvent, render, screen } from '@testing-library/react';
import React from 'react';

import DropdownMenu, {
    BaseItemOptionProps,
    BaseItemProps,
    BaseItemType,
    DropdownMenuProps,
} from '.';

const getDummyOptions = (count: number): BaseItemOptionProps[] => {
    return Array.from({ length: count }, (_, i) => ({
        type: BaseItemType.OPTION,
        label: `Item ${i}`,
        value: `item-${i}`,
    }));
};

const defaultProps: DropdownMenuProps = {
    items: [],
    value: null,
};

describe('DropdownMenu', () => {
    // Rendering Header
    it('Should Render the header components', () => {
        render(
            <DropdownMenu
                {...defaultProps}
                showHeader
                overline="Overline"
                title="Title"
                subtext="Subtext"
            />
        );
        expect(screen.getByText('Overline')).toBeInTheDocument();
        expect(screen.getByText('Title')).toBeInTheDocument();
        expect(screen.getByText('Subtext')).toBeInTheDocument();
    });
    it('Should Render the custom header', () => {
        render(
            <DropdownMenu
                {...defaultProps}
                showHeader
                overline="Overline"
                title="Title"
                subtext="Subtext"
                customHeader={<div>Custom Header</div>}
            />
        );
        expect(screen.queryByText('Overline')).not.toBeInTheDocument();
        expect(screen.queryByText('Title')).not.toBeInTheDocument();
        expect(screen.queryByText('Subtext')).not.toBeInTheDocument();
        expect(screen.getByText('Custom Header')).toBeInTheDocument();
    });

    // Rendering Items
    it('Should Render the items', () => {
        render(<DropdownMenu {...defaultProps} items={getDummyOptions(5)} />);
        expect(screen.getByText('Item 0')).toBeInTheDocument();
        expect(screen.getByText('Item 1')).toBeInTheDocument();
        expect(screen.getByText('Item 2')).toBeInTheDocument();
        expect(screen.getByText('Item 3')).toBeInTheDocument();
        expect(screen.getByText('Item 4')).toBeInTheDocument();
    });
    it('Should render the left and right icons of items', () => {
        const items = getDummyOptions(3);
        items[0].leftIcon = 'check';
        items[1].rightIcon = 'check-circle';

        render(<DropdownMenu {...defaultProps} items={items} />);

        const options = screen.getAllByRole('option');
        expect(options[0].querySelector('.grauity-icon')).toHaveClass(
            'grauity-icon-check'
        );
        expect(options[1].querySelector('.grauity-icon')).toHaveClass(
            'grauity-icon-check-circle'
        );
    });

    // Rendering Action Buttons
    it('Should render the actions buttons', () => {
        render(<DropdownMenu {...defaultProps} multiple showActionButtons />);
        expect(screen.getByText('Clear All')).toBeInTheDocument();
        expect(screen.getByText('Apply')).toBeInTheDocument();
    });
    it('Should not render the action button if showActionButtons is false', () => {
        render(<DropdownMenu {...defaultProps} multiple />);
        expect(screen.queryByText('Clear All')).not.toBeInTheDocument();
        expect(screen.queryByText('Apply')).not.toBeInTheDocument();
    });

    // Search Funnctionality
    it('Should render the search input', () => {
        render(<DropdownMenu {...defaultProps} searchable />);
        expect(screen.getByRole('searchbox')).toBeInTheDocument();
    });
    it('Should call onSearchInputChange on typing in search input', async () => {
        const onSearchInputChange = jest.fn();
        render(
            <DropdownMenu
                {...defaultProps}
                searchable
                onSearchInputChange={onSearchInputChange}
            />
        );

        fireEvent.change(screen.getByRole('textbox'), {
            target: { value: 'Search' },
        });
        await new Promise((resolve) => {
            setTimeout(resolve, 1000);
        });
        expect(onSearchInputChange).toHaveBeenCalledWith('Search');
    });
    it('Should run the default search functionality', async () => {
        render(
            <DropdownMenu
                {...defaultProps}
                searchable
                items={getDummyOptions(3)}
            />
        );

        // Should filter the items on typing in search input
        fireEvent.change(screen.getByRole('textbox'), {
            target: { value: 'Item 1' },
        });
        await new Promise((resolve) =>
            setTimeout(() => {
                const options = screen.getAllByRole('option');
                expect(options).toHaveLength(1);
                expect(options[0]).toHaveTextContent('Item 1');
                resolve(true);
            }, 600)
        );

        // Should show all items on clearing the search input
        fireEvent.change(screen.getByRole('textbox'), {
            target: { value: '' },
        });
        await new Promise((resolve) =>
            setTimeout(() => {
                expect(screen.getAllByRole('option')).toHaveLength(3);
                resolve(true);
            }, 600)
        );
    }, 3000);

    // Single Select Mode Flow
    it('Should run entire flow correctly in single select mode if no action buttons', () => {
        const onChange = jest.fn();
        const items = getDummyOptions(3);
        render(
            <DropdownMenu {...defaultProps} items={items} onChange={onChange} />
        );

        // Should call onChange on clicking an item
        fireEvent.click(screen.getByText('Item 1'));
        let selectedItems = screen.getAllByRole('option', {
            selected: true,
        });
        expect(onChange).toHaveBeenCalledWith(items[1]);
        expect(selectedItems).toHaveLength(1);

        // Should call onChange on clicking another item
        fireEvent.click(screen.getByText('Item 2'));
        selectedItems = screen.getAllByRole('option', {
            selected: true,
        });
        expect(onChange).toHaveBeenCalledWith(items[2]);
        expect(selectedItems).toHaveLength(1);
    });
    it('Should run entire flow correctly in single select mode if action buttons are present', () => {
        const onChange = jest.fn();
        const items = getDummyOptions(3);
        render(
            <DropdownMenu
                {...defaultProps}
                items={items}
                onChange={onChange}
                showActionButtons
            />
        );

        // Should not call onChange on clicking an item
        fireEvent.click(screen.getByText('Item 1'));
        let selectedItems = screen.getAllByRole('option', {
            selected: true,
        });
        expect(selectedItems).toHaveLength(1);
        expect(onChange).not.toHaveBeenCalled();

        // Should call onChange on clicking Apply
        fireEvent.click(screen.getByText('Apply'));
        selectedItems = screen.getAllByRole('option', {
            selected: true,
        });
        expect(selectedItems).toHaveLength(1);
        expect(onChange).toHaveBeenCalledWith(items[1]);

        // Should change selected item on clicking another item
        fireEvent.click(screen.getByText('Item 2'));
        selectedItems = screen.getAllByRole('option', {
            selected: true,
        });
        expect(selectedItems).toHaveLength(1);

        // Should call onChange on clicking Apply
        fireEvent.click(screen.getByText('Apply'));
        selectedItems = screen.getAllByRole('option', {
            selected: true,
        });
        expect(selectedItems).toHaveLength(1);
        expect(onChange).toHaveBeenCalledWith(items[2]);
    });

    // Multiple Select Mode Flow
    it('Should run entire flow correctly in multiple select mode if no action buttons are present', () => {
        const onChange = jest.fn();
        const items = getDummyOptions(3);

        render(
            <DropdownMenu
                {...defaultProps}
                items={items}
                onChange={onChange}
                multiple
            />
        );

        // Should not call onChange on clicking an item
        fireEvent.click(screen.getByText('Item 1'));
        let selectedItems = screen.getAllByRole('option', {
            checked: true,
        });
        expect(selectedItems).toHaveLength(1);
        expect(onChange).not.toHaveBeenCalled();

        // Should add to selected items on clicking another item
        fireEvent.click(screen.getByText('Item 2'));
        selectedItems = screen.getAllByRole('option', {
            checked: true,
        });
        expect(selectedItems).toHaveLength(2);
        expect(onChange).not.toHaveBeenCalled();

        // Should call onChange on clicking outside
        fireEvent.mouseDown(document);
        expect(onChange).toHaveBeenCalledWith([items[1], items[2]]);
    });
    it('Should run entire flow correctly in multiple select mode if action buttons are present', () => {
        const onChange = jest.fn();
        const items = getDummyOptions(3);

        render(
            <DropdownMenu
                {...defaultProps}
                items={items}
                onChange={onChange}
                showActionButtons
                multiple
            />
        );

        // Should not call onChange on clicking an item
        fireEvent.click(screen.getByText('Item 1'));
        let selectedItems = screen.getAllByRole('option', {
            checked: true,
        });
        expect(selectedItems).toHaveLength(1);
        expect(onChange).not.toHaveBeenCalled();

        // Should add to selected items on clicking another item
        fireEvent.click(screen.getByText('Item 2'));
        selectedItems = screen.getAllByRole('option', {
            checked: true,
        });
        expect(selectedItems).toHaveLength(2);
        expect(onChange).not.toHaveBeenCalled();

        // Should not call onChange on clicking outside
        fireEvent.mouseDown(document);
        expect(onChange).not.toHaveBeenCalled();

        // Should Clear All Selected Items
        fireEvent.click(screen.getByText('Clear All'));
        selectedItems = screen.queryAllByRole('option', {
            checked: true,
        });
        expect(selectedItems).toHaveLength(0);

        // Should add to selected items on clicking multiple item
        fireEvent.click(screen.getByText('Item 1'));
        fireEvent.click(screen.getByText('Item 2'));
        selectedItems = screen.getAllByRole('option', {
            checked: true,
        });
        expect(selectedItems).toHaveLength(2);

        // Should call onChange on clicking Apply
        fireEvent.click(screen.getByText('Apply'));
        selectedItems = screen.getAllByRole('option', {
            checked: true,
        });
        expect(selectedItems).toHaveLength(2);
        expect(onChange).toHaveBeenCalledWith([items[1], items[2]]);
    });

    // Multiple Select Mode Flow with applyOnOptionSelectInMultipleMode
    it('Should call onChange immediately when in multiple select mode, if applyOnOptionSelectInMultipleMode is true', () => {
        const onChange = jest.fn();
        const items = getDummyOptions(3);

        render(
            <DropdownMenu
                {...defaultProps}
                items={items}
                onChange={onChange}
                multiple
                applyOnOptionSelectInMultipleMode
            />
        );

        // Should call onChange immediately on clicking an item
        fireEvent.click(screen.getByText('Item 1'));
        let selectedItems = screen.getAllByRole('option', {
            checked: true,
        });
        expect(selectedItems).toHaveLength(1);
        expect(onChange).toHaveBeenCalledWith([items[1]]);

        // Should add to selected items on clicking another item
        fireEvent.click(screen.getByText('Item 2'));
        selectedItems = screen.getAllByRole('option', {
            checked: true,
        });
        expect(selectedItems).toHaveLength(2);
        expect(onChange).toHaveBeenCalledWith([items[1], items[2]]);
    });

    // Accessibility
    it('Should navigate through items using keyboard', () => {
        const items = getDummyOptions(3);
        render(<DropdownMenu {...defaultProps} items={items} />);

        // Should go to next item on pressing down arrow key
        const options = screen.getAllByRole('option');
        fireEvent.keyDown(options[0], { key: 'ArrowDown' });
        expect(options[1]).toHaveFocus();

        // Should go to previous item on pressing up arrow key
        fireEvent.keyDown(options[1], { key: 'ArrowUp' });
        expect(options[0]).toHaveFocus();

        // Should select the item on pressing enter key
        fireEvent.keyDown(options[0], { key: 'Enter' });
        expect(options[0]).toHaveAttribute('aria-selected', 'true');
        fireEvent.keyDown(options[1], { key: 'Enter' });
        expect(options[0]).toHaveAttribute('aria-selected', 'false');
        expect(options[1]).toHaveAttribute('aria-selected', 'true');
    });

    // ScrollToOnOpen Functionality
    describe('ScrollToOnOpen Functionality', () => {
        let mockScrollIntoView: jest.Mock;

        beforeEach(() => {
            mockScrollIntoView = jest.fn();
            Element.prototype.scrollIntoView = mockScrollIntoView;
        });

        afterEach(() => {
            jest.clearAllMocks();
        });

        it('Should scroll to the first item with scrollToOnOpen: true when dropdown renders', async () => {
            const items = [
                {
                    type: BaseItemType.OPTION as BaseItemType.OPTION,
                    label: 'Item 0',
                    value: 'item-0',
                },
                {
                    type: BaseItemType.OPTION as BaseItemType.OPTION,
                    label: 'Item 1',
                    value: 'item-1',
                    scrollToOnOpen: true,
                },
                {
                    type: BaseItemType.OPTION as BaseItemType.OPTION,
                    label: 'Item 2',
                    value: 'item-2',
                },
            ];

            render(<DropdownMenu {...defaultProps} items={items} />);

            // Wait for the scroll timeout
            await new Promise((resolve) => setTimeout(resolve, 150));

            expect(mockScrollIntoView).toHaveBeenCalledWith({
                behavior: 'smooth',
                block: 'start',
                inline: 'nearest',
            });
        });

        it('Should scroll to the first item with scrollToOnOpen: true, not the second one', async () => {
            const items = [
                {
                    type: BaseItemType.OPTION as BaseItemType.OPTION,
                    label: 'Item 0',
                    value: 'item-0',
                },
                {
                    type: BaseItemType.OPTION as BaseItemType.OPTION,
                    label: 'Item 1',
                    value: 'item-1',
                    scrollToOnOpen: true,
                },
                {
                    type: BaseItemType.OPTION as BaseItemType.OPTION,
                    label: 'Item 2',
                    value: 'item-2',
                    scrollToOnOpen: true, // This should be ignored
                },
            ];

            render(<DropdownMenu {...defaultProps} items={items} />);

            // Wait for the scroll timeout
            await new Promise((resolve) => setTimeout(resolve, 150));

            // Should only be called once for the first marked item
            expect(mockScrollIntoView).toHaveBeenCalledTimes(1);
        });

        it('Should work with sub-headers that have scrollToOnOpen: true', async () => {
            const items = [
                {
                    type: BaseItemType.OPTION as BaseItemType.OPTION,
                    label: 'Item 0',
                    value: 'item-0',
                },
                {
                    type: BaseItemType.SUB_HEADER as BaseItemType.SUB_HEADER,
                    title: 'Important Section',
                    scrollToOnOpen: true,
                },
                {
                    type: BaseItemType.OPTION as BaseItemType.OPTION,
                    label: 'Item 1',
                    value: 'item-1',
                },
            ];

            render(<DropdownMenu {...defaultProps} items={items} />);

            // Wait for the scroll timeout
            await new Promise((resolve) => setTimeout(resolve, 150));

            expect(mockScrollIntoView).toHaveBeenCalledWith({
                behavior: 'smooth',
                block: 'start',
                inline: 'nearest',
            });
        });

        it('Should not scroll if no items have scrollToOnOpen: true', async () => {
            const items = getDummyOptions(3);

            render(<DropdownMenu {...defaultProps} items={items} />);

            // Wait for the scroll timeout
            await new Promise((resolve) => setTimeout(resolve, 150));

            expect(mockScrollIntoView).not.toHaveBeenCalled();
        });

        it('Should re-trigger scroll when items change', async () => {
            const { rerender } = render(
                <DropdownMenu {...defaultProps} items={getDummyOptions(3)} />
            );

            // Wait for initial render
            await new Promise((resolve) => setTimeout(resolve, 150));

            // Should not scroll initially
            expect(mockScrollIntoView).not.toHaveBeenCalled();

            // Update items with scrollToOnOpen
            const newItems = [
                {
                    type: BaseItemType.OPTION as BaseItemType.OPTION,
                    label: 'New Item 0',
                    value: 'new-item-0',
                },
                {
                    type: BaseItemType.OPTION as BaseItemType.OPTION,
                    label: 'New Item 1',
                    value: 'new-item-1',
                    scrollToOnOpen: true,
                },
            ];

            rerender(<DropdownMenu {...defaultProps} items={newItems} />);

            // Wait for the scroll timeout
            await new Promise((resolve) => setTimeout(resolve, 150));

            expect(mockScrollIntoView).toHaveBeenCalledWith({
                behavior: 'smooth',
                block: 'start',
                inline: 'nearest',
            });
        });
    });

    const mixedItems: BaseItemProps[] = [
        { type: BaseItemType.DIVIDER },
        { type: BaseItemType.SUB_HEADER, title: 'Fruit' },
        {
            type: BaseItemType.OPTION,
            label: 'Apple',
            value: 'apple',
            disabled: true,
        },
        { type: BaseItemType.OPTION, label: 'Mango', value: 'mango' },
        { type: BaseItemType.DIVIDER },
        { type: BaseItemType.OPTION, label: 'Banana', value: 'banana' },
        {
            type: BaseItemType.OPTION,
            label: 'Cherry',
            value: 'cherry',
            disabled: true,
        },
    ];

    const getOption = (name: string) => screen.getByRole('option', { name });

    const focus = (element: HTMLElement) => act(() => element.focus());

    describe('Keyboard', () => {
        it('moves over dividers and disabled options', () => {
            render(<DropdownMenu {...defaultProps} items={mixedItems} />);
            focus(getOption('Mango'));
            fireEvent.keyDown(getOption('Mango'), { key: 'ArrowDown' });
            expect(getOption('Banana')).toHaveFocus();
            fireEvent.keyDown(getOption('Banana'), { key: 'ArrowUp' });
            expect(getOption('Mango')).toHaveFocus();
            fireEvent.keyDown(getOption('Mango'), { key: 'ArrowUp' });
            expect(screen.getByText('Fruit')).toHaveFocus();
        });

        it('goes to the first item after the last item when the list starts with a divider', () => {
            render(<DropdownMenu {...defaultProps} items={mixedItems} />);
            focus(getOption('Banana'));
            fireEvent.keyDown(getOption('Banana'), { key: 'ArrowDown' });
            expect(screen.getByText('Fruit')).toHaveFocus();
        });

        it('goes to the first and the last enabled option on Home and End', () => {
            render(<DropdownMenu {...defaultProps} items={mixedItems} />);
            focus(getOption('Mango'));
            expect(fireEvent.keyDown(getOption('Mango'), { key: 'End' })).toBe(
                false
            );
            expect(getOption('Banana')).toHaveFocus();
            fireEvent.keyDown(getOption('Banana'), { key: 'Home' });
            expect(getOption('Mango')).toHaveFocus();
        });

        it('leaves Home and End to the text cursor in the search box', () => {
            render(
                <DropdownMenu {...defaultProps} items={mixedItems} searchable />
            );
            const input = screen.getByRole('textbox');
            focus(input);
            expect(fireEvent.keyDown(input, { key: 'Home' })).toBe(true);
            expect(input).toHaveFocus();
        });

        it('selects with Space and does nothing on a disabled option', () => {
            const onChange = jest.fn();
            render(
                <DropdownMenu
                    {...defaultProps}
                    items={mixedItems}
                    onChange={onChange}
                />
            );
            fireEvent.keyDown(getOption('Apple'), { key: ' ' });
            expect(onChange).not.toHaveBeenCalled();
            fireEvent.keyDown(getOption('Mango'), { key: ' ' });
            expect(onChange).toHaveBeenCalledTimes(1);
            expect(onChange).toHaveBeenCalledWith(mixedItems[3]);
        });

        it('does not throw on Enter in the search box', () => {
            const onChange = jest.fn();
            render(
                <DropdownMenu
                    {...defaultProps}
                    items={mixedItems}
                    onChange={onChange}
                    searchable
                />
            );
            fireEvent.keyDown(screen.getByRole('textbox'), { key: 'Enter' });
            expect(onChange).not.toHaveBeenCalled();
        });

        it('moves from the search box to the first item when the list starts with a divider', () => {
            render(
                <DropdownMenu {...defaultProps} items={mixedItems} searchable />
            );
            const input = screen.getByRole('textbox');
            fireEvent.keyDown(input, { key: 'ArrowDown' });
            expect(screen.getByText('Fruit')).toHaveFocus();
            fireEvent.keyDown(screen.getByText('Fruit'), { key: 'ArrowUp' });
            expect(input).toHaveFocus();
        });
    });

    describe('Tab', () => {
        it('has one tab stop in the list', () => {
            render(<DropdownMenu {...defaultProps} items={mixedItems} />);
            expect(getOption('Mango')).toHaveAttribute('tabindex', '0');
            expect(getOption('Banana')).toHaveAttribute('tabindex', '-1');
            expect(screen.getByText('Fruit')).toHaveAttribute('tabindex', '-1');
            fireEvent.focus(getOption('Banana'));
            expect(getOption('Mango')).toHaveAttribute('tabindex', '-1');
            expect(getOption('Banana')).toHaveAttribute('tabindex', '0');
        });

        it('starts at the selected option', () => {
            render(
                <DropdownMenu
                    {...defaultProps}
                    items={mixedItems}
                    value={mixedItems[5] as BaseItemOptionProps}
                />
            );
            expect(getOption('Banana')).toHaveAttribute('tabindex', '0');
        });

        it('leaves the menu instead of moving to the next option', () => {
            const onChange = jest.fn();
            const onTabOut = jest.fn();
            render(
                <DropdownMenu
                    {...defaultProps}
                    items={mixedItems}
                    onChange={onChange}
                    onTabOut={onTabOut}
                />
            );
            focus(getOption('Mango'));
            expect(fireEvent.keyDown(getOption('Mango'), { key: 'Tab' })).toBe(
                true
            );
            expect(getOption('Mango')).toHaveFocus();
            expect(onTabOut).toHaveBeenCalledTimes(1);
            fireEvent.keyDown(getOption('Mango'), {
                key: 'Tab',
                shiftKey: true,
            });
            expect(onTabOut).toHaveBeenCalledTimes(2);
            expect(onChange).not.toHaveBeenCalled();
        });

        it('stays in the menu when there is a button after the list', () => {
            const onTabOut = jest.fn();
            render(
                <DropdownMenu
                    {...defaultProps}
                    items={mixedItems}
                    onTabOut={onTabOut}
                    showActionButtons
                />
            );
            fireEvent.keyDown(getOption('Mango'), { key: 'Tab' });
            expect(onTabOut).not.toHaveBeenCalled();
            fireEvent.keyDown(screen.getByRole('button', { name: 'Apply' }), {
                key: 'Tab',
            });
            expect(onTabOut).toHaveBeenCalledTimes(1);
        });

        it('applies the selection in multiple mode, as a click outside does', () => {
            const onChange = jest.fn();
            render(
                <DropdownMenu
                    {...defaultProps}
                    items={mixedItems}
                    onChange={onChange}
                    multiple
                />
            );
            fireEvent.click(getOption('Mango'));
            fireEvent.focus(getOption('Mango'));
            expect(onChange).not.toHaveBeenCalled();
            fireEvent.keyDown(getOption('Mango'), { key: 'Tab' });
            expect(onChange).toHaveBeenCalledTimes(1);
            expect(onChange).toHaveBeenCalledWith([mixedItems[3]]);
        });
    });

    describe('Escape', () => {
        const props = {
            ...defaultProps,
            items: mixedItems,
            multiple: true,
        };

        it('applies the selection when there is no onEscape', () => {
            const onChange = jest.fn();
            render(<DropdownMenu {...props} onChange={onChange} />);
            fireEvent.click(getOption('Mango'));
            fireEvent.keyDown(getOption('Mango'), { key: 'Escape' });
            expect(onChange).toHaveBeenCalledWith([mixedItems[3]]);
        });

        it('calls only onEscape when it is given', () => {
            const onChange = jest.fn();
            const onEscape = jest.fn();
            render(
                <DropdownMenu
                    {...props}
                    onChange={onChange}
                    onEscape={onEscape}
                    searchable
                />
            );
            fireEvent.click(getOption('Mango'));
            fireEvent.keyDown(getOption('Mango'), { key: 'Escape' });
            fireEvent.keyDown(screen.getByRole('textbox'), { key: 'Escape' });
            expect(onEscape).toHaveBeenCalledTimes(2);
            expect(onChange).not.toHaveBeenCalled();
        });
    });

    describe('Accessibility', () => {
        it('puts the options in a named listbox', () => {
            render(
                <DropdownMenu
                    {...defaultProps}
                    id="fruit"
                    title="Choose fruit"
                    items={mixedItems}
                    multiple
                />
            );
            const listbox = screen.getByRole('listbox', {
                name: 'Choose fruit',
            });
            expect(listbox).toHaveAttribute('id', 'fruit-listbox');
            expect(listbox).toHaveAttribute('aria-multiselectable', 'true');
            expect(listbox).toContainElement(getOption('Mango'));
            expect(screen.getByRole('menu')).toHaveAttribute('id', 'fruit');
        });

        it('links the description of an option', () => {
            render(
                <DropdownMenu
                    {...defaultProps}
                    items={[
                        {
                            type: BaseItemType.OPTION,
                            label: 'Mango',
                            value: 'mango',
                            description: 'In season',
                        },
                    ]}
                />
            );
            expect(getOption('Mango')).toHaveAccessibleDescription('In season');
        });
    });

    it('logs no key warning for more than one divider and sub-header', () => {
        const consoleError = jest.spyOn(console, 'error').mockImplementation();
        render(
            <DropdownMenu
                {...defaultProps}
                items={[
                    ...mixedItems,
                    { type: BaseItemType.SUB_HEADER, title: 'Fruit' },
                ]}
            />
        );
        expect(consoleError).not.toHaveBeenCalled();
        consoleError.mockRestore();
    });

    it('sets a function ref and still applies on a click outside', () => {
        const ref = jest.fn();
        const onChange = jest.fn();
        render(
            <DropdownMenu
                {...defaultProps}
                ref={ref}
                items={mixedItems}
                multiple
                onChange={onChange}
            />
        );
        expect(ref).toHaveBeenCalledWith(screen.getByRole('menu'));
        fireEvent.click(getOption('Mango'));
        fireEvent.mouseDown(document.body);
        expect(onChange).toHaveBeenCalledWith([mixedItems[3]]);
    });

    describe('Search', () => {
        beforeEach(() => jest.useFakeTimers());
        afterEach(() => jest.useRealTimers());

        const search = (text: string) => {
            fireEvent.change(screen.getByRole('textbox'), {
                target: { value: text },
            });
            act(() => {
                jest.advanceTimersByTime(500);
            });
        };

        it('keeps the sub-headers when the search text is empty', () => {
            render(
                <DropdownMenu {...defaultProps} items={mixedItems} searchable />
            );
            act(() => {
                jest.advanceTimersByTime(500);
            });
            expect(screen.getByText('Fruit')).toBeInTheDocument();
            search('an');
            expect(screen.queryByText('Fruit')).not.toBeInTheDocument();
            expect(screen.getAllByRole('option')).toHaveLength(2);
            search('');
            expect(screen.getByText('Fruit')).toBeInTheDocument();
            expect(screen.getAllByRole('option')).toHaveLength(4);
        });

        it('moves and selects in the search result', () => {
            const onChange = jest.fn();
            render(
                <DropdownMenu
                    {...defaultProps}
                    items={mixedItems}
                    onChange={onChange}
                    searchable
                />
            );
            search('banana');
            fireEvent.keyDown(screen.getByRole('textbox'), {
                key: 'ArrowDown',
            });
            expect(getOption('Banana')).toHaveFocus();
            fireEvent.keyDown(getOption('Banana'), { key: 'Enter' });
            expect(onChange).toHaveBeenCalledWith(mixedItems[5]);
        });

        it('filters the new items when the items change', () => {
            const { rerender } = render(
                <DropdownMenu {...defaultProps} items={mixedItems} searchable />
            );
            search('banana');
            rerender(
                <DropdownMenu
                    {...defaultProps}
                    items={[
                        {
                            type: BaseItemType.OPTION,
                            label: 'Red banana',
                            value: 'red-banana',
                        },
                        {
                            type: BaseItemType.OPTION,
                            label: 'Kiwi',
                            value: 'kiwi',
                        },
                    ]}
                    searchable
                />
            );
            expect(screen.getAllByRole('option')).toHaveLength(1);
            expect(getOption('Red banana')).toBeInTheDocument();
        });

        it('uses the latest onSearchInputChange', () => {
            const first = jest.fn();
            const second = jest.fn();
            const { rerender } = render(
                <DropdownMenu
                    {...defaultProps}
                    searchable
                    onSearchInputChange={first}
                />
            );
            fireEvent.change(screen.getByRole('textbox'), {
                target: { value: 'a' },
            });
            rerender(
                <DropdownMenu
                    {...defaultProps}
                    searchable
                    onSearchInputChange={second}
                />
            );
            act(() => {
                jest.advanceTimersByTime(500);
            });
            expect(first).not.toHaveBeenCalled();
            expect(second).toHaveBeenCalledTimes(1);
            expect(second).toHaveBeenCalledWith('a');
        });

        it('cancels the pending search on unmount', () => {
            const onSearchInputChange = jest.fn();
            const { unmount } = render(
                <DropdownMenu
                    {...defaultProps}
                    searchable
                    onSearchInputChange={onSearchInputChange}
                />
            );
            fireEvent.change(screen.getByRole('textbox'), {
                target: { value: 'a' },
            });
            unmount();
            jest.advanceTimersByTime(1000);
            expect(onSearchInputChange).not.toHaveBeenCalled();
        });

        it('names the search box and gives each one its own id', () => {
            render(
                <>
                    <DropdownMenu {...defaultProps} searchable />
                    <DropdownMenu
                        {...defaultProps}
                        searchable
                        searchPlaceholder="Find"
                    />
                </>
            );
            const [first, second] = screen.getAllByRole('textbox');
            expect(first).toHaveAccessibleName('Search');
            expect(second).toHaveAccessibleName('Find');
            expect(first.id).not.toBe(second.id);
        });
    });
});
