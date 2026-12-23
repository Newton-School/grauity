import '@testing-library/jest-dom';

import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';

import TextField from './TextField';
import { TextFieldProps } from './types';

const defaultProps: TextFieldProps = {
    name: 'email',
    label: 'Email address',
    placeholder: 'you@example.com',
};

const renderField = (props: Partial<TextFieldProps> = {}) => {
    const view = render(<TextField {...defaultProps} {...props} />);
    return { ...view, input: screen.getByRole('textbox') };
};

describe('TextField', () => {
    describe('Rendering', () => {
        it('links the label to the input through the name', () => {
            const { input } = renderField({ value: 'a@b.com' });
            expect(screen.getByLabelText('Email address')).toBe(input);
            expect(input).toHaveAttribute('id', 'email');
            expect(input).toHaveAttribute('name', 'email');
            expect(input).toHaveValue('a@b.com');
            expect(input).toHaveAttribute('placeholder', 'you@example.com');
        });

        it('uses the id for the input and the label when it is given', () => {
            const { input } = renderField({ id: 'signup-email' });
            expect(screen.getByLabelText('Email address')).toBe(input);
            expect(input).toHaveAttribute('id', 'signup-email');
            expect(input).toHaveAttribute('name', 'email');
        });

        it('forwards the ref to the input', () => {
            const ref = React.createRef<HTMLInputElement>();
            render(<TextField {...defaultProps} ref={ref} />);
            expect(ref.current).toBe(screen.getByRole('textbox'));
        });

        it('renders the adornments and puts className on the container', () => {
            const { container } = renderField({
                className: 'custom',
                adornments: { start: <span>+91</span>, end: <span>kg</span> },
            });
            expect(screen.getByText('+91')).toBeInTheDocument();
            expect(screen.getByText('kg')).toBeInTheDocument();
            expect(container.firstChild).toHaveClass('custom');
        });

        it('shows an empty value when the value is missing', () => {
            const { input } = renderField({ value: undefined });
            expect(input).toHaveValue('');
        });
    });

    describe('Messages', () => {
        it('has no message attributes by default', () => {
            const { input } = renderField();
            expect(input).not.toHaveAttribute('aria-invalid');
            expect(input).not.toHaveAttribute('aria-describedby');
            expect(input).not.toHaveAttribute('aria-required');
        });

        it('links the help message and the error message to the input', () => {
            const { input } = renderField({
                helpMessage: 'We never share it',
                errorMessage: 'Enter a valid email',
            });
            expect(input).toHaveAccessibleDescription(
                'We never share it Enter a valid email'
            );
            expect(input).toHaveAttribute('aria-invalid', 'true');
        });

        it('links the character counter without a help message', () => {
            const { input } = renderField({ value: 'abc', maxLength: 10 });
            expect(input).toHaveAccessibleDescription('3/10');
        });

        it('announces the error in a live region', () => {
            renderField({ errorMessage: 'Enter a valid email' });
            expect(
                screen.getByText('Enter a valid email').parentElement
            ).toHaveAttribute('aria-live', 'polite');
        });

        it('removes the error attributes when the error goes away', () => {
            const { input, rerender } = renderField({ errorMessage: 'Wrong' });
            rerender(<TextField {...defaultProps} errorMessage="" />);
            expect(input).not.toHaveAttribute('aria-invalid');
            expect(input).not.toHaveAttribute('aria-describedby');
        });

        it('gives two fields with the same name different message ids', () => {
            render(
                <>
                    <TextField {...defaultProps} errorMessage="First" />
                    <TextField {...defaultProps} errorMessage="Second" />
                </>
            );
            const [first, second] = screen.getAllByRole('textbox');
            expect(first).toHaveAccessibleDescription('First');
            expect(second).toHaveAccessibleDescription('Second');
        });

        it('sets aria-required for a required field', () => {
            const { input } = renderField({ isRequired: true });
            expect(input).toHaveAttribute('aria-required', 'true');
            expect(input).not.toHaveAttribute('required');
        });
    });

    describe('Maximum length', () => {
        it('only shows the counter by default', () => {
            const { input } = renderField({ value: 'abcdef', maxLength: 3 });
            expect(input).not.toHaveAttribute('maxlength');
            expect(screen.getByText('6/3')).toBeInTheDocument();
        });

        it('sets the native limit with shouldEnforceMaxLength', () => {
            const { input } = renderField({
                maxLength: 3,
                shouldEnforceMaxLength: true,
            });
            expect(input).toHaveAttribute('maxlength', '3');
        });

        it('sets no native limit when there is no maxLength', () => {
            const { input } = renderField({ shouldEnforceMaxLength: true });
            expect(input).not.toHaveAttribute('maxlength');
        });
    });

    describe('Other props', () => {
        it('passes DOM, data and aria props to the input', () => {
            const onPaste = jest.fn();
            const { input } = renderField({
                title: 'Work email',
                tabIndex: -1,
                'aria-label': 'Work email address',
                'aria-describedby': 'hint',
                helpMessage: 'Help',
                onPaste,
                ...{ 'data-testid': 'email-input' },
            });
            expect(screen.getByTestId('email-input')).toBe(input);
            expect(input).toHaveAttribute('title', 'Work email');
            expect(input).toHaveAttribute('tabindex', '-1');
            expect(input).toHaveAttribute('aria-label', 'Work email address');
            expect(input.getAttribute('aria-describedby')).toMatch(
                /^hint help-message-/
            );
            fireEvent.paste(input);
            expect(onPaste).toHaveBeenCalledTimes(1);
        });

        it('lets the consumer set aria-invalid without a message', () => {
            const { input } = renderField({ 'aria-invalid': true });
            expect(input).toHaveAttribute('aria-invalid', 'true');
        });

        it('ignores unknown props and props that have a grauity name', () => {
            const consoleError = jest.spyOn(console, 'error');
            const legacyProps = {
                fullWidth: true,
                isInvalid: true,
                icon: 'search',
                disabled: true,
                required: true,
                readOnly: true,
                defaultValue: 'x',
            };
            const { input } = renderField(legacyProps as any);
            expect(input).toBeEnabled();
            expect(input).not.toHaveAttribute('required');
            expect(input).not.toHaveAttribute('readonly');
            expect(input).not.toHaveAttribute('icon');
            expect(consoleError).not.toHaveBeenCalled();
            consoleError.mockRestore();
        });

        it('calls each handler once', () => {
            const handlers = {
                onChange: jest.fn(),
                onClick: jest.fn(),
                onBlur: jest.fn(),
                onFocus: jest.fn(),
                onKeyDown: jest.fn(),
            };
            const { input } = renderField(handlers);
            fireEvent.change(input, { target: { value: 'a' } });
            fireEvent.click(input);
            fireEvent.focus(input);
            fireEvent.keyDown(input, { key: 'a' });
            fireEvent.blur(input);
            Object.values(handlers).forEach((handler) =>
                expect(handler).toHaveBeenCalledTimes(1)
            );
        });

        it('disables the input and makes it read-only', () => {
            const { input, rerender } = renderField({ isDisabled: true });
            expect(input).toBeDisabled();
            rerender(<TextField {...defaultProps} isReadOnly />);
            expect(input).toHaveAttribute('readonly');
        });
    });
});
