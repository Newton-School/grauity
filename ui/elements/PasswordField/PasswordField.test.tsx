import '@testing-library/jest-dom';

import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import PasswordField from '.';

const getInput = () => screen.getByLabelText<HTMLInputElement>('Password');
const getToggle = () => screen.getByRole('button', { name: 'Show password' });

describe('PasswordField', () => {
    let consoleError: jest.SpyInstance;

    beforeEach(() => {
        consoleError = jest.spyOn(console, 'error');
    });

    afterEach(() => {
        expect(consoleError).not.toHaveBeenCalled();
        consoleError.mockRestore();
        jest.useRealTimers();
    });

    it('hides the password by default', () => {
        render(<PasswordField name="password" label="Password" />);
        expect(getInput()).toHaveAttribute('type', 'password');
        expect(getInput()).toHaveAttribute('autocomplete', 'current-password');
        expect(getInput()).toHaveAttribute('spellcheck', 'false');
        expect(getToggle()).toHaveAttribute('aria-pressed', 'false');
        expect(getToggle()).toHaveAttribute('type', 'button');
    });

    it('shows and hides the password', () => {
        render(
            <PasswordField
                name="password"
                label="Password"
                defaultValue="secret"
            />
        );
        fireEvent.click(getToggle());
        expect(getInput()).toHaveAttribute('type', 'text');
        expect(getInput()).toHaveValue('secret');
        expect(getToggle()).toHaveAttribute('aria-pressed', 'true');

        fireEvent.click(getToggle());
        expect(getInput()).toHaveAttribute('type', 'password');
        expect(getToggle()).toHaveAttribute('aria-pressed', 'false');
    });

    it('works uncontrolled and controlled', () => {
        const onChange = jest.fn();
        const props = { name: 'password', label: 'Password', onChange };
        const { rerender } = render(<PasswordField {...props} />);
        fireEvent.change(getInput(), { target: { value: 'abc' } });
        expect(getInput()).toHaveValue('abc');
        expect(onChange.mock.calls).toEqual([['abc']]);

        rerender(<PasswordField {...props} value="xyz" />);
        fireEvent.change(getInput(), { target: { value: 'xyz1' } });
        expect(onChange).toHaveBeenLastCalledWith('xyz1');
        expect(getInput()).toHaveValue('xyz');
    });

    it('does not submit the form with the toggle', () => {
        const onSubmit = jest.fn((event) => event.preventDefault());
        render(
            <form onSubmit={onSubmit}>
                <PasswordField name="password" label="Password" />
            </form>
        );
        fireEvent.click(getToggle());
        expect(onSubmit).not.toHaveBeenCalled();
    });

    it('disables the input and the toggle', () => {
        render(<PasswordField name="password" label="Password" isDisabled />);
        expect(getInput()).toBeDisabled();
        fireEvent.click(getToggle());
        expect(getInput()).toHaveAttribute('type', 'password');
    });

    it('keeps the input and the focus when the checks come and go', () => {
        const props = { name: 'password', label: 'Password' };
        const requirements = [{ label: 'One digit', test: () => false }];
        const { rerender } = render(<PasswordField {...props} />);
        const input = getInput();
        fireEvent.change(input, { target: { value: 'abc' } });
        input.focus();
        rerender(<PasswordField {...props} requirements={requirements} />);
        expect(getInput()).toBe(input);
        expect(input).toHaveFocus();
        expect(input).toHaveValue('abc');
        rerender(<PasswordField {...props} />);
        expect(getInput()).toBe(input);
        expect(input).toHaveFocus();
    });

    it('describes the input with the requirements and other texts', () => {
        const requirements = [
            {
                label: '8 characters',
                test: (value: string) => value.length > 7,
            },
        ];
        render(
            <>
                <p id="note">Never share it.</p>
                <PasswordField
                    name="password"
                    label="Password"
                    helpMessage="Pick a new one."
                    aria-describedby="note"
                    requirements={requirements}
                />
            </>
        );
        expect(getInput()).toHaveAccessibleDescription(
            /Never share it\..*Not met: ?8 characters/
        );
        expect(getInput()).toHaveAccessibleDescription(/Pick a new one\./);
        fireEvent.change(getInput(), { target: { value: 'long enough' } });
        expect(getInput()).toHaveAccessibleDescription(/ Met: ?8 characters/);
    });

    it('puts className and style on the root', () => {
        const { container } = render(
            <PasswordField
                name="password"
                label="Password"
                className="own"
                classNames={{ root: 'root' }}
                style={{ marginTop: 4 }}
            />
        );
        const root = container.firstElementChild;
        expect(root).toHaveAttribute('data-slot', 'password-field');
        expect(root).toHaveClass('own', 'root');
        expect(root).toHaveStyle({ marginTop: '4px' });
        expect(getInput()).not.toHaveAttribute('style');
    });

    it('passes the ref and TextField props', () => {
        const ref = React.createRef<HTMLInputElement>();
        render(
            <PasswordField
                ref={ref}
                name="password"
                label="Password"
                autoComplete="new-password"
                errorMessage="Too short"
                isRequired
            />
        );
        expect(ref.current).toBe(getInput());
        expect(ref.current).toHaveAttribute('autocomplete', 'new-password');
        expect(ref.current).toHaveAccessibleDescription('Too short');
        expect(ref.current).toHaveAttribute('aria-invalid', 'true');
    });
});

it('renders PasswordField on the server', () => {
    const consoleError = jest.spyOn(console, 'error').mockImplementation();
    expect(
        renderToString(<PasswordField name="password" label="Password" />)
    ).toContain('type="password"');
    consoleError.mockRestore();
});
