import '@testing-library/jest-dom';

import { createEvent, fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import Breadcrumb from '.';
import { getHiddenRange } from './utils';

const items = [
    { label: 'Home', href: '#home', icon: 'home' as const },
    { label: 'Projects', href: '#projects' },
    { label: 'Web', href: '#web' },
    { label: 'React', href: '#react' },
    { label: 'Task', href: '#task' },
];
const getTexts = () =>
    screen.getAllByRole('listitem').map((item) => item.textContent);

describe('Breadcrumb', () => {
    let consoleError: jest.SpyInstance;

    beforeEach(() => {
        consoleError = jest.spyOn(console, 'error');
    });

    afterEach(() => {
        expect(consoleError).not.toHaveBeenCalled();
        consoleError.mockRestore();
    });

    it('renders links in a named navigation list', () => {
        const { container } = render(<Breadcrumb items={items} />);
        expect(
            screen.getByRole('navigation', { name: 'Breadcrumb' })
        ).toBeInTheDocument();
        expect(screen.getByRole('list').tagName).toBe('OL');
        expect(screen.getAllByRole('link')).toHaveLength(4);
        expect(screen.getByRole('link', { name: 'Projects' })).toHaveAttribute(
            'href',
            '#projects'
        );
        expect(
            container.querySelectorAll('.grauity-icon-chevron-right')
        ).toHaveLength(4);
        expect(
            container.querySelector('.grauity-icon-home')
        ).toBeInTheDocument();
    });

    it('marks the last item as the current page and not as a link', () => {
        const { container } = render(<Breadcrumb items={items} />);
        const current = container.querySelectorAll('[aria-current]');
        expect(current).toHaveLength(1);
        expect(current[0]).toHaveAttribute('aria-current', 'page');
        expect(current[0]).toHaveTextContent('Task');
        expect(screen.queryByRole('link', { name: 'Task' })).toBeNull();
    });

    it('renders a button for onClick and text without a target', () => {
        const onClick = jest.fn();
        render(
            <Breadcrumb
                items={[
                    { label: 'Back', onClick },
                    { label: 'Section' },
                    { label: 'Page' },
                ]}
            />
        );
        const button = screen.getByRole('button', { name: 'Back' });
        expect(button).toHaveAttribute('type', 'button');
        fireEvent.click(button);
        expect(onClick).toHaveBeenCalledTimes(1);
        expect(screen.queryByRole('link')).toBeNull();
        expect(screen.getByText('Section')).not.toHaveAttribute('aria-current');
    });

    it('calls onClick of a link, which can stop the navigation', () => {
        const onClick = jest.fn((event) => event.preventDefault());
        render(
            <Breadcrumb
                items={[
                    { label: 'Home', href: '/', onClick },
                    { label: 'Page' },
                ]}
            />
        );
        const link = screen.getByRole('link', { name: 'Home' });
        const event = createEvent.click(link);
        fireEvent(link, event);
        expect(onClick).toHaveBeenCalledTimes(1);
        expect(event.defaultPrevented).toBe(true);
    });

    it('collapses the middle items and shows them again', () => {
        render(<Breadcrumb items={items} maxItems={3} />);
        expect(getTexts()).toEqual(['Home', '', 'React', 'Task']);
        fireEvent.click(
            screen.getByRole('button', { name: 'Show 2 more pages' })
        );
        expect(getTexts()).toEqual([
            'Home',
            'Projects',
            'Web',
            'React',
            'Task',
        ]);
        expect(screen.queryByRole('button')).toBeNull();
        expect(screen.getByRole('link', { name: 'Projects' })).toHaveFocus();
    });

    it('does not take focus on mount', () => {
        render(<Breadcrumb items={items} />);
        expect(document.body).toHaveFocus();
    });

    it.each([
        [5, undefined, null],
        [5, 5, null],
        [3, 9, null],
        [5, 3, { start: 1, end: 3 }],
        [5, 2, { start: 1, end: 4 }],
        [5, 0, { start: 1, end: 4 }],
        [0, 2, null],
    ])('for %p items and maxItems %p hides %p', (count, maxItems, range) => {
        expect(getHiddenRange(count, maxItems)).toEqual(range);
    });

    it('uses renderLink for links', () => {
        const renderLink = jest.fn(({ children, ...linkProps }) => (
            <a {...linkProps} data-router="true">
                {children}
            </a>
        ));
        render(<Breadcrumb items={items} renderLink={renderLink} />);
        expect(renderLink).toHaveBeenCalledTimes(4);
        const link = screen.getByRole('link', { name: 'Web' });
        expect(link).toHaveAttribute('data-router', 'true');
        expect(link).toHaveClass('ns-breadcrumb-link');
    });

    it('forwards the ref and DOM props', () => {
        const ref = React.createRef<HTMLElement>();
        render(
            <Breadcrumb
                ref={ref}
                items={items}
                ariaLabel="Path"
                className="custom"
                style={{ marginTop: 4 }}
                data-testid="nav"
            />
        );
        expect(ref.current).toBe(screen.getByTestId('nav'));
        expect(ref.current).toHaveClass('custom');
        expect(ref.current).toHaveStyle({ marginTop: '4px' });
        expect(ref.current).toHaveAccessibleName('Path');
    });

    it.each([[[]], [undefined]])('renders with items %p', (empty) => {
        render(<Breadcrumb items={empty} maxItems={2} />);
        expect(screen.getByRole('navigation')).toBeInTheDocument();
        expect(screen.queryByRole('listitem')).toBeNull();
    });

    describe('back variant', () => {
        it('shows only a link to the page above', () => {
            const { container } = render(
                <Breadcrumb items={items} variant="back" />
            );
            const link = screen.getByRole('link');
            expect(link).toHaveTextContent('React');
            expect(link).toHaveAttribute('href', '#react');
            expect(
                container.querySelector('.grauity-icon-chevron-left')
            ).toBeInTheDocument();
            expect(screen.queryByText('Task')).toBeNull();
            expect(screen.queryByRole('list')).toBeNull();
        });

        it('uses the only item when there is no page above', () => {
            const onClick = jest.fn();
            render(
                <Breadcrumb
                    items={[{ label: 'Back', onClick }]}
                    variant="back"
                />
            );
            fireEvent.click(screen.getByRole('button', { name: 'Back' }));
            expect(onClick).toHaveBeenCalledTimes(1);
        });

        it('renders without items', () => {
            render(<Breadcrumb items={[]} variant="back" />);
            expect(screen.getByRole('navigation')).toBeEmptyDOMElement();
        });
    });

    it('renders on the server', () => {
        expect(renderToString(<Breadcrumb items={items} />)).toContain(
            'href="#projects"'
        );
    });
});
