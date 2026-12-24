import '@testing-library/jest-dom';

import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';

import OtpInputField from './OtpInputField';

describe('OtpInputField', () => {
    const defaultProps = {
        length: 4,
        onChange: jest.fn(),
        name: 'otp',
    };

    it('renders with default props', () => {
        render(
            <OtpInputField
                label="Enter OTP"
                style={undefined}
                isOtpCorrect={false}
                isOtpWrong={false}
                isDisabled={false}
                errorMessage=""
                successMessage=""
                {...defaultProps}
            />
        );
        const inputs = screen.getAllByRole('textbox');
        const label = screen.getByText('Enter OTP');

        expect(inputs).toHaveLength(4);
        expect(label).toBeInTheDocument();
    });

    it('handles input changes correctly', () => {
        render(
            <OtpInputField
                label=""
                style={undefined}
                isOtpCorrect={false}
                isOtpWrong={false}
                isDisabled={false}
                errorMessage=""
                successMessage=""
                {...defaultProps}
            />
        );
        const inputs = screen.getAllByRole('textbox');

        fireEvent.input(inputs[0], { target: { value: '1' } });
        expect(inputs[0]).toHaveValue('1');
        expect(defaultProps.onChange).toHaveBeenCalledWith({
            target: {
                name: 'otp',
                value: '1',
            },
        });
    });

    it('moves focus to next input after entering a digit', () => {
        render(
            <OtpInputField
                label=""
                style={undefined}
                isOtpCorrect={false}
                isOtpWrong={false}
                isDisabled={false}
                errorMessage=""
                successMessage=""
                {...defaultProps}
            />
        );
        const inputs = screen.getAllByRole('textbox');

        fireEvent.input(inputs[0], { target: { value: '1' } });

        expect(document.activeElement).toBe(inputs[1]);
    });

    it('handles arrow key navigation', () => {
        render(
            <OtpInputField
                label=""
                style={undefined}
                isOtpCorrect={false}
                isOtpWrong={false}
                isDisabled={false}
                errorMessage=""
                successMessage=""
                {...defaultProps}
            />
        );
        const inputs = screen.getAllByRole('textbox');

        // Focus first input
        fireEvent.focus(inputs[0]);

        // Test right arrow
        fireEvent.keyDown(inputs[0], { key: 'ArrowRight' });
        expect(document.activeElement).toBe(inputs[1]);

        // Test left arrow
        fireEvent.keyDown(inputs[1], { key: 'ArrowLeft' });
        expect(document.activeElement).toBe(inputs[0]);
    });

    it('shows error message when OTP is wrong', () => {
        render(
            <OtpInputField
                label=""
                style={undefined}
                isOtpCorrect={false}
                isDisabled={false}
                successMessage=""
                {...defaultProps}
                isOtpWrong
                errorMessage="Custom error message"
            />
        );

        expect(screen.getByText('Custom error message')).toBeInTheDocument();
    });

    it('shows success message when OTP is correct', () => {
        render(
            <OtpInputField
                label=""
                style={undefined}
                isOtpWrong={false}
                isDisabled={false}
                errorMessage=""
                {...defaultProps}
                isOtpCorrect
                successMessage="Custom success message"
            />
        );

        expect(screen.getByText('Custom success message')).toBeInTheDocument();
    });

    it('prevents non-numeric input', () => {
        render(
            <OtpInputField
                label=""
                style={undefined}
                isOtpCorrect={false}
                isOtpWrong={false}
                isDisabled={false}
                errorMessage=""
                successMessage=""
                {...defaultProps}
            />
        );

        const inputs = screen.getAllByRole('textbox');
        fireEvent.input(inputs[0], { target: { value: 'a' } });

        expect(inputs[0]).toHaveValue('');
    });

    it('disables all inputs when isDisabled is true', () => {
        render(
            <OtpInputField
                label=""
                style={undefined}
                isOtpCorrect={false}
                isOtpWrong={false}
                errorMessage=""
                successMessage=""
                {...defaultProps}
                isDisabled
            />
        );
        const inputs = screen.getAllByRole('textbox');

        inputs.forEach((input) => {
            expect(input).toBeDisabled();
        });
    });

    it('calls onChange correctly', () => {
        const onChange = jest.fn();
        render(
            <OtpInputField
                label=""
                style={undefined}
                isOtpCorrect={false}
                isOtpWrong={false}
                isDisabled={false}
                errorMessage=""
                successMessage=""
                {...defaultProps}
                onChange={onChange}
            />
        );
        const inputs = screen.getAllByRole('textbox');

        expect(onChange).toHaveBeenCalledTimes(0);

        fireEvent.input(inputs[0], { target: { value: '1' } });
        expect(onChange).toHaveBeenCalledWith({
            target: {
                name: 'otp',
                value: '1',
            },
        });
        fireEvent.input(document.activeElement, { target: { value: '2' } });
        expect(onChange).toHaveBeenCalledWith({
            target: {
                name: 'otp',
                value: '12',
            },
        });
        fireEvent.input(document.activeElement, { target: { value: '3' } });
        expect(onChange).toHaveBeenCalledWith({
            target: {
                name: 'otp',
                value: '123',
            },
        });
        fireEvent.input(document.activeElement, { target: { value: '4' } });
        expect(onChange).toHaveBeenCalledWith({
            target: {
                name: 'otp',
                value: '1234',
            },
        });

        expect(onChange).toHaveBeenCalledTimes(4);
    });

    it('handles blur event correctly', () => {
        const onBlur = jest.fn();
        render(
            <OtpInputField
                label=""
                style={undefined}
                isOtpCorrect={false}
                isOtpWrong={false}
                isDisabled={false}
                errorMessage=""
                successMessage=""
                {...defaultProps}
                onBlur={onBlur}
            />
        );
        const inputs = screen.getAllByRole('textbox');

        fireEvent.input(inputs[0], { target: { value: '1' } });
        fireEvent.input(document.activeElement, { target: { value: '2' } });
        fireEvent.input(document.activeElement, { target: { value: '3' } });

        fireEvent.blur(document.activeElement);

        expect(onBlur).toHaveBeenCalledTimes(1);

        expect(onBlur).toHaveBeenCalledWith({
            target: {
                name: 'otp',
                value: '123',
            },
        });
    });

    it('handles controlled value (value prop) correctly', () => {
        const onChange = jest.fn();

        const { rerender } = render(
            <OtpInputField {...defaultProps} value="" onChange={onChange} />
        );

        const inputs = screen.getAllByRole('textbox');

        expect(onChange).toHaveBeenCalledTimes(0);

        expect(inputs[0]).toHaveValue('');
        expect(inputs[1]).toHaveValue('');
        expect(inputs[2]).toHaveValue('');
        expect(inputs[3]).toHaveValue('');

        // Update value prop to "1234"
        rerender(
            <OtpInputField {...defaultProps} value="1234" onChange={onChange} />
        );

        expect(inputs[0]).toHaveValue('1');
        expect(inputs[1]).toHaveValue('2');
        expect(inputs[2]).toHaveValue('3');
        expect(inputs[3]).toHaveValue('4');

        // No onChange should be called as user didn't type anything
        expect(onChange).toHaveBeenCalledTimes(0);

        // Change first input to '0'
        fireEvent.input(inputs[0], { target: { value: '0' } });
        expect(onChange).toHaveBeenCalledWith({
            target: {
                name: 'otp',
                value: '0234',
            },
        });
        expect(onChange).toHaveBeenCalledTimes(1);

        expect(inputs[0]).toHaveValue('0');
        expect(inputs[1]).toHaveValue('2');
        expect(inputs[2]).toHaveValue('3');
        expect(inputs[3]).toHaveValue('4');
    });

    const getValues = () =>
        screen
            .getAllByRole<HTMLInputElement>('textbox')
            .map((input) => input.value);

    const paste = (element: Element, text: string) =>
        fireEvent.paste(element, { clipboardData: { getData: () => text } });

    describe('Paste', () => {
        it('fills every box when a full code is pasted in any box', () => {
            const onChange = jest.fn();
            render(<OtpInputField {...defaultProps} onChange={onChange} />);
            const inputs = screen.getAllByRole('textbox');
            inputs[2].focus();
            paste(inputs[2], '12-34');
            expect(getValues()).toEqual(['1', '2', '3', '4']);
            expect(inputs[3]).toHaveFocus();
            expect(onChange).toHaveBeenCalledTimes(1);
            expect(onChange).toHaveBeenCalledWith({
                target: { name: 'otp', value: '1234' },
            });
        });

        it('fills from the current box when a part of the code is pasted', () => {
            render(<OtpInputField {...defaultProps} value="9" />);
            const inputs = screen.getAllByRole('textbox');
            inputs[1].focus();
            paste(inputs[1], '12');
            expect(getValues()).toEqual(['9', '1', '2', '']);
            expect(inputs[3]).toHaveFocus();
        });

        it('ignores the characters after the last box', () => {
            render(<OtpInputField {...defaultProps} />);
            const [first] = screen.getAllByRole('textbox');
            paste(first, '123456');
            expect(getValues()).toEqual(['1', '2', '3', '4']);
        });

        it('does not call onChange when nothing valid is pasted', () => {
            const onChange = jest.fn();
            render(<OtpInputField {...defaultProps} onChange={onChange} />);
            const [first] = screen.getAllByRole('textbox');
            paste(first, 'code');
            paste(first, '');
            expect(onChange).not.toHaveBeenCalled();
        });
    });

    describe('Autofill', () => {
        it('marks only the first box as a one-time code', () => {
            render(<OtpInputField {...defaultProps} />);
            const inputs = screen.getAllByRole('textbox');
            expect(inputs[0]).toHaveAttribute('autocomplete', 'one-time-code');
            expect(inputs[1]).toHaveAttribute('autocomplete', 'off');
            expect(inputs[1]).toHaveAttribute('maxlength', '1');
        });

        it('spreads a full code that the browser puts in the first box', () => {
            const onChange = jest.fn();
            render(<OtpInputField {...defaultProps} onChange={onChange} />);
            const inputs = screen.getAllByRole('textbox');
            fireEvent.input(inputs[0], { target: { value: '5678' } });
            expect(getValues()).toEqual(['5', '6', '7', '8']);
            expect(onChange).toHaveBeenCalledTimes(1);
        });

        it('ignores a second character in a filled box', () => {
            const onChange = jest.fn();
            render(
                <OtpInputField
                    {...defaultProps}
                    value="1"
                    onChange={onChange}
                />
            );
            const inputs = screen.getAllByRole('textbox');
            fireEvent.input(inputs[0], { target: { value: '12' } });
            expect(getValues()).toEqual(['1', '', '', '']);
            expect(onChange).not.toHaveBeenCalled();
        });
    });

    describe('Type', () => {
        it('accepts letters and digits when the type is alphanumeric', () => {
            const onChange = jest.fn();
            render(
                <OtpInputField
                    {...defaultProps}
                    type="alphanumeric"
                    onChange={onChange}
                />
            );
            const inputs = screen.getAllByRole('textbox');
            expect(inputs[0]).toHaveAttribute('inputmode', 'text');
            fireEvent.input(inputs[0], { target: { value: 'a' } });
            fireEvent.input(inputs[1], { target: { value: '-' } });
            expect(getValues()).toEqual(['a', '', '', '']);
            paste(inputs[1], 'aB 3-d');
            expect(getValues()).toEqual(['a', 'B', '3', 'd']);
            expect(onChange).toHaveBeenLastCalledWith({
                target: { name: 'otp', value: 'aB3d' },
            });
        });

        it('is numeric by default', () => {
            render(<OtpInputField {...defaultProps} />);
            expect(screen.getAllByRole('textbox')[0]).toHaveAttribute(
                'inputmode',
                'numeric'
            );
        });
    });

    describe('Keyboard', () => {
        it('goes to the previous box on Backspace in an empty box', () => {
            render(<OtpInputField {...defaultProps} value="1" />);
            const inputs = screen.getAllByRole('textbox');
            inputs[1].focus();
            fireEvent.keyDown(inputs[1], { key: 'Backspace' });
            expect(inputs[0]).toHaveFocus();
            fireEvent.keyDown(inputs[0], { key: 'Backspace' });
            expect(inputs[0]).toHaveFocus();
        });
    });

    describe('Accessibility', () => {
        it('names the group and each box', () => {
            render(<OtpInputField {...defaultProps} label="Enter OTP" />);
            expect(
                screen.getByRole('group', { name: 'Enter OTP' })
            ).toBeInTheDocument();
            const inputs = screen.getAllByRole('textbox');
            inputs.forEach((input, index) => {
                expect(input).toHaveAccessibleName(`Digit ${index + 1} of 4`);
                expect(input).toHaveAttribute('aria-required', 'true');
            });
            expect(inputs[0]).toHaveAttribute('id', 'otp');
        });

        it('links the error message to each box', () => {
            render(
                <OtpInputField
                    {...defaultProps}
                    isOtpWrong
                    errorMessage="Wrong code"
                />
            );
            screen.getAllByRole('textbox').forEach((input) => {
                expect(input).toHaveAttribute('aria-invalid', 'true');
                expect(input).toHaveAccessibleDescription('Wrong code');
            });
        });

        it('links the success message to each box', () => {
            render(
                <OtpInputField
                    {...defaultProps}
                    isOtpCorrect
                    successMessage="Verified"
                />
            );
            const [first] = screen.getAllByRole('textbox');
            expect(first).not.toHaveAttribute('aria-invalid');
            expect(first).toHaveAccessibleDescription('Verified');
        });

        it('has no description when the error message is empty', () => {
            render(
                <OtpInputField {...defaultProps} isOtpWrong errorMessage="" />
            );
            const [first] = screen.getAllByRole('textbox');
            expect(first).toHaveAttribute('aria-invalid', 'true');
            expect(first).not.toHaveAttribute('aria-describedby');
        });
    });

    it('lets the boxes shrink only when fullWidth is set', () => {
        const { rerender } = render(<OtpInputField {...defaultProps} />);
        const [first] = screen.getAllByRole('textbox');
        expect(first).not.toHaveStyle({ minWidth: '0' });
        rerender(<OtpInputField {...defaultProps} fullWidth />);
        expect(first).toHaveStyle({ minWidth: '0' });
        expect(first).toHaveStyle({ width: '100px' });
    });
});
