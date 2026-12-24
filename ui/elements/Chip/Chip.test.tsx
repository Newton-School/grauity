import '@testing-library/jest-dom';

import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';

import Chip from './Chip';
import { CHIP_VARIANT_STYLES_MAPPING } from './constants';
import { ChipVariants } from './types';

describe('Chip Component', () => {
    // Component Rendering
    it('renders the correct children', () => {
        render(<Chip>Test Chip</Chip>);
        expect(screen.getByText('Test Chip')).toBeInTheDocument();
    });

    // Variant Styles
    const variants: ChipVariants[] = [
        'neutral',
        'brand',
        'success',
        'error',
        'warning',
        'yellow',
        'purple',
        'disabled',
        'action-brand',
        'action-success',
        'action-error',
        'action-warning',
        'action-yellow',
        'action-purple',
    ];

    variants.forEach((variant) => {
        it(`renders with correct styles for variant: ${variant}`, () => {
            render(<Chip variant={variant}>Test Chip</Chip>);
            const chipElement = screen.getByText('Test Chip');
            const styles = CHIP_VARIANT_STYLES_MAPPING[variant];

            expect(chipElement).toHaveStyle(`background: ${styles.background}`);
            expect(chipElement).toHaveStyle(`color: ${styles.color}`);
            if (styles.border) {
                expect(chipElement).toHaveStyle(`border: ${styles.border}`);
            }
        });
    });

    it('applies visual alignment padding correctly based on icon position', () => {
        const { rerender } = render(
            <Chip icon="check" iconPosition="left">
                Test Chip
            </Chip>
        );
        let chipText = screen.getByText('Test Chip');
        expect(chipText).toHaveStyle('padding-right: var(--alignment-padding)');

        rerender(
            <Chip icon="check" iconPosition="right">
                Test Chip
            </Chip>
        );
        chipText = screen.getByText('Test Chip');
        expect(chipText).toHaveStyle('padding-left: var(--alignment-padding)');
    });

    it('stays static without onClick and onDismiss', () => {
        const { container } = render(<Chip icon="check">Design</Chip>);
        expect(screen.queryByRole('button')).not.toBeInTheDocument();
        expect(container.firstElementChild.children).toHaveLength(2);
        expect(screen.getByText('Design')).not.toHaveAttribute('id');
    });

    it('is a native button that takes focus when onClick is given', () => {
        const handleClick = jest.fn();
        render(<Chip onClick={handleClick}>Design</Chip>);
        const button = screen.getByRole('button', { name: 'Design' });
        expect(button.tagName).toBe('BUTTON');
        expect(button).toHaveAttribute('type', 'button');
        button.focus();
        expect(button).toHaveFocus();
        fireEvent.click(button);
        expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('names the dismiss button after the text', () => {
        const handleDismiss = jest.fn();
        render(
            <Chip onDismiss={handleDismiss}>
                <b>Design</b> team
            </Chip>
        );
        fireEvent.click(
            screen.getByRole('button', { name: 'Remove Design team' })
        );
        expect(handleDismiss).toHaveBeenCalledTimes(1);
    });

    it('keeps the click and the dismiss actions apart', () => {
        const handleClick = jest.fn();
        const handleDismiss = jest.fn();
        render(
            <Chip onClick={handleClick} onDismiss={handleDismiss}>
                Design
            </Chip>
        );
        const label = screen.getByRole('button', { name: 'Design' });
        const dismiss = screen.getByRole('button', { name: 'Remove Design' });
        expect(label).not.toContainElement(dismiss);
        fireEvent.click(dismiss);
        expect(handleDismiss).toHaveBeenCalledTimes(1);
        expect(handleClick).not.toHaveBeenCalled();
        fireEvent.click(label);
        expect(handleClick).toHaveBeenCalledTimes(1);
        expect(handleDismiss).toHaveBeenCalledTimes(1);
    });

    it('keeps the dismiss button last when the icon is on the right', () => {
        render(
            <Chip icon="check" iconPosition="right" onDismiss={jest.fn()}>
                Design
            </Chip>
        );
        expect(screen.getByRole('button')).toHaveStyle('order: -1');
    });

    it('disables both actions with the disabled variant', () => {
        const handleClick = jest.fn();
        const handleDismiss = jest.fn();
        render(
            <Chip
                variant="disabled"
                onClick={handleClick}
                onDismiss={handleDismiss}
            >
                Design
            </Chip>
        );
        screen.getAllByRole('button').forEach((button) => {
            expect(button).toBeDisabled();
            fireEvent.click(button);
        });
        expect(handleClick).not.toHaveBeenCalled();
        expect(handleDismiss).not.toHaveBeenCalled();
    });

    it('gives each chip its own ids', () => {
        render(
            <>
                <Chip onDismiss={jest.fn()}>One</Chip>
                <Chip onDismiss={jest.fn()}>Two</Chip>
            </>
        );
        expect(
            screen.getByRole('button', { name: 'Remove One' })
        ).toBeInTheDocument();
        expect(
            screen.getByRole('button', { name: 'Remove Two' })
        ).toBeInTheDocument();
    });

    it('shows the ring for keyboard focus only', () => {
        render(
            <Chip onClick={jest.fn()} onDismiss={jest.fn()}>
                Design
            </Chip>
        );
        const css = Array.from(document.querySelectorAll('style'))
            .map((style) => style.textContent)
            .join('');
        const ring = css
            .split('}')
            .filter((rule) =>
                rule.includes(
                    'outline:3px solid var(--border-subtle-brand-default, #61a8ff)'
                )
            );
        expect(ring.length).toBeGreaterThanOrEqual(2);
        ring.forEach((rule) => expect(rule).toContain(':focus-visible'));
        screen.getAllByRole('button').forEach((button) => {
            fireEvent.mouseDown(button);
            fireEvent.click(button);
            expect(button).not.toHaveStyle('outline: 3px solid');
        });
    });

    it('takes own icons, a dismiss label, DOM props and an element', () => {
        const onDismiss = jest.fn();
        render(
            <Chip
                as="span"
                id="chip"
                data-testid="chip"
                icon={<i data-testid="icon" />}
                dismissIcon={<b>x</b>}
                dismissLabel="Remove the filter"
                onDismiss={onDismiss}
            >
                Active
            </Chip>
        );
        const chip = screen.getByTestId('chip');
        expect(chip.tagName).toBe('SPAN');
        expect(chip).toHaveAttribute('id', 'chip');
        expect(screen.getByTestId('icon')).toBeInTheDocument();
        const button = screen.getByRole('button', {
            name: 'Remove the filter',
        });
        expect(button).toHaveTextContent('x');
        fireEvent.click(button);
        expect(onDismiss).toHaveBeenCalledTimes(1);
    });
});
