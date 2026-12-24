import '@testing-library/jest-dom';

import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';

import TextArea from './TextArea';

describe('TextArea Component', () => {
    const defaultProps = {
        name: 'test-textarea',
        label: 'Test Label',
        value: '',
        placeholder: 'Enter text here...',
        onChange: jest.fn(),
        onClick: jest.fn(),
        onBlur: jest.fn(),
    };

    test('renders the TextArea component with label and placeholder', () => {
        render(<TextArea {...defaultProps} />);
        expect(screen.getByLabelText('Test Label')).toBeInTheDocument();
        expect(
            screen.getByPlaceholderText('Enter text here...')
        ).toBeInTheDocument();
    });

    test('calls onChange when text is entered', () => {
        render(<TextArea {...defaultProps} />);
        const textarea = screen.getByRole('textbox');
        fireEvent.change(textarea, { target: { value: 'Hello' } });

        expect(defaultProps.onChange).toHaveBeenCalledTimes(1);
        expect(defaultProps.onChange).toHaveBeenCalledWith(expect.any(Object));
    });

    test('disables the TextArea when isDisabled is true', () => {
        render(<TextArea {...defaultProps} isDisabled />);
        const textarea = screen.getByRole('textbox');

        expect(textarea).toBeDisabled();
    });

    test('renders HelpMessage with current length and max length', () => {
        const propsWithMaxLength = {
            ...defaultProps,
            value: 'Hello',
            maxLength: 10,
            helpMessage: 'Max length 10 characters.',
        };

        render(<TextArea {...propsWithMaxLength} />);
        expect(
            screen.getByText('Max length 10 characters.')
        ).toBeInTheDocument();
        expect(screen.getByText(/5\/10/)).toBeInTheDocument();
    });

    test('renders error message when provided', () => {
        const propsWithValidation = {
            ...defaultProps,
            errorMessage: 'Too many characters!',
        };

        render(<TextArea {...propsWithValidation} />);

        expect(screen.getByText('Too many characters!')).toBeInTheDocument();
    });

    test('triggers onClick when the TextArea is clicked', () => {
        render(<TextArea {...defaultProps} />);
        const textarea = screen.getByRole('textbox');

        fireEvent.click(textarea);

        expect(defaultProps.onClick).toHaveBeenCalledTimes(1);
    });

    test('applies readOnly when readOnly prop is true', () => {
        render(<TextArea {...defaultProps} isReadOnly />);
        const textarea = screen.getByRole('textbox');

        expect(textarea).toHaveAttribute('readonly');
    });

    test('sets autoFocus on the TextArea', () => {
        render(<TextArea {...defaultProps} autoFocus />);
        const textarea = screen.getByRole('textbox');

        expect(document.activeElement).toBe(textarea);
    });

    describe('Messages', () => {
        test('links the help message and the error message', () => {
            render(
                <TextArea
                    {...defaultProps}
                    isRequired
                    helpMessage="Tell us more"
                    errorMessage="Too short"
                />
            );
            const textarea = screen.getByRole('textbox');
            expect(textarea).toHaveAccessibleDescription(
                'Tell us more Too short'
            );
            expect(textarea).toHaveAttribute('aria-invalid', 'true');
            expect(textarea).toHaveAttribute('aria-required', 'true');
        });

        test('has no dangling description when only maxLength is set', () => {
            render(<TextArea {...defaultProps} maxLength={5} />);
            const textarea = screen.getByRole('textbox');
            expect(textarea).not.toHaveAttribute('aria-describedby');
            expect(textarea).not.toHaveAttribute('aria-invalid');
            expect(textarea).not.toHaveAttribute('maxlength');
        });
    });

    describe('New props', () => {
        test('forwards object and function refs', () => {
            const ref = React.createRef<HTMLTextAreaElement>();
            const callbackRef = jest.fn();
            const { rerender } = render(
                <TextArea {...defaultProps} ref={ref} />
            );
            const textarea = screen.getByRole('textbox');
            expect(ref.current).toBe(textarea);
            rerender(<TextArea {...defaultProps} ref={callbackRef} />);
            expect(callbackRef).toHaveBeenCalledWith(textarea);
        });

        test('calls onKeyDown and onFocus once', () => {
            const onKeyDown = jest.fn();
            const onFocus = jest.fn();
            render(
                <TextArea
                    {...defaultProps}
                    onKeyDown={onKeyDown}
                    onFocus={onFocus}
                />
            );
            const textarea = screen.getByRole('textbox');
            fireEvent.focus(textarea);
            fireEvent.keyDown(textarea, { key: 'Enter' });
            expect(onFocus).toHaveBeenCalledTimes(1);
            expect(onKeyDown).toHaveBeenCalledTimes(1);
            expect(onKeyDown.mock.calls[0][0].key).toBe('Enter');
        });

        test('sets the native limit with shouldEnforceMaxLength', () => {
            render(
                <TextArea
                    {...defaultProps}
                    maxLength={5}
                    shouldEnforceMaxLength
                />
            );
            expect(screen.getByRole('textbox')).toHaveAttribute(
                'maxlength',
                '5'
            );
        });

        test('uses the id and passes the remaining DOM props', () => {
            const unknownProps = { fullWidth: true, row: 4, disabled: true };
            const consoleError = jest.spyOn(console, 'error');
            render(
                <TextArea
                    {...defaultProps}
                    {...unknownProps}
                    id="feedback"
                    aria-busy
                    data-testid="feedback-input"
                />
            );
            const textarea = screen.getByLabelText('Test Label');
            expect(textarea).toHaveAttribute('id', 'feedback');
            expect(textarea).toHaveAttribute('aria-busy', 'true');
            expect(screen.getByTestId('feedback-input')).toBe(textarea);
            expect(textarea).toBeEnabled();
            expect(consoleError).not.toHaveBeenCalled();
            consoleError.mockRestore();
        });
    });

    describe('Auto resize', () => {
        const mockHeights = (scrollHeight: number) => {
            jest.spyOn(
                HTMLElement.prototype,
                'offsetHeight',
                'get'
            ).mockReturnValue(42);
            jest.spyOn(
                Element.prototype,
                'clientHeight',
                'get'
            ).mockReturnValue(40);
            return jest
                .spyOn(Element.prototype, 'scrollHeight', 'get')
                .mockReturnValue(scrollHeight);
        };

        afterEach(() => {
            jest.restoreAllMocks();
        });

        test('does not set a height by default', () => {
            mockHeights(300);
            render(<TextArea {...defaultProps} value="long" />);
            expect(screen.getByRole('textbox').style.height).toBe('');
        });

        test('grows and shrinks with the value', () => {
            const scrollHeight = mockHeights(100);
            const { rerender } = render(
                <TextArea {...defaultProps} shouldAutoResize value="one" />
            );
            const textarea = screen.getByRole('textbox');
            expect(textarea.style.height).toBe('102px');
            scrollHeight.mockReturnValue(180);
            rerender(
                <TextArea {...defaultProps} shouldAutoResize value="one two" />
            );
            expect(textarea.style.height).toBe('182px');
            scrollHeight.mockReturnValue(60);
            rerender(<TextArea {...defaultProps} shouldAutoResize value="" />);
            expect(textarea.style.height).toBe('62px');
        });

        test('stops at maxRows', () => {
            mockHeights(1000);
            jest.spyOn(window, 'getComputedStyle').mockReturnValue({
                lineHeight: '20px',
                paddingTop: '8px',
                paddingBottom: '8px',
            } as CSSStyleDeclaration);
            render(
                <TextArea
                    {...defaultProps}
                    shouldAutoResize
                    maxRows={4}
                    value="long"
                />
            );
            expect(
                document.querySelector<HTMLTextAreaElement>('textarea').style
                    .height
            ).toBe('98px');
        });
    });
});
