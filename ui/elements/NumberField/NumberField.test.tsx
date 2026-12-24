import '@testing-library/jest-dom';

import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import NumberField from '.';

const getInput = () => screen.getByRole<HTMLInputElement>('spinbutton');
const type = (value: string) =>
    fireEvent.change(getInput(), { target: { value } });
const press = (key: string) => fireEvent.keyDown(getInput(), { key });
const getButton = (name: string) => screen.getByRole('button', { name });
const props = { name: 'seats', label: 'Seats' };

describe('NumberField', () => {
    let consoleError: jest.SpyInstance;

    beforeEach(() => {
        consoleError = jest.spyOn(console, 'error');
    });

    afterEach(() => {
        expect(consoleError).not.toHaveBeenCalled();
        consoleError.mockRestore();
        jest.useRealTimers();
    });

    it('renders a named spin button with an empty value', () => {
        render(<NumberField {...props} min={1} max={10} />);
        expect(getInput()).toHaveAccessibleName('Seats');
        expect(getInput()).toHaveValue('');
        expect(getInput()).toHaveAttribute('aria-valuemin', '1');
        expect(getInput()).toHaveAttribute('aria-valuemax', '10');
        expect(getInput()).not.toHaveAttribute('aria-valuenow');
    });

    it.each([
        [{ min: 0 }, 'numeric'],
        [{ min: 0, step: 0.5 }, 'decimal'],
        [{}, 'text'],
        [{ min: -5 }, 'text'],
    ])('for %p uses the %s keyboard', (limits, inputMode) => {
        render(<NumberField {...props} {...limits} />);
        expect(getInput()).toHaveAttribute('inputmode', inputMode);
    });

    it('gives numbers and null', () => {
        const onChange = jest.fn();
        render(<NumberField {...props} onChange={onChange} />);
        type('4');
        type('42');
        type('');
        expect(onChange.mock.calls).toEqual([[4], [42], [null]]);
        expect(getInput()).toHaveValue('');
    });

    it('keeps an unfinished number and ignores other text', () => {
        const onChange = jest.fn();
        render(<NumberField {...props} onChange={onChange} />);
        type('-');
        expect(getInput()).toHaveValue('-');
        expect(onChange).not.toHaveBeenCalled();
        type('-1');
        type('-1.');
        expect(getInput()).toHaveValue('-1.');
        type('-1.5');
        type('-1.5a');
        type('--1');
        expect(getInput()).toHaveValue('-1.5');
        expect(onChange.mock.calls).toEqual([[-1], [-1.5]]);
    });

    it('goes back to the last value on blur after unfinished text', () => {
        const onChange = jest.fn();
        render(<NumberField {...props} defaultValue={7} onChange={onChange} />);
        type('-');
        fireEvent.blur(getInput());
        expect(getInput()).toHaveValue('7');
        expect(onChange).not.toHaveBeenCalled();
    });

    it('accepts pasted text with commas and spaces', () => {
        const onChange = jest.fn();
        render(<NumberField {...props} onChange={onChange} />);
        type(' 1,20,000 ');
        expect(onChange.mock.calls).toEqual([[120000]]);
        fireEvent.blur(getInput());
        expect(getInput()).toHaveValue('120000');
    });

    it.each([
        ['1,5', 1.5],
        [',5', 0.5],
        ['0,500', 0.5],
        ['-2,75', -2.75],
        ['1234,567', 1234.567],
        ['1.234,56', 1234.56],
        ['1.234.567,8', 1234567.8],
        ['1,500', 1500],
        ['1,234.5', 1234.5],
        ['1,234,567', 1234567],
        ['1,20,000', 120000],
        ['1 234,5', 1234.5],
        ['1.500', 1.5],
        ['1.5,', 1.5],
    ])('reads %p as %p', (text, expected) => {
        const onChange = jest.fn();
        render(<NumberField {...props} onChange={onChange} />);
        type(text);
        expect(onChange.mock.calls).toEqual([[expected]]);
        expect(getInput()).toHaveValue(text);
        fireEvent.blur(getInput());
        expect(getInput()).toHaveValue(String(expected));
    });

    it('sends a number to the form while the text has a comma', () => {
        const { container } = render(
            <form>
                <NumberField {...props} />
            </form>
        );
        const read = () =>
            new FormData(container.querySelector('form')).getAll('seats');
        type('1,5');
        expect(read()).toEqual(['1.5']);
        type('2');
        expect(read()).toEqual(['2']);
    });

    it('does not accept a minus sign when min is 0 or more', () => {
        const onChange = jest.fn();
        render(<NumberField {...props} min={0} onChange={onChange} />);
        type('-3');
        expect(getInput()).toHaveValue('');
        expect(onChange).not.toHaveBeenCalled();
    });

    it('clamps on blur, not during typing', () => {
        const onChange = jest.fn();
        const onBlur = jest.fn();
        render(
            <NumberField
                {...props}
                min={10}
                max={50}
                onChange={onChange}
                onBlur={onBlur}
            />
        );
        type('4');
        expect(getInput()).toHaveValue('4');
        fireEvent.blur(getInput());
        expect(getInput()).toHaveValue('10');
        type('99');
        fireEvent.blur(getInput());
        expect(getInput()).toHaveValue('50');
        expect(onChange.mock.calls).toEqual([[4], [10], [99], [50]]);
        expect(onBlur).toHaveBeenCalledTimes(2);
    });

    it('commits and limits the number on Enter', () => {
        const onChange = jest.fn();
        render(
            <NumberField {...props} max={10} value={50} onChange={onChange} />
        );
        type('500');
        press('Enter');
        expect(onChange.mock.calls).toEqual([[500], [10]]);
    });

    it('shows the limit after Enter before the form is sent', () => {
        const { container } = render(
            <form>
                <NumberField {...props} max={10} />
            </form>
        );
        type('50');
        expect(press('Enter')).toBe(true);
        expect(getInput()).toHaveValue('10');
        const data = new FormData(container.querySelector('form'));
        expect(data.getAll('seats')).toEqual(['10']);
    });

    it('sends the number and not its formatted text in a form', () => {
        const { container, rerender } = render(
            <form>
                <NumberField
                    {...props}
                    defaultValue={1000}
                    formatValue={(value) => `$${value.toLocaleString('en-US')}`}
                />
            </form>
        );
        const read = () =>
            new FormData(container.querySelector('form')).getAll('seats');
        expect(getInput()).toHaveValue('$1,000');
        expect(getInput()).toHaveAttribute('id', 'seats');
        expect(read()).toEqual(['1000']);
        rerender(
            <form>
                <NumberField
                    {...props}
                    formatValue={(value) => `$${value}`}
                    isDisabled
                />
            </form>
        );
        expect(read()).toEqual([]);
    });

    it('does not change the value on blur without typing', () => {
        const onChange = jest.fn();
        render(
            <NumberField {...props} value={99} max={50} onChange={onChange} />
        );
        fireEvent.blur(getInput());
        expect(onChange).not.toHaveBeenCalled();
    });

    it('steps with the arrow keys inside the limits', () => {
        const onChange = jest.fn();
        render(
            <NumberField
                {...props}
                defaultValue={8}
                min={0}
                max={10}
                step={5}
                onChange={onChange}
            />
        );
        expect(press('ArrowUp')).toBe(false);
        press('ArrowUp');
        press('ArrowDown');
        press('ArrowDown');
        press('ArrowDown');
        expect(onChange.mock.calls).toEqual([[10], [5], [0]]);
        expect(getInput()).toHaveAttribute('aria-valuenow', '0');
    });

    it('steps from an empty value', () => {
        render(<NumberField {...props} min={3} />);
        press('ArrowUp');
        expect(getInput()).toHaveValue('3');
    });

    it('has no floating point errors', () => {
        render(<NumberField {...props} defaultValue={0.1} step={0.2} />);
        press('ArrowUp');
        expect(getInput()).toHaveValue('0.3');
        press('ArrowDown');
        expect(getInput()).toHaveValue('0.1');
    });

    it('steps with the buttons and disables them at the limits', () => {
        const onChange = jest.fn();
        render(
            <NumberField
                {...props}
                defaultValue={1}
                min={1}
                max={2}
                onChange={onChange}
            />
        );
        expect(getButton('Decrease')).toBeDisabled();
        expect(getButton('Increase')).toHaveAttribute('tabindex', '-1');
        expect(fireEvent.mouseDown(getButton('Increase'))).toBe(false);
        fireEvent.click(getButton('Increase'));

        expect(onChange.mock.calls).toEqual([[2]]);
        expect(getButton('Increase')).toBeDisabled();
        fireEvent.click(getButton('Decrease'));
        expect(onChange).toHaveBeenLastCalledWith(1);
    });

    it('works controlled', () => {
        const onChange = jest.fn();
        const { rerender } = render(
            <NumberField {...props} value={5} onChange={onChange} />
        );
        type('6');
        expect(onChange).toHaveBeenCalledWith(6);
        expect(getInput()).toHaveValue('5');
        rerender(<NumberField {...props} value={6} onChange={onChange} />);
        expect(getInput()).toHaveValue('6');
        rerender(<NumberField {...props} value={null} onChange={onChange} />);
        expect(getInput()).toHaveValue('');
        rerender(<NumberField {...props} value={0} onChange={onChange} />);
        expect(getInput()).toHaveValue('0');
    });

    it('shows an outside change over the typed text', () => {
        const { rerender } = render(<NumberField {...props} value={5} />);
        type('5.');
        expect(getInput()).toHaveValue('5.');
        rerender(<NumberField {...props} value={null} />);
        expect(getInput()).toHaveValue('');
        fireEvent.blur(getInput());
        expect(getInput()).toHaveValue('');
    });

    it.each([{ isDisabled: true }, { isReadOnly: true }])(
        'does not step with %p',
        (state) => {
            const onChange = jest.fn();
            render(
                <NumberField
                    {...props}
                    {...state}
                    defaultValue={5}
                    onChange={onChange}
                />
            );
            press('ArrowUp');
            fireEvent.click(getButton('Increase'));
            fireEvent.click(getButton('Decrease'));
            expect(onChange).not.toHaveBeenCalled();
        }
    );

    it('lets onKeyDown block a step', () => {
        const onChange = jest.fn();
        render(
            <NumberField
                {...props}
                onChange={onChange}
                onKeyDown={(event) => event.preventDefault()}
            />
        );
        press('ArrowUp');
        expect(onChange).not.toHaveBeenCalled();
    });

    it('passes the ref and TextField props', () => {
        const ref = React.createRef<HTMLInputElement>();
        render(
            <NumberField
                {...props}
                ref={ref}
                errorMessage="Required"
                adornments={{ start: <span>₹</span> }}
            />
        );
        expect(ref.current).toBe(getInput());
        expect(getInput()).toHaveAccessibleDescription('Required');
        expect(screen.getByText('₹')).toBeInTheDocument();
    });
});

it('renders NumberField on the server', () => {
    const consoleError = jest.spyOn(console, 'error').mockImplementation();
    expect(
        renderToString(<NumberField {...props} defaultValue={3} />)
    ).toContain('value="3"');
    consoleError.mockRestore();
});
