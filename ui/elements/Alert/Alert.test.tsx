import '@testing-library/jest-dom';

import { fireEvent, render, screen } from '@testing-library/react';
import * as React from 'react';

import { ButtonProps } from '../Button';
import Alert from './Alert';
import { AlertProps } from './types';

describe('Alert', () => {
    const defaultProps: AlertProps = {
        type: 'default',
        variant: 'primary',
        title: 'This is an alert',
        description: 'This is a description',
        showCloseButton: true,
        onClose: jest.fn(),
    };

    it('renders the alert title and description', () => {
        render(<Alert {...defaultProps} />);
        expect(screen.getByText('This is an alert')).toBeInTheDocument();
        expect(screen.getByText('This is a description')).toBeInTheDocument();
    });

    it('renders the alert close button', () => {
        render(<Alert {...defaultProps} />);
        expect(screen.getByRole('button')).toBeInTheDocument();
    });

    it('calls onClose when close button is clicked', () => {
        render(<Alert {...defaultProps} />);
        fireEvent.click(screen.getByRole('button'));
        expect(defaultProps.onClose).toHaveBeenCalledTimes(1);
    });

    it('renders with different types and variants', () => {
        render(<Alert {...defaultProps} type="outlined" variant="success" />);
        expect(screen.getByText('This is an alert')).toBeInTheDocument();
    });

    it('renders with a custom icon', () => {
        render(<Alert {...defaultProps} icon="bell" />);
        const customIcon = screen.queryAllByTestId('testid-icon');
        const targetIcon = customIcon.filter((icon) =>
            icon.classList.contains('grauity-icon-bell')
        );
        expect(targetIcon.length).toBe(1);
    });

    it('renders without icon when stated explicitly', () => {
        render(<Alert {...defaultProps} icon={null} />);
        const icons = screen.queryAllByTestId('testid-icon');
        const nonCloseIcons = icons.filter(
            (icon) => !icon.classList.contains('grauity-icon-close')
        );
        expect(nonCloseIcons.length).toBe(0);
    });

    it('renders action buttons', () => {
        const actionButtons: ButtonProps[] = [
            { children: 'Button 1', variant: 'primary', size: 'small' },
        ];
        render(<Alert {...defaultProps} actionButtons={actionButtons} />);
        expect(screen.getByText('Button 1')).toBeInTheDocument();
    });

    it('calls action button onClick', () => {
        const actionButtons: ButtonProps[] = [
            {
                children: 'Button 1',
                variant: 'primary',
                size: 'small',
                onClick: jest.fn(),
            },
        ];
        render(<Alert {...defaultProps} actionButtons={actionButtons} />);
        fireEvent.click(screen.getByText('Button 1'));
        expect(actionButtons[0].onClick).toHaveBeenCalledTimes(1);
    });

    it('applies custom class name', () => {
        render(<Alert {...defaultProps} className="custom-class" />);
        expect(screen.getByRole('alert')).toHaveClass('custom-class');
    });

    describe('alignItems', () => {
        const getParts = () => {
            const alert = screen.getByRole('alert');
            const description = screen.getByText('This is a description');
            const content = description.parentElement;
            return { alert, description, content, body: content.parentElement };
        };

        it('keeps the default look with start alignment', () => {
            render(<Alert {...defaultProps} icon="auto" />);
            const { alert, description } = getParts();
            expect(alert).toHaveStyle('align-items: flex-start');
            expect(description).toHaveStyle(
                'margin-bottom: var(--spacing-4px, 4px)'
            );
            expect(screen.getAllByTestId('testid-icon')[0]).toHaveStyle(
                'font-size: 20px'
            );
        });

        it('centres the icon on the text when alignItems is center', () => {
            render(<Alert {...defaultProps} icon="auto" alignItems="center" />);
            const { alert, description, body } = getParts();
            expect(alert).toHaveStyle('align-items: center');
            expect(description).toHaveStyle('margin-bottom: 0');
            expect(body.children).toHaveLength(1);
        });

        it('centres inline action buttons', () => {
            render(
                <Alert
                    {...defaultProps}
                    alignItems="center"
                    inlineButtons
                    actionButtons={[{ children: 'Retry' }]}
                />
            );
            const { body } = getParts();
            expect(body).toHaveStyle('flex-direction: row');
            expect(body).toHaveStyle('align-items: center');
            expect(body.children).toHaveLength(2);
        });

        it('keeps inline buttons at the start by default', () => {
            render(
                <Alert
                    {...defaultProps}
                    inlineButtons
                    actionButtons={[{ children: 'Retry' }]}
                />
            );
            expect(getParts().body).toHaveStyle('align-items: flex-start');
        });

        it('supports end alignment', () => {
            render(<Alert {...defaultProps} alignItems="end" />);
            const { alert, description } = getParts();
            expect(alert).toHaveStyle('align-items: flex-end');
            expect(description).toHaveStyle('margin-bottom: 0');
        });
    });

    it('applies the icon size', () => {
        render(<Alert title="Saved" icon="bell" iconSize="32" />);
        expect(screen.getByTestId('testid-icon')).toHaveStyle(
            'font-size: 32px'
        );
    });

    it('applies style and passes DOM props to the root', () => {
        const handleClick = jest.fn();
        render(
            <Alert
                title="Saved"
                style={{ marginTop: '12px' }}
                id="save-alert"
                data-track="save"
                role="status"
                onClick={handleClick}
            />
        );
        const alert = screen.getByRole('status');
        expect(alert).toHaveStyle('margin-top: 12px');
        expect(alert).toHaveAttribute('id', 'save-alert');
        expect(alert).toHaveAttribute('data-track', 'save');
        fireEvent.click(alert);
        expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('labels and describes the alert with the rendered text', () => {
        render(<Alert {...defaultProps} />);
        const alert = screen.getByRole('alert');
        expect(alert).toHaveAccessibleName('This is an alert');
        expect(alert).toHaveAccessibleDescription('This is a description');
    });

    it('does not point to a title or a description that is not rendered', () => {
        const { rerender } = render(<Alert description="Only text" />);
        expect(screen.getByRole('alert')).not.toHaveAttribute(
            'aria-labelledby'
        );
        rerender(<Alert title="Only title" />);
        expect(screen.getByRole('alert')).not.toHaveAttribute(
            'aria-describedby'
        );
    });

    it('names the close button', () => {
        render(<Alert {...defaultProps} />);
        expect(
            screen.getByRole('button', { name: 'Close' })
        ).toBeInTheDocument();
    });

    it('forwards the ref to the root', () => {
        const ref = React.createRef<HTMLDivElement>();
        render(<Alert title="Saved" ref={ref} />);
        expect(ref.current).toBe(screen.getByRole('alert'));
    });
});
