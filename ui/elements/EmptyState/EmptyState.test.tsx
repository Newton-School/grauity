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
            <EmptyState title="No assignments yet" data-testid="state" />
        );

        expect(screen.getByText('No assignments yet')).toBeInTheDocument();
        expect(getIcon(container, 'folder-open')).toBeInTheDocument();
        expect(screen.getByTestId('state')).toHaveTextContent(
            /^No assignments yet$/
        );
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
        expect(icon.parentElement).toHaveStyle('width: 32px');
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
});
