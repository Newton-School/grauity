import '@testing-library/jest-dom';

import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import { getCssValue, getLineStyles } from '../ChoiceCardGroup/testUtils';
import SegmentedControl from '.';

const options = [
    { value: 'day', label: 'Day' },
    { value: 'week', label: 'Week', icon: 'calender' as const },
    { value: 'month', label: 'Month' },
];
const getRadio = (name: string) => screen.getByRole('radio', { name });

describe('SegmentedControl', () => {
    let consoleError: jest.SpyInstance;

    beforeEach(() => {
        consoleError = jest.spyOn(console, 'error');
    });

    afterEach(() => {
        expect(consoleError).not.toHaveBeenCalled();
        consoleError.mockRestore();
    });

    it('renders a labelled radio group with one name', () => {
        const { container } = render(
            <SegmentedControl options={options} ariaLabel="View" />
        );
        expect(
            screen.getByRole('radiogroup', { name: 'View' })
        ).toBeInTheDocument();
        const names = screen
            .getAllByRole('radio')
            .map((radio) => radio.getAttribute('name'));
        expect(names).toHaveLength(3);
        expect(names.every((name) => name && name === names[0])).toBe(true);
        expect(
            container.querySelector('.grauity-icon-calender')
        ).toBeInTheDocument();
    });

    it('selects the first enabled option by default', () => {
        render(
            <SegmentedControl
                options={[{ ...options[0], isDisabled: true }, options[1]]}
            />
        );
        expect(getRadio('Week')).toBeChecked();
        expect(getRadio('Day')).toBeDisabled();
    });

    it('works uncontrolled', () => {
        const onChange = jest.fn();
        render(
            <SegmentedControl
                options={options}
                defaultValue="month"
                onChange={onChange}
            />
        );
        expect(getRadio('Month')).toBeChecked();
        fireEvent.click(getRadio('Day'));

        expect(getRadio('Day')).toBeChecked();
        expect(getRadio('Month')).not.toBeChecked();
        expect(onChange.mock.calls).toEqual([['day']]);

        fireEvent.click(getRadio('Day'));
        expect(onChange).toHaveBeenCalledTimes(1);
    });

    it('works controlled', () => {
        const onChange = jest.fn();
        const { rerender } = render(
            <SegmentedControl
                options={options}
                value="day"
                onChange={onChange}
            />
        );
        fireEvent.click(getRadio('Week'));
        expect(onChange).toHaveBeenCalledWith('week');
        expect(getRadio('Day')).toBeChecked();

        rerender(
            <SegmentedControl
                options={options}
                value="week"
                onChange={onChange}
            />
        );
        expect(getRadio('Week')).toBeChecked();
    });

    it('moves the indicator and shows none for an unknown value', () => {
        const { container, rerender } = render(
            <SegmentedControl options={options} value="month" />
        );
        const getIndicator = () =>
            container.querySelector<HTMLElement>('[aria-hidden="true"]:not(i)');
        expect(getIndicator()).toHaveStyle({ transform: 'translateX(200%)' });

        rerender(<SegmentedControl options={options} value="year" />);
        expect(getIndicator()).toBeNull();
        screen
            .getAllByRole('radio')
            .forEach((radio) => expect(radio).not.toBeChecked());
    });

    it('disables one option or all options', () => {
        const onChange = jest.fn();
        const { rerender } = render(
            <SegmentedControl
                options={[options[0], { ...options[1], isDisabled: true }]}
                onChange={onChange}
            />
        );
        expect(getRadio('Week')).toBeDisabled();
        expect(getRadio('Day')).toBeEnabled();
        getRadio('Week').click();

        rerender(
            <SegmentedControl
                options={options}
                isDisabled
                onChange={onChange}
            />
        );
        screen
            .getAllByRole('radio')
            .forEach((radio) => expect(radio).toBeDisabled());
        getRadio('Month').click();
        expect(onChange).not.toHaveBeenCalled();
    });

    it('names options that have only an icon', () => {
        render(
            <SegmentedControl
                options={[
                    { value: 'list', icon: 'list', ariaLabel: 'List view' },
                ]}
            />
        );
        expect(getRadio('List view')).toBeInTheDocument();
    });

    it.each([
        ['small', 'var(--spacing-32px, 32px)'],
        ['medium', 'var(--spacing-40px, 40px)'],
        ['large', 'var(--spacing-48px, 48px)'],
    ] as const)('has size %s', (size, height) => {
        render(<SegmentedControl options={options} size={size} />);
        expect(screen.getByRole('radiogroup')).toHaveStyle({ height });
    });

    it('sizes the columns equally and can fill the width', () => {
        const { rerender } = render(<SegmentedControl options={options} />);
        expect(screen.getByRole('radiogroup')).toHaveStyle({
            display: 'inline-grid',
        });
        rerender(<SegmentedControl options={options} fullWidth />);
        expect(screen.getByRole('radiogroup')).toHaveStyle({ display: 'grid' });
    });

    it('does not change a border, outline or shadow on selection', () => {
        render(<SegmentedControl options={options} defaultValue="day" />);
        const label = getRadio('Week').closest('label');
        const before = getLineStyles(label);
        expect(getCssValue(label, 'color')).toContain('secondary');

        fireEvent.click(getRadio('Week'));
        expect(getLineStyles(label)).toEqual(before);
        expect(getCssValue(label, 'color')).toContain(
            '--text-emphasis-brand-default'
        );
    });

    it('sends its value in a form with name', () => {
        const { container } = render(
            <form>
                <SegmentedControl
                    options={options}
                    name="view"
                    defaultValue="week"
                />
            </form>
        );
        expect(new FormData(container.querySelector('form')).get('view')).toBe(
            'week'
        );
    });

    it('forwards the ref and DOM props', () => {
        const ref = React.createRef<HTMLDivElement>();
        render(
            <SegmentedControl
                ref={ref}
                options={options}
                className="custom"
                style={{ marginTop: 4 }}
                data-testid="control"
                aria-labelledby="title"
            />
        );
        const root = screen.getByTestId('control');
        expect(ref.current).toBe(root);
        expect(root).toHaveClass('custom');
        expect(root).toHaveStyle({ marginTop: '4px' });
        expect(root).toHaveAttribute('aria-labelledby', 'title');
    });

    it.each([[[]], [undefined]])('renders with options %p', (empty) => {
        render(<SegmentedControl options={empty} />);
        expect(screen.getByRole('radiogroup')).toBeInTheDocument();
        expect(screen.queryByRole('radio')).toBeNull();
    });

    it('renders on the server', () => {
        const html = renderToString(<SegmentedControl options={options} />);
        expect(html).toContain('Month');
        expect(html).toContain('checked=""');
    });
});
