import '@testing-library/jest-dom';

import { act, fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import { BaseItemOptionProps, BaseItemType } from '../../DropdownMenu';
import Modal from '../../Modal';
import Dropdown from './Dropdown';
import { DropdownProps } from './types';

const getDummyOptions = (count: number): BaseItemOptionProps[] => {
    return Array.from({ length: count }, (_, i) => ({
        type: BaseItemType.OPTION,
        label: `Item ${i}`,
        value: `item-${i}`,
    }));
};

const defaultProps: DropdownProps = {
    items: [],
    value: null,
    name: 'dropdown',
    clearAllButtonText: 'Clear',
    applyButtonText: 'Apply',
    showSelectedValueOnTrigger: false,
};

describe('Dropdown', () => {
    // Rendering Trigger
    it('Should render the trigger', () => {
        const { getByRole } = render(<Dropdown {...defaultProps} />);
        expect(getByRole('button')).toBeInTheDocument();
    });

    // Rendering Label
    it('Should render the label', () => {
        const { getByText } = render(
            <Dropdown {...defaultProps} label="Dropdown" />
        );
        expect(getByText('Dropdown')).toBeInTheDocument();
    });

    // Rendering Placeholder
    it('Should render the placeholder', () => {
        const { getByText } = render(
            <Dropdown {...defaultProps} placeholder="Select an item" />
        );
        expect(getByText('Select an item')).toBeInTheDocument();
    });

    // Rendering Help Message
    it('Should render the help message', () => {
        const { getByText } = render(
            <Dropdown {...defaultProps} helpMessage="Help message" />
        );
        expect(getByText('Help message')).toBeInTheDocument();
    });

    // Rendering Error Message
    it('Should render the error message', () => {
        const { getByText } = render(
            <Dropdown {...defaultProps} errorMessage="Error message" />
        );
        expect(getByText('Error message')).toBeInTheDocument();
    });

    // Single Select Mode Flow
    it('Should run entire flow correctly in single select mode if no action buttons', () => {
        const onChange = jest.fn();
        const items = getDummyOptions(3);

        render(
            <Dropdown
                {...defaultProps}
                placeholder="Select"
                items={items}
                onChange={onChange}
            />
        );

        // Should open the dropdown
        fireEvent.click(screen.getByText('Select'));
        expect(screen.getByText('Item 0')).toBeInTheDocument();

        // Should call onChange on selecting an item
        fireEvent.click(screen.getByText('Item 0'));
        expect(onChange).toHaveBeenCalledWith(items[0]);

        // Should close the dropdown
        expect(screen.queryByText('Item 0')).not.toBeInTheDocument();

        // Should call onChange on selecting another item
        fireEvent.click(screen.getByText('Select'));
        fireEvent.click(screen.getByText('Item 1'));
        expect(onChange).toHaveBeenCalledWith(items[1]);
        expect(screen.queryByText('Item 1')).not.toBeInTheDocument();
    });
    it('Should run entire flow correctly in single select mode if action buttons are present', () => {
        const onChange = jest.fn();
        const items = getDummyOptions(3);

        render(
            <Dropdown
                {...defaultProps}
                placeholder="Select"
                items={items}
                onChange={onChange}
                showActionButtons
            />
        );

        // Should open the dropdown
        fireEvent.click(screen.getByText('Select'));
        expect(screen.getByText('Item 0')).toBeInTheDocument();

        // Should not call onChange on selecting an item
        fireEvent.click(screen.getByText('Item 0'));
        expect(onChange).not.toHaveBeenCalled();

        // Should call onChange on clicking apply button
        fireEvent.click(screen.getByText('Apply'));
        expect(onChange).toHaveBeenCalledWith(items[0]);

        // Should close the dropdown
        expect(screen.queryByText('Item 0')).not.toBeInTheDocument();
    });

    // Multi Select Mode Flow
    it('Should run entire flow correctly in multi select mode if no action buttons', () => {
        const onChange = jest.fn();
        const items = getDummyOptions(3);

        render(
            <Dropdown
                {...defaultProps}
                placeholder="Select items"
                items={items}
                onChange={onChange}
                multiple
            />
        );

        // Should open the dropdown
        fireEvent.click(screen.getByText('Select items'));
        expect(screen.getByText('Item 0')).toBeInTheDocument();

        // Should not call onChange on selecting an item
        fireEvent.click(screen.getByText('Item 0'));
        let selectedItems = screen.getAllByRole('option', {
            checked: true,
        });
        expect(selectedItems).toHaveLength(1);
        expect(onChange).not.toHaveBeenCalled();
        fireEvent.click(screen.getByText('Item 1'));
        selectedItems = screen.getAllByRole('option', {
            checked: true,
        });
        expect(selectedItems).toHaveLength(2);
        expect(onChange).not.toHaveBeenCalled();

        // Should call onChange on clicking outside the dropdown
        fireEvent.mouseDown(document.body);
        fireEvent.click(screen.getByTestId('testid-overlay'));
        expect(onChange).toHaveBeenCalledWith([items[0], items[1]]);

        // Should close the dropdown
        expect(screen.queryByText('Item 0')).not.toBeInTheDocument();
    });
    it('Should run entire flow correctly in multi select mode if action buttons are present', () => {
        const onChange = jest.fn();
        const items = getDummyOptions(3);

        render(
            <Dropdown
                {...defaultProps}
                placeholder="Select"
                items={items}
                onChange={onChange}
                multiple
                showActionButtons
            />
        );

        // Should open the dropdown
        fireEvent.click(screen.getByText('Select'));
        expect(screen.getByText('Item 0')).toBeInTheDocument();

        // Should not call onChange on selecting an item
        fireEvent.click(screen.getByText('Item 0'));
        let selectedItems = screen.getAllByRole('option', {
            checked: true,
        });
        expect(selectedItems).toHaveLength(1);
        expect(onChange).not.toHaveBeenCalled();
        fireEvent.click(screen.getByText('Item 1'));
        selectedItems = screen.getAllByRole('option', {
            checked: true,
        });
        expect(selectedItems).toHaveLength(2);
        expect(onChange).not.toHaveBeenCalled();

        // Should not call onChange on clicking outside the dropdown
        fireEvent.mouseDown(document.body);
        expect(onChange).not.toHaveBeenCalled();

        // Should call onChange on clicking apply button
        fireEvent.click(screen.getByText('Apply'));
        expect(onChange).toHaveBeenCalledWith([items[0], items[1]]);
        expect(screen.queryByText('Item 0')).not.toBeInTheDocument();

        // Should clear the selected items on clicking clear button
        fireEvent.click(screen.getByText('Select'));
        fireEvent.click(screen.getByText('Item 0'));
        fireEvent.click(screen.getByText('Item 1'));
        selectedItems = screen.getAllByRole('option', {
            checked: true,
        });
        expect(selectedItems).toHaveLength(2);
        fireEvent.click(screen.getByText('Clear'));
        selectedItems = screen.queryAllByRole('option', {
            checked: true,
        });
        expect(selectedItems).toHaveLength(0);
        fireEvent.click(screen.getByText('Apply'));
        expect(onChange).toHaveBeenCalledWith([]);
        expect(screen.queryByText('Item 0')).not.toBeInTheDocument();
    });

    // Multi Select Mode Flow with applyOnOptionSelectInMultipleMode
    it('Should call onChange immediately on option click when applyOnOptionSelectInMultipleMode is true', () => {
        const onChange = jest.fn();
        const items = getDummyOptions(3);

        render(
            <Dropdown
                {...defaultProps}
                placeholder="Select items"
                items={items}
                onChange={onChange}
                multiple
                applyOnOptionSelectInMultipleMode
            />
        );

        // Should open the dropdown
        fireEvent.click(screen.getByText('Select items'));
        expect(screen.getByText('Item 0')).toBeInTheDocument();

        // Should call onChange immediately on selecting an item
        fireEvent.click(screen.getByText('Item 0'));
        expect(onChange).toHaveBeenCalledWith([items[0]]);

        // Should call onChange immediately on selecting an item
        fireEvent.click(screen.getByText('Item 1'));
        expect(onChange).toHaveBeenCalledWith([items[0], items[1]]);

        // Should close the dropdown on clicking outside
        fireEvent.click(screen.getByText('Select items'));
        expect(screen.queryByText('Item 0')).not.toBeInTheDocument();
        expect(onChange).toHaveBeenCalledWith([items[0], items[1]]);
    });

    // Show Selected Value
    it('Should show selected value on trigger in single select mode', () => {
        const items = getDummyOptions(3);

        render(
            <Dropdown
                {...defaultProps}
                placeholder="Select"
                items={items}
                showSelectedValueOnTrigger
            />
        );

        // Opening the dropdown and selecting option
        fireEvent.click(screen.getByText('Select'));
        fireEvent.click(screen.getByText('Item 0'));

        // Should show the selected value and not placeholder
        expect(screen.queryByText('Item 0')).toBeInTheDocument();
        expect(screen.queryByText('Select')).not.toBeInTheDocument();
    });
    it('Should show selected value on trigger in multi select mode', () => {
        const items = getDummyOptions(3);

        render(
            <Dropdown
                {...defaultProps}
                placeholder="Select items"
                items={items}
                multiple
                showSelectedValueOnTrigger
            />
        );

        // Opening the dropdown and selecting option
        fireEvent.click(screen.getByText('Select items'));
        fireEvent.click(screen.getByText('Item 0'));
        fireEvent.click(screen.getByText('Item 1'));
        fireEvent.mouseDown(document.body);

        // Should show the selected value and not placeholder
        expect(screen.queryByText('Select items')).not.toBeInTheDocument();
        expect(screen.queryByText('2 selected')).toBeInTheDocument();
    });

    // Custom Trigger
    it('Should render the custom trigger', () => {
        const onChange = jest.fn();
        const items = getDummyOptions(3);

        render(
            <Dropdown
                {...defaultProps}
                items={items}
                trigger={<button type="button">Custom Trigger</button>}
                onChange={onChange}
            />
        );

        expect(screen.getByText('Custom Trigger')).toBeInTheDocument();

        // Opening the dropdown and selecting option
        fireEvent.click(screen.getByText('Custom Trigger'));

        expect(screen.getByText('Item 0')).toBeInTheDocument();
        fireEvent.click(screen.getByText('Item 0'));

        expect(onChange).toHaveBeenCalledWith(items[0]);
    });

    it('When disabled, it should not show the dropdown when DEFAULT trigger is clicked', () => {
        const onChange = jest.fn();
        const items = getDummyOptions(3);

        render(
            <Dropdown
                {...defaultProps}
                placeholder="Select"
                items={items}
                onChange={onChange}
                isDisabled
            />
        );

        // Should not show the dropdown menu
        fireEvent.click(screen.getByText('Select'));
        expect(screen.queryByText('Item 0')).not.toBeInTheDocument();
    });

    it('When disabled, it should not show the dropdown menu when CUSTOM trigger is clicked', () => {
        const onChange = jest.fn();
        const items = getDummyOptions(3);

        render(
            <Dropdown
                {...defaultProps}
                items={items}
                trigger={<button type="button">Custom Trigger</button>}
                onChange={onChange}
                isDisabled
            />
        );

        // Should not show the dropdown menu
        fireEvent.click(screen.getByText('Custom Trigger'));
        expect(screen.queryByText('Item 0')).not.toBeInTheDocument();
    });

    describe('Trigger', () => {
        it('links the label, the value and the messages', () => {
            const items = getDummyOptions(3);
            render(
                <Dropdown
                    {...defaultProps}
                    items={items}
                    value={items[1]}
                    showSelectedValueOnTrigger
                    label="Category"
                    helpMessage="Pick one"
                    errorMessage="Required"
                />
            );
            const trigger = screen.getByRole('button', {
                name: 'Category Item 1',
            });
            expect(screen.getByLabelText('Category')).toBe(trigger);
            expect(trigger).toHaveAccessibleDescription('Pick one Required');
            expect(trigger).toHaveAttribute('aria-invalid', 'true');
        });

        it('takes its name from ariaLabel or from the value', () => {
            const { rerender } = render(<Dropdown {...defaultProps} />);
            const trigger = screen.getByRole('button', { name: 'Select' });
            expect(trigger).not.toHaveAttribute('aria-describedby');
            expect(trigger).not.toHaveAttribute('aria-invalid');
            rerender(<Dropdown {...defaultProps} ariaLabel="Category" />);
            expect(trigger).toHaveAccessibleName('Category');
            expect(trigger).toHaveAccessibleDescription('Select');
        });

        it('tells the open state and the list that it controls', () => {
            render(<Dropdown {...defaultProps} items={getDummyOptions(2)} />);
            const trigger = screen.getByRole('button');
            expect(trigger).toHaveAttribute('aria-haspopup', 'listbox');
            expect(trigger).toHaveAttribute('aria-expanded', 'false');
            expect(trigger).not.toHaveAttribute('aria-controls');
            fireEvent.click(trigger);
            expect(trigger).toHaveAttribute('aria-expanded', 'true');
            expect(trigger).toHaveAttribute(
                'aria-controls',
                screen.getByRole('listbox').id
            );
        });

        it('uses medium for a missing or an unknown size', () => {
            const { rerender } = render(<Dropdown {...defaultProps} />);
            const trigger = screen.getByRole('button');
            const mediumClass = trigger.className;
            rerender(<Dropdown {...defaultProps} size="large" />);
            expect(trigger.className).not.toBe(mediumClass);
            rerender(<Dropdown {...defaultProps} size={'sm' as any} />);
            expect(trigger.className).toBe(mediumClass);
        });

        it('puts triggerClassName on the field and className on the menu', () => {
            const { container } = render(
                <Dropdown
                    {...defaultProps}
                    items={getDummyOptions(1)}
                    className="menu"
                    triggerClassName="field"
                />
            );
            expect(container.firstChild).toHaveClass('field');
            fireEvent.click(screen.getByRole('button'));
            expect(screen.getByRole('menu')).toHaveClass('menu');
            expect(container.querySelector('.menu')).toBeNull();
        });

        it('renders on the server', () => {
            expect(
                renderToString(<Dropdown {...defaultProps} label="Category" />)
            ).toContain('Category');
        });
    });

    describe('Close', () => {
        const openMenu = (props: Partial<DropdownProps> = {}) => {
            const items = getDummyOptions(3);
            const onChange = jest.fn();
            const onClose = jest.fn();
            render(
                <Dropdown
                    {...defaultProps}
                    items={items}
                    onChange={onChange}
                    onClose={onClose}
                    {...props}
                />
            );
            const trigger = screen.getByRole('button');
            fireEvent.click(trigger);
            return { items, onChange, onClose, trigger };
        };

        it('closes on Escape and applies nothing', () => {
            const { onChange, onClose, trigger } = openMenu({ multiple: true });
            const [first] = screen.getAllByRole('option');
            fireEvent.click(first);
            fireEvent.keyDown(first, { key: 'Escape' });
            expect(screen.queryByRole('menu')).not.toBeInTheDocument();
            expect(onChange).not.toHaveBeenCalled();
            expect(onClose).toHaveBeenCalledTimes(1);
            expect(onClose).toHaveBeenCalledWith([]);
            expect(trigger).toHaveFocus();
        });

        it('keeps the applied value on Escape in single mode', () => {
            const items = getDummyOptions(3);
            const { onChange, onClose } = openMenu({
                items,
                value: items[2],
                showActionButtons: true,
            });
            const [first] = screen.getAllByRole('option');
            fireEvent.click(first);
            fireEvent.keyDown(first, { key: 'Escape' });
            expect(onChange).not.toHaveBeenCalled();
            expect(onClose).toHaveBeenCalledWith(items[2]);
        });

        it('closes on Tab and gives the focus to the trigger', () => {
            const { onChange, onClose, trigger } = openMenu();
            const [first] = screen.getAllByRole('option');
            expect(first).toHaveFocus();
            expect(fireEvent.keyDown(first, { key: 'Tab' })).toBe(true);
            expect(screen.queryByRole('menu')).not.toBeInTheDocument();
            expect(trigger).toHaveFocus();
            expect(onChange).not.toHaveBeenCalled();
            expect(onClose).toHaveBeenCalledTimes(1);
        });

        it('applies a multiple selection on Tab and gives it to onClose', () => {
            const { items, onChange, onClose } = openMenu({ multiple: true });
            const [first] = screen.getAllByRole('option');
            fireEvent.click(first);
            fireEvent.keyDown(first, { key: 'Tab' });
            expect(onChange).toHaveBeenCalledTimes(1);
            expect(onChange).toHaveBeenCalledWith([items[0]]);
            expect(onClose).toHaveBeenCalledWith([items[0]]);
        });

        it('gives the focus back to a custom trigger', () => {
            const { trigger } = openMenu({
                trigger: <button type="button">Open</button>,
            });
            const [first] = screen.getAllByRole('option');
            fireEvent.keyDown(first, { key: 'Escape' });
            expect(trigger).toHaveFocus();
        });

        it('closes only the dropdown when it is in a modal', () => {
            const onModalClose = jest.fn();
            render(
                <Modal isOpen hideOnClickAway onHide={onModalClose}>
                    <Dropdown
                        {...defaultProps}
                        placeholder="Pick"
                        items={getDummyOptions(2)}
                    />
                </Modal>
            );
            fireEvent.click(screen.getByRole('button', { name: 'Pick' }));
            const [first] = screen.getAllByRole('option');
            fireEvent.keyDown(first, { key: 'Escape' });
            expect(screen.queryByRole('menu')).not.toBeInTheDocument();
            expect(onModalClose).not.toHaveBeenCalled();
            act(() => {
                fireEvent.keyDown(
                    screen.getByRole('button', { name: 'Pick' }),
                    { key: 'Escape' }
                );
            });
            expect(onModalClose).toHaveBeenCalledTimes(1);
        });
    });
});
