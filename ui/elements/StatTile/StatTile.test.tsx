import '@testing-library/jest-dom';

import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import StatTile from './StatTile';

const getCss = () =>
    Array.from(document.querySelectorAll('style'))
        .map((style) => style.textContent)
        .join('')
        .replace(/\s+/g, '');

const getCssOf = (element: HTMLElement) => {
    const className = element.className.split(' ').pop();
    return getCss()
        .split('}')
        .filter((rule) => rule.includes(`.${className}`))
        .join('}');
};

describe('StatTile', () => {
    it('renders a group with the label as its name', () => {
        render(<StatTile label="Active users" value="1,204" />);
        const tile = screen.getByRole('group', { name: 'Active users' });

        expect(tile).toHaveTextContent('Active users1,204');
        expect(tile).not.toHaveAttribute('aria-busy');
        expect(screen.queryByTestId('testid-icon')).not.toBeInTheDocument();
    });

    it('shows zero as a value', () => {
        render(<StatTile label="Open tickets" value={0} />);
        expect(screen.getByText('0')).toBeInTheDocument();
    });

    it.each([[undefined], [null], ['']])(
        'shows a dash when the value is %p',
        (value) => {
            render(<StatTile label="Open tickets" value={value} />);
            expect(screen.getByText('–')).toBeInTheDocument();
        }
    );

    it.each([
        ['up', 'Up 12%', 'arrow-up', 'success'],
        ['down', 'Down 12%', 'arrow-down', 'error'],
        ['flat', 'No change 12%', 'arrow-right', 'secondary'],
    ] as const)(
        'gives the %s change as icon and text',
        (direction, text, icon, color) => {
            const { container } = render(
                <StatTile
                    label="Conversion"
                    value="86%"
                    change={{ value: '12%', direction }}
                />
            );
            const glyph = container.querySelector(`.grauity-icon-${icon}`);

            expect(glyph).toBeInTheDocument();
            expect(glyph.parentElement).toHaveTextContent(text);
            expect(getCssOf(glyph.parentElement)).toContain(
                `color:var(--text-emphasis-${color}-default`
            );
        }
    );

    it('lets the consumer choose the colour when down is good', () => {
        const { container } = render(
            <StatTile
                label="Open tickets"
                value={3}
                change={{ value: '2', direction: 'down', color: 'success' }}
            />
        );
        const change = container.querySelector(
            '.grauity-icon-arrow-down'
        ).parentElement;

        expect(getCssOf(change)).toContain(
            'color:var(--text-emphasis-success-default'
        );
    });

    it('shows the helper text and the icon with its colour', () => {
        const { container } = render(
            <StatTile
                label="Active users"
                value="1,204"
                helpMessage="Last 7 days"
                icon="users"
                color="brand"
            />
        );
        const icon = container.querySelector('.grauity-icon-users');

        expect(screen.getByText('Last 7 days')).toBeInTheDocument();
        expect(icon).toHaveAttribute('aria-hidden', 'true');
        expect(getCssOf(icon.parentElement)).toContain(
            'var(--bg-subtle-brand-default'
        );
    });

    it('hides the value and the change while it loads', () => {
        const { rerender } = render(
            <StatTile
                label="Active users"
                value="1,204"
                change={{ value: '12%', direction: 'up' }}
                loading
            />
        );
        const tile = screen.getByRole('group', { name: 'Active users' });

        expect(tile).toHaveAttribute('aria-busy', 'true');
        expect(tile).toHaveTextContent('Loading');
        expect(tile).not.toHaveTextContent('1,204');
        expect(tile).not.toHaveTextContent('12%');
        expect(
            screen.getByTestId('data-testid-placeholder').parentElement
        ).toHaveAttribute('aria-hidden', 'true');

        rerender(<StatTile label="Active users" value="1,204" />);
        expect(tile).not.toHaveAttribute('aria-busy');
        expect(tile).toHaveTextContent('1,204');
    });

    it('becomes one button with onClick', () => {
        const handleClick = jest.fn();
        render(<StatTile label="Overdue" value={14} onClick={handleClick} />);
        fireEvent.click(screen.getByRole('button', { name: /Overdue/ }));
        expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('forwards the ref, class name and DOM props', () => {
        const ref = React.createRef<HTMLDivElement>();
        render(
            <StatTile
                ref={ref}
                id="tile"
                className="custom"
                label="Overdue"
                value={14}
            />
        );
        const tile = screen.getByRole('group', { name: 'Overdue' });

        expect(ref.current).toBe(tile);
        expect(tile).toHaveAttribute('id', 'tile');
        expect(tile).toHaveClass('custom');
    });

    it('renders on the server', () => {
        const html = renderToString(
            <StatTile
                label="Overdue"
                value={14}
                change={{ value: '2', direction: 'up' }}
            />
        );
        expect(html).toContain('Overdue');
        expect(html).toContain('14');
    });

    it('shows the value of the trend under the pointer', () => {
        const { container } = render(
            <StatTile
                label="Orders"
                value={9}
                trend={[1200, 1500, 900]}
                trendLabels={['Mon', 'Tue', 'Wed']}
            />
        );
        const chart = container.querySelector<HTMLElement>(
            '[data-slot="stat-tile-sparkline"]'
        );
        chart.getBoundingClientRect = () =>
            ({ left: 0, width: 100 } as DOMRect);
        const move = (clientX: number) =>
            fireEvent(
                chart,
                new MouseEvent('pointermove', { bubbles: true, clientX })
            );
        const getLabel = () =>
            container.querySelector('[data-slot="stat-tile-sparkline-label"]');
        expect(getLabel()).toBeNull();
        move(52);
        expect(getLabel()).toHaveTextContent('Tue1,500');
        move(400);
        expect(getLabel()).toHaveTextContent('Wed900');
        fireEvent(chart, new MouseEvent('pointerout', { bubbles: true }));
        expect(getLabel()).toBeNull();
    });
});
