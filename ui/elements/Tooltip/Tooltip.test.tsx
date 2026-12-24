import '@testing-library/jest-dom';

import { fireEvent, render, screen } from '@testing-library/react';
import React, { useState } from 'react';

import { useEscapeKey } from '../../../hooks';
import Tooltip, { TooltipProps } from '.';

describe('Tooltip Component', () => {
    const defaultProps: TooltipProps = {
        content: 'This is a tooltip',
        placement: 'top',
        fixedPositioning: false,
        hidden: false,
        hideArrow: false,
        children: <button type="button">Hover over me!</button>,
    };

    it('renders the tooltip content on hover', () => {
        render(
            <Tooltip {...defaultProps}>
                <button type="button">Hover over me!</button>
            </Tooltip>
        );
        fireEvent.mouseEnter(screen.getByRole('button'));
        expect(
            screen.getByText(defaultProps.content as string)
        ).toBeInTheDocument();
    });

    it('hides the tooltip content on mouse leave', () => {
        render(
            <Tooltip {...defaultProps}>
                <button type="button">Hover over me!</button>
            </Tooltip>
        );
        fireEvent.mouseEnter(screen.getByRole('button'));
        fireEvent.mouseLeave(screen.getByRole('button'));
        expect(
            screen.queryByText(defaultProps.content as string)
        ).not.toBeInTheDocument();
    });

    it('does not render the tooltip content when hidden is true', () => {
        render(
            <Tooltip {...defaultProps} hidden>
                <button type="button">Hover over me!</button>
            </Tooltip>
        );
        fireEvent.mouseEnter(screen.getByRole('button'));
        expect(
            screen.queryByText(defaultProps.content as string)
        ).not.toBeInTheDocument();
    });

    it('renders the tooltip arrow by default', () => {
        render(
            <Tooltip {...defaultProps}>
                <button type="button">Hover over me!</button>
            </Tooltip>
        );
        fireEvent.mouseEnter(screen.getByRole('button'));
        expect(screen.getByTestId('testid-tooltip-arrow')).toBeInTheDocument();
    });

    it('does not render the tooltip arrow when hideArrow is true', () => {
        render(
            <Tooltip {...defaultProps} hideArrow>
                <button type="button">Hover over me!</button>
            </Tooltip>
        );
        fireEvent.mouseEnter(screen.getByRole('button'));
        expect(
            screen.queryByTestId('testid-tooltip-arrow')
        ).not.toBeInTheDocument();
    });

    it('renders the tooltip content by default when defaultOpen is true', () => {
        render(
            <Tooltip {...defaultProps} defaultOpen>
                <button type="button">Hover over me!</button>
            </Tooltip>
        );
        expect(
            screen.getByText(defaultProps.content as string)
        ).toBeInTheDocument();
    });

    it('hides the tooltip content when defaultOpen is true and user hovers away from the button', () => {
        render(
            <Tooltip {...defaultProps} defaultOpen>
                <button type="button">Hover over me!</button>
            </Tooltip>
        );
        fireEvent.mouseEnter(screen.getByRole('button'));
        fireEvent.mouseLeave(screen.getByRole('button'));
        expect(
            screen.queryByText(defaultProps.content as string)
        ).not.toBeInTheDocument();
    });

    it('closes the tooltip when clicked outside', () => {
        render(
            <Tooltip {...defaultProps}>
                <button type="button">Hover over me!</button>
            </Tooltip>
        );
        fireEvent.mouseEnter(screen.getByRole('button'));
        fireEvent.click(document);
        expect(
            screen.queryByText(defaultProps.content as string)
        ).not.toBeInTheDocument();
    });

    it('renders the tooltip content when isOpen is true', () => {
        render(
            <Tooltip {...defaultProps} isOpen>
                <button type="button">Hover over me!</button>
            </Tooltip>
        );
        expect(
            screen.getByText(defaultProps.content as string)
        ).toBeInTheDocument();
    });

    it('does not render the tooltip content when isOpen is false', () => {
        render(
            <Tooltip {...defaultProps} isOpen={false}>
                <button type="button">Hover over me!</button>
            </Tooltip>
        );
        expect(
            screen.queryByText(defaultProps.content as string)
        ).not.toBeInTheDocument();

        // Hover over the button
        fireEvent.mouseEnter(screen.getByRole('button'));

        // Tooltip should still be hidden
        expect(
            screen.queryByText(defaultProps.content as string)
        ).not.toBeInTheDocument();
    });

    it('should control the tooltip with isOpen state', () => {
        const ControlledTooltip = () => {
            const [isOpen, setIsOpen] = useState(true);

            return (
                <>
                    <Tooltip {...defaultProps} isOpen={isOpen}>
                        <button type="button">Hover over me!</button>
                    </Tooltip>
                    <button
                        type="button"
                        data-testid="toggle-button"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        Toggle Tooltip
                    </button>
                </>
            );
        };

        render(<ControlledTooltip />);

        expect(
            screen.getByText(defaultProps.content as string)
        ).toBeInTheDocument();
        fireEvent.click(screen.getByTestId('toggle-button'));
        expect(
            screen.queryByText(defaultProps.content as string)
        ).not.toBeInTheDocument();
        fireEvent.click(screen.getByTestId('toggle-button'));
        expect(
            screen.getByText(defaultProps.content as string)
        ).toBeInTheDocument();
    });

    describe('Escape', () => {
        const renderInDialog = (props: Partial<TooltipProps>) => {
            const onEscape = jest.fn();
            const Dialog = () => {
                useEscapeKey(true, onEscape);
                return (
                    <Tooltip {...defaultProps} {...props}>
                        <button type="button">Hover over me!</button>
                    </Tooltip>
                );
            };
            render(<Dialog />);
            fireEvent.mouseEnter(screen.getByRole('button'));
            return onEscape;
        };

        it('closes a visible tooltip before the dialog around it', () => {
            const onEscape = renderInDialog({});
            fireEvent.keyDown(document, { key: 'Escape' });
            expect(
                screen.queryByText(defaultProps.content as string)
            ).not.toBeInTheDocument();
            expect(onEscape).not.toHaveBeenCalled();
            fireEvent.keyDown(document, { key: 'Escape' });
            expect(onEscape).toHaveBeenCalledTimes(1);
        });

        it.each([
            ['is hidden', { hidden: true }],
            ['has no content', { content: '' }],
        ])('goes to the dialog when the tooltip %s', (_, props) => {
            const onEscape = renderInDialog(props);
            fireEvent.keyDown(document, { key: 'Escape' });
            expect(onEscape).toHaveBeenCalledTimes(1);
        });
    });
});
