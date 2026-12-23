import '@testing-library/jest-dom';

import { act, fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import { BaseItemOptionProps, BaseItemType } from '../../DropdownMenu';
import Modal from '../../Modal';
import Combobox from './Combobox';
import { ComboboxProps } from './types';

const getDummyOptions = (count: number): BaseItemOptionProps[] => {
    return Array.from({ length: count }, (_, i) => ({
        type: BaseItemType.OPTION,
        label: `Item ${i}`,
        value: `item-${i}`,
    }));
};

const defaultProps: ComboboxProps = {
    items: [],
    value: null,
    name: 'combobox',
    placeholder: 'Select items',
    applyOnOptionSelectInMultipleMode: true,
    multiple: true,
};

describe('Combobox', () => {
    // Rendering trigger
    it('Should render the combobox trigger', () => {
        const { getByRole } = render(<Combobox {...defaultProps} />);
        expect(getByRole('combobox')).toBeInTheDocument();
        expect(getByRole('textbox')).toBeInTheDocument();
    });

    // Rendering label
    it('Should render the label', () => {
        const { getByText } = render(
            <Combobox {...defaultProps} label="Combobox label" />
        );
        expect(getByText('Combobox label')).toBeInTheDocument();
    });

    // Rendering placeholder
    it('Should render the placeholder', () => {
        const { getByPlaceholderText } = render(
            <Combobox {...defaultProps} placeholder="Search here" />
        );
        expect(getByPlaceholderText('Search here')).toBeInTheDocument();
    });

    // Rendering Help Message
    it('Should render the help message', () => {
        const { getByText } = render(
            <Combobox {...defaultProps} helpMessage="Help message" />
        );
        expect(getByText('Help message')).toBeInTheDocument();
    });

    // Rendering Error Message
    it('Should render the error message', () => {
        const { getByText } = render(
            <Combobox {...defaultProps} errorMessage="Error message" />
        );
        expect(getByText('Error message')).toBeInTheDocument();
    });

    // Testing functionality of the text input in combobox, should call onTextInputChange when typing
    it('Should call onTextInputChange when typing in the input', async () => {
        const onTextInputChange = jest.fn();
        render(
            <Combobox {...defaultProps} onTextInputChange={onTextInputChange} />
        );

        fireEvent.change(screen.getByRole('textbox'), {
            target: { value: 'Test' },
        });
        await act(async () => {
            await new Promise((resolve) => {
                setTimeout(resolve, 1000);
            });
        });
        expect(onTextInputChange).toHaveBeenCalledWith('Test');
    });

    // Testing opening and closing of the dropdown menu
    it('Should open the dropdown menu on trigger click', () => {
        const items = getDummyOptions(3);
        render(<Combobox {...defaultProps} items={items} />);

        fireEvent.click(screen.getByRole('textbox'));
        expect(screen.getByText('Item 0')).toBeInTheDocument();

        fireEvent.click(screen.getByRole('textbox'));
        expect(screen.queryByText('Item 0')).not.toBeInTheDocument();
    });

    it('Should call onChange and close dropdown menu when selecting an item in single select mode', () => {
        const onChange = jest.fn();
        const items = getDummyOptions(3);
        render(
            <Combobox
                {...defaultProps}
                items={items}
                onChange={onChange}
                multiple={false}
            />
        );

        fireEvent.click(screen.getByRole('combobox'));
        fireEvent.click(screen.getByText('Item 0'));
        expect(onChange).toHaveBeenCalledWith(items[0]);

        // Closes the dropdown after selection
        expect(screen.queryByText('Item 1')).not.toBeInTheDocument();

        // Tag is visible with selected item
        expect(screen.getByText('Item 0')).toBeInTheDocument();

        fireEvent.click(screen.getByRole('textbox'));
        fireEvent.click(screen.getByText('Item 1'));
        expect(onChange).toHaveBeenCalledWith(items[1]);

        // Closes the dropdown after selection
        expect(screen.queryByText('Item 0')).not.toBeInTheDocument();
        expect(screen.queryByText('Item 2')).not.toBeInTheDocument();

        // Tag is visible with selected item
        expect(screen.getByText('Item 1')).toBeInTheDocument();
    });

    it('Should call onChange when selecting items in multi-select mode and closes when clicking outside', () => {
        const onChange = jest.fn();
        const items = getDummyOptions(3);
        render(
            <Combobox
                {...defaultProps}
                items={items}
                onChange={onChange}
                multiple
            />
        );

        fireEvent.click(screen.getByRole('textbox'));
        fireEvent.click(screen.getByText('Item 0'));
        fireEvent.click(screen.getByText('Item 1'));
        expect(onChange).toHaveBeenCalledWith([items[0], items[1]]);

        // Not closed yet, so all options should still be visible
        expect(screen.getByText('Item 2')).toBeInTheDocument();

        // Clicking outside should close the dropdown
        fireEvent.click(screen.getByRole('textbox'));
        expect(screen.queryByText('Item 2')).not.toBeInTheDocument();

        // But selected items should still be visible as tags
        expect(screen.getByText('Item 0')).toBeInTheDocument();
        expect(screen.getByText('Item 1')).toBeInTheDocument();
    });

    // In single-select mode, if showActionButtons is true, it should only call onChange when clicking on "Apply" button and not on item click or clicking outside
    it('Should not call onChange on item click in single select mode with showActionButtons', () => {
        const onChange = jest.fn();
        const onClose = jest.fn();
        const items = getDummyOptions(3);

        render(
            <Combobox
                {...defaultProps}
                items={items}
                onChange={onChange}
                onClose={onClose}
                multiple={false}
                showActionButtons
            />
        );

        fireEvent.click(screen.getByRole('textbox'));
        fireEvent.click(screen.getByText('Item 0'));
        const selectedItems = screen.getAllByRole('option', {
            selected: true,
        });
        expect(selectedItems).toHaveLength(1);

        expect(onChange).not.toHaveBeenCalled();
        expect(onClose).not.toHaveBeenCalled();

        // Clicking outside should not call onChange
        fireEvent.click(screen.getByRole('textbox'));

        expect(onChange).not.toHaveBeenCalled();
        expect(screen.queryByText('Item 0')).not.toBeInTheDocument();

        // Clicking "Apply" after clicking on option should call onChange
        fireEvent.click(screen.getByRole('textbox'));
        fireEvent.click(screen.getByText('Item 0'));
        fireEvent.click(screen.getByText('Apply'));
        expect(onChange).toHaveBeenCalledWith(items[0]);

        // Selected item should be visible as tag, and dropdown should close
        expect(screen.queryByText('Item 0')).toBeInTheDocument();
        expect(screen.queryByText('Item 1')).not.toBeInTheDocument();
    });

    // In multi-select mode, if showActionButtons is true, it should only call onChange on when clicking on "Apply" button and not on item click or clicking outside
    it('Should not call onChange on item click in multiple select mode with showActionButtons', () => {
        const onChange = jest.fn();
        const onClose = jest.fn();
        const items = getDummyOptions(3);

        render(
            <Combobox
                {...defaultProps}
                items={items}
                onChange={onChange}
                onClose={onClose}
                multiple
                showActionButtons
            />
        );

        fireEvent.click(screen.getByRole('textbox'));
        fireEvent.click(screen.getByText('Item 0'));
        fireEvent.click(screen.getByText('Item 1'));
        let selectedItems = screen.getAllByRole('option', {
            checked: true,
        });
        expect(selectedItems).toHaveLength(2);

        expect(onChange).not.toHaveBeenCalled();
        expect(onClose).not.toHaveBeenCalled();

        // Clicking outside should not call onChange
        fireEvent.click(screen.getByRole('textbox'));
        expect(onChange).not.toHaveBeenCalled();
        expect(screen.queryByText('Item 0')).not.toBeInTheDocument();
        expect(screen.queryByText('Item 1')).not.toBeInTheDocument();

        // Clicking "Apply" after selecting on options should call onChange
        fireEvent.click(screen.getByRole('textbox'));
        fireEvent.click(screen.getByText('Item 0'));
        fireEvent.click(screen.getByText('Item 1'));
        selectedItems = screen.getAllByRole('option', {
            checked: true,
        });
        expect(selectedItems).toHaveLength(2);

        // Clicking on Apply button should call onChange and close the dropdown
        fireEvent.click(screen.getByText('Apply'));
        expect(onChange).toHaveBeenCalledWith([items[0], items[1]]);

        // Selected item should be visible as tag, and dropdown should close
        expect(screen.queryByText('Item 0')).toBeInTheDocument();
        expect(screen.queryByText('Item 1')).toBeInTheDocument();
        expect(screen.queryByText('Item 2')).not.toBeInTheDocument();
    });

    // Checking disabled state
    it('Should not open the dropdown when disabled', () => {
        render(<Combobox {...defaultProps} isDisabled />);

        fireEvent.click(screen.getByRole('textbox'));
        expect(screen.queryByText('Item 0')).not.toBeInTheDocument();
    });

    // Checking custom tag rendering using renderValue prop
    it('Should render custom value using renderValue prop', () => {
        const items = getDummyOptions(3);
        render(
            <Combobox
                {...defaultProps}
                items={items}
                renderValue={({ item, onDismiss }) => (
                    <div data-testid="custom-tag">
                        {item.label}
                        <button type="button" onClick={onDismiss}>
                            x
                        </button>
                    </div>
                )}
            />
        );

        // Open dropdown and select an item
        fireEvent.click(screen.getByRole('textbox'));
        fireEvent.click(screen.getByText('Item 0'));

        // Check if custom tag is rendered
        expect(screen.getByTestId('custom-tag')).toBeInTheDocument();

        // Dismiss the tag
        fireEvent.click(screen.getByText('x'));
        expect(screen.queryByTestId('custom-tag')).not.toBeInTheDocument();
    });

    // Check shouldDismissOnBackspace functionality for multiple select mode
    it('Should dismiss last selected item on Backspace when shouldDismissOnBackspace is true in multiple mode', () => {
        const onChange = jest.fn();
        const items = getDummyOptions(3);
        render(
            <Combobox
                {...defaultProps}
                items={items}
                onChange={onChange}
                shouldDismissOnBackspace
                multiple
            />
        );

        // Open dropdown and select two items
        fireEvent.click(screen.getByRole('textbox'));
        fireEvent.click(screen.getByText('Item 0'));
        expect(onChange).toHaveBeenCalledWith([items[0]]);
        fireEvent.click(screen.getByText('Item 1'));
        expect(onChange).toHaveBeenCalledWith([items[0], items[1]]);

        // Press Backspace
        const input = screen.getByRole('textbox');
        fireEvent.keyDown(input, { key: 'Backspace', code: 'Backspace' });

        // onChange should be called with only the first item
        expect(onChange).toHaveBeenCalledWith([items[0]]);

        // Only first tag should remain
        expect(screen.getByText('Item 0')).toBeInTheDocument();
        expect(screen.queryByText('Item 1')).not.toBeInTheDocument();
    });

    // Check shouldDismissOnBackspace functionality for single select mode
    it('Should dismiss last selected item on Backspace when shouldDismissOnBackspace is true in single mode', () => {
        const onChange = jest.fn();
        const items = getDummyOptions(3);
        render(
            <Combobox
                {...defaultProps}
                items={items}
                onChange={onChange}
                shouldDismissOnBackspace
                multiple={false}
            />
        );

        // Open dropdown and select an item
        fireEvent.click(screen.getByRole('textbox'));
        fireEvent.click(screen.getByText('Item 0'));
        expect(onChange).toHaveBeenCalledWith(items[0]);

        // Focus input and press Backspace
        const input = screen.getByRole('textbox');
        fireEvent.keyDown(input, { key: 'Backspace', code: 'Backspace' });

        // onChange should be called with null
        expect(onChange).toHaveBeenCalledWith(null);

        // No tags should remain
        expect(screen.queryByText('Item 0')).not.toBeInTheDocument();
    });

    describe('Keyboard', () => {
        const renderCombobox = (props: Partial<ComboboxProps> = {}) => {
            const items = getDummyOptions(3);
            const onChange = jest.fn();
            const onClose = jest.fn();
            render(
                <Combobox
                    {...defaultProps}
                    items={items}
                    onChange={onChange}
                    onClose={onClose}
                    {...props}
                />
            );
            return {
                items,
                onChange,
                onClose,
                input: screen.getByRole('textbox'),
            };
        };

        it('opens the list and moves to the first enabled option on ArrowDown', () => {
            const items = getDummyOptions(3);
            const { input } = renderCombobox({
                items: [{ ...items[0], disabled: true }, items[1], items[2]],
            });
            input.focus();
            expect(fireEvent.keyDown(input, { key: 'ArrowDown' })).toBe(false);
            expect(screen.getAllByRole('option')[1]).toHaveFocus();
        });

        it('moves to the first option when the list is open', () => {
            const { input } = renderCombobox();
            fireEvent.click(input);
            expect(input).toHaveFocus();
            fireEvent.keyDown(input, { key: 'ArrowDown' });
            expect(screen.getAllByRole('option')[0]).toHaveFocus();
        });

        it('does nothing on ArrowDown when the consumer handles the key', () => {
            const items = getDummyOptions(3);
            render(
                <div onKeyDownCapture={(event) => event.preventDefault()}>
                    <Combobox {...defaultProps} items={items} />
                </div>
            );
            fireEvent.keyDown(screen.getByRole('textbox'), {
                key: 'ArrowDown',
            });
            expect(screen.queryByRole('menu')).not.toBeInTheDocument();
        });

        it('selects the option on Enter', () => {
            const { items, input, onChange, onClose } = renderCombobox({
                multiple: false,
            });
            fireEvent.keyDown(input, { key: 'ArrowDown' });
            const [first] = screen.getAllByRole('option');
            fireEvent.keyDown(first, { key: 'ArrowDown' });
            fireEvent.keyDown(screen.getAllByRole('option')[1], {
                key: 'Enter',
            });
            expect(onChange).toHaveBeenCalledTimes(1);
            expect(onChange).toHaveBeenCalledWith(items[1]);
            expect(onClose).toHaveBeenCalledTimes(1);
            expect(screen.queryByRole('menu')).not.toBeInTheDocument();
            expect(input).toHaveFocus();
        });

        it.each(['input', 'option'])(
            'closes on Escape in the %s and applies nothing',
            (place) => {
                const { input, onChange, onClose } = renderCombobox({
                    applyOnOptionSelectInMultipleMode: false,
                });
                fireEvent.click(input);
                fireEvent.change(input, { target: { value: 'Item' } });
                const [first] = screen.getAllByRole('option');
                fireEvent.click(first);
                fireEvent.keyDown(place === 'input' ? input : first, {
                    key: 'Escape',
                });
                expect(screen.queryByRole('menu')).not.toBeInTheDocument();
                expect(onChange).not.toHaveBeenCalled();
                expect(onClose).toHaveBeenCalledTimes(1);
                expect(onClose).toHaveBeenCalledWith([]);
                expect(input).toHaveFocus();
                expect(input).toHaveValue('');
            }
        );

        it('closes on Tab in the input', () => {
            const { input, onClose } = renderCombobox();
            fireEvent.keyDown(input, { key: 'Tab' });
            expect(onClose).not.toHaveBeenCalled();
            fireEvent.click(input);
            expect(fireEvent.keyDown(input, { key: 'Tab' })).toBe(true);
            expect(screen.queryByRole('menu')).not.toBeInTheDocument();
            expect(onClose).toHaveBeenCalledTimes(1);
        });

        it('closes on Tab and goes back to the input on Shift+Tab in the list', () => {
            const { input } = renderCombobox();
            fireEvent.keyDown(input, { key: 'ArrowDown' });
            const [first] = screen.getAllByRole('option');
            expect(
                fireEvent.keyDown(first, { key: 'Tab', shiftKey: true })
            ).toBe(false);
            expect(input).toHaveFocus();
            expect(screen.getByRole('menu')).toBeInTheDocument();
            fireEvent.keyDown(input, { key: 'ArrowDown' });
            expect(fireEvent.keyDown(first, { key: 'Tab' })).toBe(true);
            expect(screen.queryByRole('menu')).not.toBeInTheDocument();
            expect(input).toHaveFocus();
        });

        it('closes only the list when it is in a modal', () => {
            const onHide = jest.fn();
            render(
                <Modal isOpen hideOnClickAway onHide={onHide}>
                    <Combobox {...defaultProps} items={getDummyOptions(2)} />
                </Modal>
            );
            const input = screen.getByRole('textbox');
            fireEvent.click(input);
            fireEvent.keyDown(input, { key: 'Escape' });
            expect(screen.queryByRole('menu')).not.toBeInTheDocument();
            expect(onHide).not.toHaveBeenCalled();
            fireEvent.keyDown(input, { key: 'Escape' });
            expect(onHide).toHaveBeenCalledTimes(1);
        });
    });

    describe('Search', () => {
        beforeEach(() => jest.useFakeTimers());
        afterEach(() => jest.useRealTimers());

        const wait = () =>
            act(() => {
                jest.advanceTimersByTime(500);
            });
        const type = (text: string) => {
            fireEvent.change(screen.getByRole('textbox'), {
                target: { value: text },
            });
        };
        const items = [
            { type: BaseItemType.SUB_HEADER as const, title: 'Things' },
            ...getDummyOptions(3),
        ];

        it('filters the options and shows the full list again after a selection', () => {
            render(<Combobox {...defaultProps} items={items} />);
            type('Item 1');
            wait();
            expect(screen.getAllByRole('option')).toHaveLength(1);
            fireEvent.click(screen.getByRole('option'));
            expect(screen.getAllByRole('option')).toHaveLength(3);
            expect(screen.getByText('Things')).toBeInTheDocument();
            expect(screen.getByRole('textbox')).toHaveValue('');
        });

        it('shows the new items without a filter when the items change', () => {
            const { rerender } = render(
                <Combobox {...defaultProps} items={items} />
            );
            type('Item 1');
            wait();
            rerender(
                <Combobox
                    {...defaultProps}
                    items={[
                        {
                            type: BaseItemType.OPTION,
                            label: 'From server',
                            value: 'server',
                        },
                    ]}
                />
            );
            expect(screen.getByText('From server')).toBeInTheDocument();
        });

        it('does not filter when useDefaultSearchMethod is false', () => {
            const onTextInputChange = jest.fn();
            render(
                <Combobox
                    {...defaultProps}
                    items={items}
                    useDefaultSearchMethod={false}
                    onTextInputChange={onTextInputChange}
                />
            );
            type('Item 1');
            wait();
            expect(onTextInputChange).toHaveBeenCalledTimes(1);
            expect(onTextInputChange).toHaveBeenCalledWith('Item 1');
            expect(screen.getAllByRole('option')).toHaveLength(3);
        });

        it('drops a pending search when an option is selected', () => {
            const onTextInputChange = jest.fn();
            render(
                <Combobox
                    {...defaultProps}
                    items={items}
                    onTextInputChange={onTextInputChange}
                />
            );
            type('Item 1');
            fireEvent.click(screen.getAllByRole('option')[0]);
            wait();
            expect(onTextInputChange.mock.calls).toEqual([['']]);
            expect(screen.getAllByRole('option')).toHaveLength(3);
        });

        it('cancels the pending search on unmount', () => {
            const onTextInputChange = jest.fn();
            const { unmount } = render(
                <Combobox
                    {...defaultProps}
                    onTextInputChange={onTextInputChange}
                />
            );
            type('a');
            unmount();
            jest.advanceTimersByTime(1000);
            expect(onTextInputChange).not.toHaveBeenCalled();
        });
    });

    describe('Accessibility', () => {
        it('links the label, the messages and the list', () => {
            render(
                <Combobox
                    {...defaultProps}
                    items={getDummyOptions(1)}
                    label="People"
                    helpMessage="Pick one"
                    errorMessage="Required"
                    isRequired
                />
            );
            const input = screen.getByLabelText(/People/);
            expect(input).toBe(screen.getByRole('textbox'));
            expect(input).toHaveAccessibleDescription('Pick one Required');
            expect(input).toHaveAttribute('aria-invalid', 'true');
            expect(input).toHaveAttribute('aria-required', 'true');
            fireEvent.click(input);
            const combobox = screen.getByRole('combobox');
            expect(combobox).toHaveAttribute('aria-expanded', 'true');
            expect(combobox).toHaveAttribute(
                'aria-controls',
                screen.getByRole('listbox').id
            );
        });

        it('keeps the description from inputProps', () => {
            const props = {
                ...defaultProps,
                helpMessage: 'Help',
                inputProps: { 'aria-describedby': 'hint' },
            };
            render(<Combobox {...props} />);
            expect(
                screen.getByRole('textbox').getAttribute('aria-describedby')
            ).toMatch(/^hint help-message-/);
        });
    });

    it('renders on the server without window', () => {
        const windowSpy = jest.spyOn(global, 'window', 'get');
        windowSpy.mockReturnValue(undefined);
        const html = renderToString(
            <Combobox {...defaultProps} label="People" />
        );
        windowSpy.mockRestore();
        expect(html).toContain('role="combobox"');
    });
});
