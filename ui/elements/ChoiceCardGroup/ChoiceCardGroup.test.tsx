import '@testing-library/jest-dom';

import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import ChoiceCardGroup from '.';
import { getCssValue, getLineStyles } from './testUtils';
import { ChoiceCardOption } from './types';

const options: ChoiceCardOption[] = [
    {
        value: 'full',
        title: 'Pay in full',
        description: 'Save ₹5,000',
        icon: 'currency-rupee-filled',
    },
    { value: 'monthly', title: 'Monthly plan', badge: 'Popular' },
    { value: 'later', title: 'Pay later', isDisabled: true },
];
const getRadio = (name: string) => screen.getByRole('radio', { name });
const getCheckbox = (name: string) => screen.getByRole('checkbox', { name });

describe('ChoiceCardGroup', () => {
    let consoleError: jest.SpyInstance;

    beforeEach(() => {
        consoleError = jest.spyOn(console, 'error');
    });

    afterEach(() => {
        expect(consoleError).not.toHaveBeenCalled();
        consoleError.mockRestore();
    });

    it('renders a labelled radio group with nothing selected', () => {
        const { container } = render(
            <ChoiceCardGroup label="Plan" options={options} isRequired />
        );
        const group = screen.getByRole('radiogroup', { name: 'Plan' });
        expect(group).toHaveAttribute('aria-required', 'true');
        expect(screen.getAllByRole('radio')).toHaveLength(3);
        screen
            .getAllByRole('radio')
            .forEach((radio) => expect(radio).not.toBeChecked());
        expect(
            container.querySelector('.grauity-icon-currency-rupee-filled')
        ).toBeInTheDocument();
    });

    it('describes a card with its description and badge', () => {
        render(<ChoiceCardGroup ariaLabel="Plan" options={options} />);
        expect(screen.getByRole('radiogroup', { name: 'Plan' })).toBeVisible();
        expect(getRadio('Pay in full')).toHaveAccessibleDescription(
            'Save ₹5,000'
        );
        expect(getRadio('Monthly plan')).toHaveAccessibleDescription('Popular');
        expect(getRadio('Pay later')).not.toHaveAttribute('aria-describedby');
    });

    it('selects one card when it is uncontrolled', () => {
        const onChange = jest.fn();
        render(
            <ChoiceCardGroup
                options={options}
                defaultValue="full"
                onChange={onChange}
            />
        );
        expect(getRadio('Pay in full')).toBeChecked();
        fireEvent.click(screen.getByText('Monthly plan'));

        expect(getRadio('Monthly plan')).toBeChecked();
        expect(getRadio('Pay in full')).not.toBeChecked();
        expect(onChange.mock.calls).toEqual([['monthly']]);
    });

    it('follows value when it is controlled', () => {
        const onChange = jest.fn();
        const props = { options, onChange };
        const { rerender } = render(
            <ChoiceCardGroup {...props} value="full" />
        );
        fireEvent.click(getRadio('Monthly plan'));
        expect(onChange).toHaveBeenCalledWith('monthly');
        expect(getRadio('Pay in full')).toBeChecked();

        rerender(<ChoiceCardGroup {...props} value="monthly" />);
        expect(getRadio('Monthly plan')).toBeChecked();
    });

    it('selects and clears many cards with multiple', () => {
        const onChange = jest.fn();
        render(
            <ChoiceCardGroup
                multiple
                label="Plan"
                options={options}
                onChange={onChange}
            />
        );
        expect(screen.getByRole('group', { name: 'Plan' })).toBeVisible();
        fireEvent.click(getCheckbox('Pay in full'));
        fireEvent.click(getCheckbox('Monthly plan'));
        fireEvent.click(getCheckbox('Pay in full'));

        expect(onChange.mock.calls).toEqual([
            [['full']],
            [['full', 'monthly']],
            [['monthly']],
        ]);
        expect(getCheckbox('Pay in full')).not.toBeChecked();
        expect(getCheckbox('Monthly plan')).toBeChecked();
    });

    it('does not change the array it gets', () => {
        const value = ['full'];
        const onChange = jest.fn();
        render(
            <ChoiceCardGroup
                multiple
                options={options}
                value={value}
                onChange={onChange}
            />
        );
        fireEvent.click(getCheckbox('Monthly plan'));
        expect(value).toEqual(['full']);
        expect(onChange).toHaveBeenCalledWith(['full', 'monthly']);
    });

    it('disables one card or all cards', () => {
        const onChange = jest.fn();
        const { rerender } = render(
            <ChoiceCardGroup options={options} onChange={onChange} />
        );
        expect(getRadio('Pay later')).toBeDisabled();
        getRadio('Pay later').click();

        rerender(
            <ChoiceCardGroup options={options} onChange={onChange} isDisabled />
        );
        screen
            .getAllByRole('radio')
            .forEach((radio) => expect(radio).toBeDisabled());
        screen.getByText('Monthly plan').click();
        expect(onChange).not.toHaveBeenCalled();
    });

    it('links the help and error messages', () => {
        const { rerender } = render(
            <ChoiceCardGroup options={options} helpMessage="Choose a plan" />
        );
        expect(screen.getByRole('radiogroup')).toHaveAccessibleDescription(
            'Choose a plan'
        );
        expect(getRadio('Pay in full')).not.toHaveAttribute('aria-invalid');

        rerender(
            <ChoiceCardGroup
                options={options}
                errorMessage="Plan is required"
            />
        );
        expect(screen.getByRole('radiogroup')).toHaveAccessibleDescription(
            'Plan is required'
        );
        expect(getRadio('Pay in full')).toHaveAttribute('aria-invalid', 'true');
    });

    it('keeps the same border when a card is selected', () => {
        render(<ChoiceCardGroup options={options} />);
        const card = getRadio('Monthly plan').closest('label');
        const before = getLineStyles(card);
        expect(getCssValue(card, 'border')).toContain(
            '--border-subtle-surface-default'
        );

        fireEvent.click(getRadio('Monthly plan'));
        expect(getLineStyles(card)).toEqual(before);
        expect(getCssValue(card, 'background')).toContain(
            '--bg-emphasis-brand-default'
        );
    });

    it('sends its values in a form', () => {
        const { container } = render(
            <form>
                <ChoiceCardGroup
                    multiple
                    name="plans"
                    options={options}
                    defaultValue={['full', 'monthly']}
                />
            </form>
        );
        expect(
            new FormData(container.querySelector('form')).getAll('plans')
        ).toEqual(['full', 'monthly']);
    });

    it('selects with a click on static content but not on a link in it', () => {
        const onChange = jest.fn();
        const getOptions = (isDisabled: boolean): ChoiceCardOption[] => [
            {
                value: 'team',
                title: 'Team',
                isDisabled,
                content: (
                    <span>
                        <b>Ten seats</b> <a href="#terms">Terms</a>
                    </span>
                ),
            },
        ];
        const { rerender } = render(
            <ChoiceCardGroup options={getOptions(true)} onChange={onChange} />
        );
        fireEvent.click(screen.getByText('Ten seats'));
        expect(onChange).not.toHaveBeenCalled();

        rerender(
            <ChoiceCardGroup
                options={getOptions(false)}
                onChange={onChange}
                isReadOnly
            />
        );
        fireEvent.click(screen.getByText('Ten seats'));
        expect(onChange).not.toHaveBeenCalled();

        rerender(
            <ChoiceCardGroup options={getOptions(false)} onChange={onChange} />
        );
        fireEvent.click(screen.getByRole('link', { name: 'Terms' }));
        expect(onChange).not.toHaveBeenCalled();
        fireEvent.click(screen.getByText('Ten seats'));
        expect(onChange.mock.calls).toEqual([['team']]);
    });

    it.each([
        ['content', { options: [{ ...options[0], content: 'Ten seats' }] }],
        ['renderOption', { options, renderOption: () => 'Ten seats' }],
    ])('puts %s above the input that covers the card', (_, props) => {
        render(<ChoiceCardGroup {...props} />);
        const content = screen
            .getAllByText('Ten seats')[0]
            .closest('[data-slot="choice-card-group-content"]');
        const input = screen.getAllByRole('radio')[0];
        expect(getCssValue(content, 'position')).toBe('relative');
        expect(Number(getCssValue(content, 'z-index'))).toBeGreaterThan(
            Number(getCssValue(input, 'z-index'))
        );
        expect(getCssValue(input.closest('label'), 'isolation')).toBe(
            'isolate'
        );
    });

    it('forwards the ref and DOM props', () => {
        const ref = React.createRef<HTMLDivElement>();
        render(
            <ChoiceCardGroup
                ref={ref}
                options={options}
                className="custom"
                style={{ marginTop: 4 }}
                data-testid="group"
            />
        );
        expect(ref.current).toBe(screen.getByTestId('group'));
        expect(ref.current).toHaveClass('custom');
        expect(ref.current).toHaveStyle({ marginTop: '4px' });
    });

    it.each([[[]], [undefined]])('renders with options %p', (empty) => {
        render(<ChoiceCardGroup options={empty} />);
        expect(screen.getByRole('radiogroup')).toBeInTheDocument();
        expect(screen.queryByRole('radio')).toBeNull();
    });

    it('renders on the server', () => {
        const html = renderToString(
            <ChoiceCardGroup options={options} defaultValue="monthly" />
        );
        expect(html).toContain('Monthly plan');
        expect(html).toContain('checked=""');
    });
});
