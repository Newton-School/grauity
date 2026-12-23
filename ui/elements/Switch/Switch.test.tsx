import '@testing-library/jest-dom';

import { fireEvent, render, screen } from '@testing-library/react';
import React, { useState } from 'react';
import { renderToString } from 'react-dom/server';

import Switch from './Switch';

describe('Switch', () => {
    it('renders a switch that is off and named by its label', () => {
        render(<Switch label="Email alerts" />);
        const control = screen.getByRole('switch', { name: 'Email alerts' });

        expect(control).not.toBeChecked();
        expect(control).toBeEnabled();
        expect(control).not.toHaveAttribute('aria-busy');
        expect(control).not.toHaveAttribute('aria-describedby');
    });

    it('toggles by itself when it is uncontrolled', () => {
        const handleChange = jest.fn();
        render(<Switch label="Email alerts" onChange={handleChange} />);
        const control = screen.getByRole('switch');

        fireEvent.click(control);
        expect(control).toBeChecked();
        expect(handleChange).toHaveBeenCalledTimes(1);
        expect(handleChange).toHaveBeenLastCalledWith(true);

        fireEvent.click(control);
        expect(control).not.toBeChecked();
        expect(handleChange).toHaveBeenCalledTimes(2);
        expect(handleChange).toHaveBeenLastCalledWith(false);
    });

    it('starts on with defaultChecked', () => {
        render(<Switch label="Email alerts" defaultChecked />);
        expect(screen.getByRole('switch')).toBeChecked();
    });

    it('follows isChecked when it is controlled', () => {
        const handleChange = jest.fn();
        const { rerender } = render(
            <Switch
                label="Email alerts"
                isChecked={false}
                onChange={handleChange}
            />
        );
        const control = screen.getByRole('switch');

        fireEvent.click(control);
        expect(handleChange).toHaveBeenCalledTimes(1);
        expect(handleChange).toHaveBeenCalledWith(true);
        expect(control).not.toBeChecked();

        rerender(
            <Switch label="Email alerts" isChecked onChange={handleChange} />
        );
        expect(control).toBeChecked();
    });

    it('works with parent state', () => {
        const Example = () => {
            const [isOn, setIsOn] = useState(true);
            return (
                <Switch label="Alerts" isChecked={isOn} onChange={setIsOn} />
            );
        };
        render(<Example />);
        const control = screen.getByRole('switch');

        expect(control).toBeChecked();
        fireEvent.click(control);
        expect(control).not.toBeChecked();
    });

    it('toggles when the label is clicked', () => {
        const handleChange = jest.fn();
        render(<Switch label="Email alerts" onChange={handleChange} />);

        fireEvent.click(screen.getByText('Email alerts'));
        expect(screen.getByRole('switch')).toBeChecked();
        expect(handleChange).toHaveBeenCalledTimes(1);
    });

    it('uses a native control so that the Space key works', () => {
        render(<Switch label="Email alerts" />);
        const control = screen.getByRole('switch');

        expect(control.tagName).toBe('INPUT');
        expect(control).toHaveAttribute('type', 'checkbox');
        control.focus();
        expect(control).toHaveFocus();
    });

    it('does not toggle when it is disabled', () => {
        const handleChange = jest.fn();
        render(
            <Switch label="Email alerts" isDisabled onChange={handleChange} />
        );
        const control = screen.getByRole('switch');

        expect(control).toBeDisabled();
        control.click();
        screen.getByText('Email alerts').click();
        expect(control).not.toBeChecked();
        expect(handleChange).not.toHaveBeenCalled();
    });

    it('keeps its value and its focus while it loads', () => {
        const handleChange = jest.fn();
        const { rerender } = render(
            <Switch label="Email alerts" onChange={handleChange} />
        );
        const control = screen.getByRole('switch');
        control.focus();

        rerender(
            <Switch label="Email alerts" onChange={handleChange} isLoading />
        );
        expect(control).toHaveFocus();
        expect(control).toBeEnabled();
        expect(control).toHaveAttribute('aria-busy', 'true');
        expect(control).toHaveAttribute('aria-disabled', 'true');
        fireEvent.click(control);
        expect(control).not.toBeChecked();
        expect(handleChange).not.toHaveBeenCalled();

        rerender(<Switch label="Email alerts" onChange={handleChange} />);
        fireEvent.click(control);
        expect(control).toBeChecked();
        expect(handleChange).toHaveBeenCalledTimes(1);
    });

    it('describes the switch with the help message', () => {
        render(<Switch label="Email alerts" helpMessage="One mail per day" />);
        expect(screen.getByRole('switch')).toHaveAccessibleDescription(
            'One mail per day'
        );
    });

    it('uses ariaLabel without a visible label', () => {
        const { container } = render(<Switch ariaLabel="Dark mode" />);

        expect(
            screen.getByRole('switch', { name: 'Dark mode' })
        ).toBeInTheDocument();
        expect(container.querySelector('label')).not.toBeInTheDocument();
    });

    it('puts the label on the left', () => {
        const { rerender } = render(<Switch label="Email alerts" />);
        const row = screen.getByText('Email alerts').parentElement;

        expect(row).toHaveStyle('flex-direction: row');
        rerender(<Switch label="Email alerts" labelPosition="left" />);
        expect(row).toHaveStyle('flex-direction: row-reverse');
    });

    it.each([
        ['small', '22px', '12px'],
        ['medium', '28px', '16px'],
        ['large', '36px', '20px'],
    ] as const)('renders the %s size', (size, width, height) => {
        render(<Switch ariaLabel="Dark mode" size={size} />);
        const control = screen.getByRole('switch').parentElement;

        expect(control).toHaveStyle(`width: ${width}`);
        expect(control).toHaveStyle(`height: ${height}`);
    });

    it('sends its value with a form', () => {
        render(
            <form aria-label="Settings">
                <Switch name="email" label="Email" defaultChecked />
                <Switch name="plan" value="pro" label="Pro" defaultChecked />
                <Switch name="sms" label="SMS" />
                <Switch name="push" label="Push" defaultChecked isDisabled />
            </form>
        );
        const form = screen.getByRole<HTMLFormElement>('form');
        const read = () => Array.from(new FormData(form).entries());

        expect(read()).toEqual([
            ['email', 'on'],
            ['plan', 'pro'],
        ]);
        fireEvent.click(screen.getByRole('switch', { name: 'SMS' }));
        fireEvent.click(screen.getByRole('switch', { name: 'Email' }));
        expect(read()).toEqual([
            ['plan', 'pro'],
            ['sms', 'on'],
        ]);
    });

    it('gives the ref and the id to the input and DOM props to the root', () => {
        const ref = React.createRef<HTMLInputElement>();
        const handleBlur = jest.fn();
        render(
            <Switch
                ref={ref}
                id="alerts"
                label="Email alerts"
                data-testid="root"
                className="custom"
                style={{ margin: 4 }}
                onBlur={handleBlur}
            />
        );
        const control = screen.getByRole('switch');
        const root = screen.getByTestId('root');

        expect(ref.current).toBe(control);
        expect(control).toHaveAttribute('id', 'alerts');
        expect(root).toHaveClass('custom');
        expect(root).toHaveStyle('margin: 4px');
        fireEvent.blur(control);
        expect(handleBlur).toHaveBeenCalledTimes(1);
    });

    it('shows a ring for the keyboard only and no border for a state', () => {
        render(<Switch label="Email alerts" defaultChecked />);
        const css = Array.from(document.querySelectorAll('style'))
            .map((style) => style.textContent)
            .join('');

        expect(css).toMatch(
            /:focus-visible[^{]*\{outline:3px solid var\(--border-subtle-brand-default/
        );
        expect(css).not.toContain('outline-offset');
        expect(css).not.toMatch(/:focus(?!-visible)/);
        expect(css).not.toMatch(/:checked[^{]*\{[^}]*(border|outline)/);
        expect(css).not.toMatch(/:active[^{]*\{[^}]*(border|outline)/);
    });

    it('renders on the server', () => {
        const html = renderToString(
            <Switch label="Email alerts" defaultChecked />
        );
        expect(html).toContain('role="switch"');
        expect(html).toContain('checked=""');
    });
});
