import '@testing-library/jest-dom';

import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';

import IconButton from './IconButton';
import { IconButtonProps } from './types';

describe('IconButton', () => {
    const defaultProps: IconButtonProps = {
        icon: 'exclamation-circle',
        variant: 'primary',
        size: 'medium',
        onClick: jest.fn(),
    };

    it('renders the icon button', () => {
        render(<IconButton {...defaultProps} />);
        expect(screen.getByRole('button')).toBeInTheDocument();
    });

    it('calls onClick when clicked', () => {
        render(<IconButton {...defaultProps} />);
        fireEvent.click(screen.getByRole('button'));
        expect(defaultProps.onClick).toHaveBeenCalledTimes(1);
    });

    it('renders with custom class', () => {
        render(<IconButton {...defaultProps} className="custom-class" />);
        expect(screen.getByRole('button')).toHaveClass('custom-class');
    });

    it('renders with custom icon', () => {
        render(<IconButton {...defaultProps} icon="bell" />);
        const buttonIcon = screen.getByTestId('testid-icon');
        expect(buttonIcon).toBeInTheDocument();
        expect(buttonIcon).toHaveClass('grauity-icon-bell');
    });

    it('uses the icon name as the label when no label is given', () => {
        const { rerender } = render(<IconButton icon="bell" />);
        expect(
            screen.getByRole('button', { name: 'bell' })
        ).toBeInTheDocument();
        rerender(<IconButton icon="bell" ariaLabel="Notifications" />);
        expect(
            screen.getByRole('button', { name: 'Notifications' })
        ).toBeInTheDocument();
    });

    it('passes the remaining DOM props to the button', () => {
        const handleKeyDown = jest.fn();
        render(
            <IconButton
                icon="bell"
                id="notifications"
                aria-expanded
                aria-haspopup="menu"
                data-track="bell"
                onKeyDown={handleKeyDown}
            />
        );
        const button = screen.getByRole('button');
        expect(button).toHaveAttribute('id', 'notifications');
        expect(button).toHaveAttribute('aria-expanded', 'true');
        expect(button).toHaveAttribute('aria-haspopup', 'menu');
        expect(button).toHaveAttribute('data-track', 'bell');
        fireEvent.keyDown(button, { key: 'ArrowDown' });
        expect(handleKeyDown).toHaveBeenCalledTimes(1);
    });

    it('keeps its test id and accepts another one', () => {
        const { rerender } = render(<IconButton icon="bell" />);
        expect(screen.getByTestId('testid-iconbutton')).toBeInTheDocument();
        rerender(<IconButton icon="bell" data-testid="bell-button" />);
        expect(screen.getByTestId('bell-button')).toBeInTheDocument();
    });

    it('is busy and disabled while it loads', () => {
        const handleClick = jest.fn();
        render(<IconButton icon="bell" loading onClick={handleClick} />);
        const button = screen.getByRole('button');
        expect(button).toHaveAttribute('aria-busy', 'true');
        expect(button).toBeDisabled();
        fireEvent.click(button);
        expect(handleClick).not.toHaveBeenCalled();
    });

    it('renders a link when href is given', () => {
        render(<IconButton icon="bell" ariaLabel="Inbox" href="/inbox" />);
        const link = screen.getByRole('link', { name: 'Inbox' });
        expect(link).toHaveAttribute('href', '/inbox');
        expect(link).not.toHaveAttribute('type');
    });

    it('renders a link that cannot be used when it is disabled', () => {
        const handleClick = jest.fn();
        render(
            <IconButton
                icon="bell"
                ariaLabel="Inbox"
                href="/inbox"
                disabled
                onClick={handleClick}
            />
        );
        const link = screen.getByRole('link', { name: 'Inbox' });
        expect(link).toHaveAttribute('aria-disabled', 'true');
        expect(link).not.toHaveAttribute('href');
        fireEvent.click(link);
        expect(handleClick).not.toHaveBeenCalled();
    });

    it('forwards the ref', () => {
        const ref = React.createRef<HTMLButtonElement>();
        render(<IconButton icon="bell" ref={ref} />);
        expect(ref.current).toBe(screen.getByRole('button'));
    });

    it('keeps props that a button does not know away from the DOM', () => {
        const onError = jest.spyOn(console, 'error').mockImplementation();
        const props = { iconPosition: 'left', isDisabled: false };
        render(<IconButton {...defaultProps} {...props} aria-pressed />);
        expect(screen.getByRole('button')).toHaveAttribute(
            'aria-pressed',
            'true'
        );
        expect(onError).not.toHaveBeenCalled();
        onError.mockRestore();
    });
});
