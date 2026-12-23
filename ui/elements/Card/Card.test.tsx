import '@testing-library/jest-dom';

import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import Button from '../Button';
import Card from './Card';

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

describe('Card', () => {
    it('renders static content without an action', () => {
        render(<Card data-testid="card">Content</Card>);
        const card = screen.getByTestId('card');

        expect(card).toHaveTextContent('Content');
        expect(card).not.toHaveAttribute('id');
        expect(screen.queryByRole('button')).not.toBeInTheDocument();
        expect(screen.queryByRole('link')).not.toBeInTheDocument();
        expect(getCssOf(card)).toContain('padding:var(--spacing-16px,16px)');
    });

    it('applies the variant and the padding', () => {
        render(
            <>
                <Card data-testid="outlined" padding="24px">
                    A
                </Card>
                <Card data-testid="elevated" variant="elevated">
                    B
                </Card>
                <Card data-testid="filled" variant="filled">
                    C
                </Card>
            </>
        );

        expect(getCssOf(screen.getByTestId('outlined'))).toContain(
            'border-color:var(--border-subtle-primary-default'
        );
        expect(getCssOf(screen.getByTestId('outlined'))).toContain(
            'padding:var(--spacing-24px,24px)'
        );
        expect(getCssOf(screen.getByTestId('elevated'))).toContain(
            'box-shadow:var(--elevation-raised'
        );
        expect(getCssOf(screen.getByTestId('filled'))).toContain(
            'background:var(--bg-subtle-secondary-default'
        );
    });

    it('renders the header, body and footer in order', () => {
        const ref = React.createRef<HTMLDivElement>();
        render(
            <Card data-testid="card">
                <Card.Header className="header">Title</Card.Header>
                <Card.Body ref={ref}>Text</Card.Body>
                <Card.Footer id="footer">Actions</Card.Footer>
            </Card>
        );

        expect(screen.getByTestId('card')).toHaveTextContent(
            'TitleTextActions'
        );
        expect(screen.getByText('Title')).toHaveClass('header');
        expect(ref.current).toBe(screen.getByText('Text'));
        expect(screen.getByText('Actions')).toHaveAttribute('id', 'footer');
    });

    it('becomes one button that takes its name from the content', () => {
        const handleClick = jest.fn();
        render(
            <Card onClick={handleClick}>
                <h3>Data structures</h3>
                <p>12 lectures</p>
            </Card>
        );
        const button = screen.getByRole('button', {
            name: 'Data structures 12 lectures',
        });

        expect(screen.getAllByRole('button')).toHaveLength(1);
        expect(button).toHaveAttribute('type', 'button');
        expect(screen.getByRole('heading', { level: 3 })).toBeInTheDocument();
        fireEvent.click(button);
        expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('becomes one link with href', () => {
        const handleClick = jest.fn((event: React.MouseEvent) =>
            event.preventDefault()
        );
        render(
            <Card
                href="/courses/dsa"
                target="_blank"
                rel="noreferrer"
                onClick={handleClick}
            >
                Data structures
            </Card>
        );
        const link = screen.getByRole('link', { name: 'Data structures' });

        expect(link).toHaveAttribute('href', '/courses/dsa');
        expect(link).toHaveAttribute('target', '_blank');
        expect(link).toHaveAttribute('rel', 'noreferrer');
        expect(link).not.toHaveAttribute('type');
        expect(screen.queryByRole('button')).not.toBeInTheDocument();
        fireEvent.click(link);
        expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('adds a safe rel for a new tab only', () => {
        render(
            <>
                <Card href="/a" target="_blank">
                    New tab
                </Card>
                <Card href="/b">Same tab</Card>
            </>
        );

        expect(screen.getByRole('link', { name: 'New tab' })).toHaveAttribute(
            'rel',
            'noopener noreferrer'
        );
        expect(
            screen.getByRole('link', { name: 'Same tab' })
        ).not.toHaveAttribute('rel');
    });

    it('uses ariaLabel as the action name', () => {
        render(
            <Card onClick={jest.fn()} ariaLabel="Open data structures">
                Data structures
            </Card>
        );
        expect(
            screen.getByRole('button', { name: 'Open data structures' })
        ).not.toHaveAttribute('aria-labelledby');
    });

    it('keeps the id from the consumer and names the action with it', () => {
        render(
            <Card id="course" onClick={jest.fn()}>
                Data structures
            </Card>
        );
        const button = screen.getByRole('button', { name: 'Data structures' });

        expect(button).toHaveAttribute('aria-labelledby', 'course');
        expect(document.getElementById('course')).toContainElement(button);
    });

    it('puts the action first in the tab order', () => {
        render(
            <Card onClick={jest.fn()} ariaLabel="Open course">
                <Button>Enrol</Button>
            </Card>
        );
        const [action, nested] = screen.getAllByRole('button');

        expect(action).toHaveAccessibleName('Open course');
        action.focus();
        expect(action).toHaveFocus();
        nested.focus();
        expect(nested).toHaveFocus();
    });

    it('does not run the card action for a nested control', () => {
        const handleCard = jest.fn();
        const handleNested = jest.fn();
        render(
            <Card onClick={handleCard} ariaLabel="Open course">
                <Card.Footer>
                    <Button onClick={handleNested}>Enrol</Button>
                </Card.Footer>
            </Card>
        );

        fireEvent.click(screen.getByRole('button', { name: 'Enrol' }));
        expect(handleNested).toHaveBeenCalledTimes(1);
        expect(handleCard).not.toHaveBeenCalled();
    });

    it('lets clicks on text reach the action and clicks on nested controls stay', () => {
        render(
            <Card onClick={jest.fn()} ariaLabel="Open course">
                <Card.Footer>
                    <Button>Enrol</Button>
                </Card.Footer>
            </Card>
        );
        const css = getCss();

        expect(css).toMatch(
            /:where\(\.[\w-]+\)>:where\(:not\(\[data-card-action\]\)\)\{position:relative;pointer-events:none;\}/
        );
        expect(css).toMatch(
            /:where\(\.[\w-]+\):where\(a,button,[^{]*\)\{pointer-events:auto;\}/
        );
    });

    it('shows a ring for the keyboard only and no border on hover or press', () => {
        const { container } = render(<Card onClick={jest.fn()}>Course</Card>);
        const css =
            getCssOf(container.firstChild as HTMLElement) +
            getCssOf(screen.getByRole('button'));

        expect(css).toContain(
            ':focus-visible{outline:3pxsolidvar(--border-subtle-brand-default,#61a8ff)'
        );
        expect(css).not.toContain('outline-offset');
        expect(css).toContain('outline:none');
        expect(css).not.toMatch(/:focus(?!-visible)/);
        expect(css).not.toMatch(/:(hover|active)[^{]*\{[^}]*(border|outline)/);
    });

    it('forwards the ref, class name, style and DOM props to the root', () => {
        const ref = React.createRef<HTMLDivElement>();
        render(
            <Card
                ref={ref}
                data-testid="card"
                className="custom"
                style={{ width: 200 }}
                onClick={jest.fn()}
            >
                Content
            </Card>
        );
        const card = screen.getByTestId('card');

        expect(ref.current).toBe(card);
        expect(card).toHaveClass('custom');
        expect(card).toHaveStyle('width: 200px');
    });

    it('renders without children', () => {
        render(<Card data-testid="card" />);
        expect(screen.getByTestId('card')).toBeEmptyDOMElement();
    });

    it('renders on the server', () => {
        const html = renderToString(
            <Card href="/courses">
                <Card.Header>Courses</Card.Header>
            </Card>
        );
        expect(html).toContain('href="/courses"');
        expect(html).toContain('Courses');
    });
});
