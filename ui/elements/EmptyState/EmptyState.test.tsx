import '@testing-library/jest-dom';

import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import Button from '../Button';
import EmptyState from './EmptyState';

const getIcon = (container: HTMLElement, name: string) =>
    container.querySelector(`.grauity-icon-${name}`);

describe('EmptyState', () => {
    it('renders the title and the default icon only', () => {
        const { container } = render(
            <EmptyState title="No tasks yet" data-testid="state" />
        );

        expect(screen.getByText('No tasks yet')).toBeInTheDocument();
        expect(getIcon(container, 'folder-open')).toBeInTheDocument();
        expect(screen.getByTestId('state')).toHaveTextContent(/^No tasks yet$/);
        expect(screen.queryByRole('button')).not.toBeInTheDocument();
    });

    it.each([
        ['default', 'folder-open'],
        ['error', 'exclamation-triangle'],
        ['search', 'search'],
    ] as const)('uses the icon of the %s variant', (variant, icon) => {
        const { container } = render(
            <EmptyState title="Title" variant={variant} />
        );
        expect(getIcon(container, icon)).toBeInTheDocument();
    });

    it('uses a custom icon and hides it from screen readers', () => {
        const { container } = render(
            <EmptyState title="No alerts" icon="bell" variant="search" />
        );

        expect(getIcon(container, 'bell')).toHaveAttribute(
            'aria-hidden',
            'true'
        );
        expect(getIcon(container, 'search')).not.toBeInTheDocument();
    });

    it('renders no icon for icon={null}', () => {
        render(<EmptyState title="No alerts" icon={null} />);
        expect(screen.queryByTestId('testid-icon')).not.toBeInTheDocument();
    });

    it('shows the illustration in place of the icon', () => {
        render(
            <EmptyState
                title="No alerts"
                icon="bell"
                illustration={<img src="/empty.svg" alt="" />}
            />
        );

        expect(screen.getByRole('presentation')).toHaveAttribute(
            'src',
            '/empty.svg'
        );
        expect(screen.queryByTestId('testid-icon')).not.toBeInTheDocument();
    });

    it('renders the description and working actions', () => {
        const handleClick = jest.fn();
        render(
            <EmptyState
                title="No results"
                description={<p>Try another name.</p>}
                actions={<Button onClick={handleClick}>Clear filters</Button>}
            />
        );

        expect(screen.getByText('Try another name.')).toBeInTheDocument();
        fireEvent.click(screen.getByRole('button', { name: 'Clear filters' }));
        expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('uses less space and a smaller icon for the small size', () => {
        const { container } = render(
            <EmptyState title="No results" size="small" />
        );
        const icon = getIcon(container, 'folder-open');

        expect(icon).toHaveStyle('font-size: 20px');
        expect(icon.parentElement).toHaveStyle('width: 40px');
    });

    it('forwards the ref, class name, style and DOM props', () => {
        const ref = React.createRef<HTMLDivElement>();
        render(
            <EmptyState
                ref={ref}
                title="No results"
                role="alert"
                className="custom"
                style={{ minHeight: 200 }}
            />
        );
        const state = screen.getByRole('alert');

        expect(ref.current).toBe(state);
        expect(state).toHaveClass('custom');
        expect(state).toHaveStyle('min-height: 200px');
        expect(state).not.toHaveAttribute('title');
    });

    it('renders on the server', () => {
        expect(
            renderToString(<EmptyState title="No results" variant="search" />)
        ).toContain('No results');
    });

    it('follows the pointer and goes back when it leaves', () => {
        const box = { left: 0, top: 0, width: 100, height: 100 } as DOMRect;
        const measure = jest
            .spyOn(Element.prototype, 'getBoundingClientRect')
            .mockReturnValue(box);
        const onPointerMove = jest.fn();
        render(
            <EmptyState
                title="Title"
                data-testid="state"
                onPointerMove={onPointerMove}
            />
        );
        const state = screen.getByTestId('state');
        const getTilt = () => state.style.getPropertyValue('--tilt-x');

        fireEvent(
            state,
            new MouseEvent('pointermove', {
                bubbles: true,
                clientX: 90,
                clientY: 10,
            })
        );
        expect(onPointerMove).toHaveBeenCalledTimes(1);
        expect(Number(getTilt())).toBeGreaterThan(0);

        fireEvent.pointerLeave(state);
        expect(getTilt()).toBe('');
        measure.mockRestore();
    });

    it.each([
        ['default', 'Nothing here yet'],
        ['search', 'No results'],
        ['error', 'Something went wrong'],
    ] as const)('has a default title for the %s variant', (variant, title) => {
        render(<EmptyState variant={variant} />);
        expect(screen.getAllByText(title)[0]).toBeVisible();
    });

    it('shows a loader, marks the area as busy and announces it', () => {
        const { container } = render(
            <EmptyState variant="loading" onRetry={jest.fn()} />
        );
        expect(container.firstChild).toHaveAttribute('aria-busy', 'true');
        expect(getIcon(container, 'loading')).toHaveClass('loading');
        expect(screen.getByRole('status')).toHaveTextContent('Loading');
        expect(screen.queryByRole('button')).not.toBeInTheDocument();
    });

    it('announces an error and lets the user try again', () => {
        const onRetry = jest.fn();
        const { rerender } = render(
            <EmptyState variant="error" onRetry={onRetry} />
        );
        expect(screen.getByRole('status')).toHaveTextContent(
            'Something went wrong'
        );
        fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
        expect(onRetry).toHaveBeenCalledTimes(1);

        rerender(
            <EmptyState variant="error" onRetry={onRetry} retryText="Reload" />
        );
        expect(
            screen.getByRole('button', { name: 'Reload' })
        ).toBeInTheDocument();
    });

    it('keeps the focus inside when the retry button goes away', () => {
        const { container, rerender } = render(
            <EmptyState variant="error" onRetry={jest.fn()} />
        );
        fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
        rerender(<EmptyState variant="loading" onRetry={jest.fn()} />);
        expect(container.firstChild).toHaveFocus();
    });

    it('announces nothing for a plain empty state', () => {
        render(<EmptyState title="No tasks yet" />);
        expect(screen.getByRole('status')).toBeEmptyDOMElement();
    });
});
