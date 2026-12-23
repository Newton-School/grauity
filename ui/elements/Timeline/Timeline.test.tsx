import '@testing-library/jest-dom';

import { fireEvent, render, screen, within } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import Timeline from '.';
import { TimelineItemData } from './types';

const items: TimelineItemData[] = [
    {
        id: 'applied',
        title: 'Application sent',
        description: 'Your profile went to the hiring team.',
        timestamp: '12 Mar, 10:30 AM',
        dateTime: '2026-03-12T10:30',
        status: 'completed',
    },
    { id: 'test', title: 'Online test', status: 'failed' },
    { id: 'interview', title: 'Interview', status: 'current' },
    { id: 'offer', title: 'Offer', status: 'pending' },
];

const styleRules = () =>
    Array.from(document.querySelectorAll('style'))
        .map((style) => style.textContent)
        .join('');

const mockListWidths = (scrollWidth: number, clientWidth: number) => {
    const spies = [
        jest
            .spyOn(HTMLElement.prototype, 'scrollWidth', 'get')
            .mockReturnValue(scrollWidth),
        jest
            .spyOn(HTMLElement.prototype, 'clientWidth', 'get')
            .mockReturnValue(clientWidth),
    ];
    return () => spies.forEach((spy) => spy.mockRestore());
};

describe('Timeline', () => {
    let consoleError: jest.SpyInstance;

    beforeEach(() => {
        consoleError = jest.spyOn(console, 'error');
    });

    afterEach(() => {
        expect(consoleError).not.toHaveBeenCalled();
        consoleError.mockRestore();
    });

    it('renders items as an ordered list with a label', () => {
        render(<Timeline items={items} ariaLabel="Application progress" />);
        const list = screen.getByRole('list', { name: 'Application progress' });

        expect(list.tagName).toBe('OL');
        expect(within(list).getAllByRole('listitem')).toHaveLength(4);
        expect(screen.getByText('Application sent')).toBeInTheDocument();
        expect(
            screen.getByText('Your profile went to the hiring team.')
        ).toBeInTheDocument();
    });

    it('renders the timestamp in a time element', () => {
        render(<Timeline items={items} />);
        const time = screen.getByText('12 Mar, 10:30 AM');

        expect(time.tagName).toBe('TIME');
        expect(time).toHaveAttribute('datetime', '2026-03-12T10:30');
    });

    it('exposes each status as text and as a shape', () => {
        const { container } = render(<Timeline items={items} />);

        ['Completed', 'Failed', 'Current', 'Pending'].forEach((label) => {
            expect(screen.getByText(label)).toBeInTheDocument();
        });
        expect(
            container.querySelector('.grauity-icon-check')
        ).toBeInTheDocument();
        expect(
            container.querySelector('.grauity-icon-close')
        ).toBeInTheDocument();
    });

    it('sets aria-current="step" on the current item only', () => {
        render(<Timeline items={items} />);
        const [applied, test, interview, offer] =
            screen.getAllByRole('listitem');

        expect(interview).toHaveAttribute('aria-current', 'step');
        [applied, test, offer].forEach((item) => {
            expect(item).not.toHaveAttribute('aria-current');
        });
    });

    it('uses a custom status label', () => {
        render(
            <Timeline
                items={[
                    {
                        title: 'Review',
                        status: 'failed',
                        statusLabel: 'Denied',
                    },
                ]}
            />
        );

        expect(screen.getByText('Denied')).toBeInTheDocument();
        expect(screen.queryByText('Failed')).not.toBeInTheDocument();
    });

    it('renders a dot, an icon and a custom marker', () => {
        const { container } = render(
            <Timeline
                items={[
                    { title: 'Dot' },
                    { title: 'Icon', icon: 'bell' },
                    {
                        title: 'Avatar',
                        marker: <img src="a.png" alt="Asha Rao" />,
                    },
                ]}
            />
        );
        const [dot, icon] = screen.getAllByRole('listitem');

        expect(within(dot).queryByTestId('testid-icon')).toBeNull();
        expect(icon.querySelector('.grauity-icon-bell')).toBeInTheDocument();
        expect(screen.getByAltText('Asha Rao')).toBeInTheDocument();
        expect(container.querySelectorAll('.grauity-icon')).toHaveLength(1);
    });

    it('prefers a custom icon over the status icon', () => {
        const { container } = render(
            <Timeline
                items={[{ title: 'A', status: 'completed', icon: 'star' }]}
            />
        );

        expect(
            container.querySelector('.grauity-icon-star')
        ).toBeInTheDocument();
        expect(container.querySelector('.grauity-icon-check')).toBeNull();
    });

    it('renders free content', () => {
        render(
            <Timeline
                items={[{ title: 'Comment', content: <p>Looks good</p> }]}
            />
        );

        expect(screen.getByText('Looks good')).toBeInTheDocument();
    });

    it('supports composable children', () => {
        const ref = React.createRef<HTMLLIElement>();
        render(
            <Timeline ariaLabel="Activity">
                <Timeline.Item
                    ref={ref}
                    title="Created"
                    status="completed"
                    className="first"
                    data-testid="created"
                />
                {false}
                {[1, 2].map((id) => (
                    <Timeline.Item key={id} title={`Comment ${id}`}>
                        <button type="button">Reply {id}</button>
                    </Timeline.Item>
                ))}
            </Timeline>
        );

        expect(screen.getAllByRole('listitem')).toHaveLength(3);
        expect(screen.getByTestId('created')).toHaveClass('first');
        expect(ref.current?.tagName).toBe('LI');
        expect(
            screen.getByRole('button', { name: 'Reply 2' })
        ).toBeInTheDocument();
    });

    it('renders items before children when both exist', () => {
        render(
            <Timeline items={[{ title: 'From items' }]}>
                <Timeline.Item title="From children" />
            </Timeline>
        );
        const [first, second] = screen.getAllByRole('listitem');

        expect(first).toHaveTextContent('From items');
        expect(second).toHaveTextContent('From children');
    });

    it('calls the onClick of an item once', () => {
        const onClick = jest.fn();
        render(<Timeline items={[{ title: 'Open', onClick }]} />);

        fireEvent.click(screen.getByText('Open'));
        expect(onClick).toHaveBeenCalledTimes(1);
    });

    it('limits the visible items and toggles the rest', () => {
        render(<Timeline items={items} maxVisibleItems={2} />);
        const button = screen.getByRole('button', { name: 'Show more (2)' });

        expect(screen.getAllByRole('listitem')).toHaveLength(2);
        expect(button).toHaveAttribute('aria-expanded', 'false');
        expect(button).toHaveAttribute(
            'aria-controls',
            screen.getByRole('list').id
        );

        fireEvent.click(button);
        expect(screen.getAllByRole('listitem')).toHaveLength(4);
        expect(button).toHaveAttribute('aria-expanded', 'true');
        expect(button).toHaveTextContent('Show less');

        fireEvent.click(button);
        expect(screen.getAllByRole('listitem')).toHaveLength(2);
    });

    it('limits composable children and uses custom labels', () => {
        render(
            <Timeline
                maxVisibleItems={1}
                showMoreLabel="View older"
                showLessLabel="Hide older"
            >
                <Timeline.Item title="One" />
                <Timeline.Item title="Two" />
            </Timeline>
        );

        fireEvent.click(screen.getByRole('button', { name: 'View older (1)' }));
        expect(screen.getByText('Two')).toBeInTheDocument();
        expect(
            screen.getByRole('button', { name: 'Hide older' })
        ).toBeInTheDocument();
    });

    it.each([0, 4, 10, undefined, null])(
        'shows every item when maxVisibleItems is %s',
        (maxVisibleItems) => {
            render(
                <Timeline items={items} maxVisibleItems={maxVisibleItems} />
            );

            expect(screen.getAllByRole('listitem')).toHaveLength(4);
            expect(screen.queryByRole('button')).toBeNull();
        }
    );

    it('shows a skeleton and hides the items while it loads', () => {
        const { container, rerender } = render(
            <Timeline items={items} maxVisibleItems={1} isLoading />
        );

        expect(container.firstChild).toHaveAttribute('aria-busy', 'true');
        expect(screen.getByText('Loading')).toBeInTheDocument();
        expect(screen.queryByText('Application sent')).toBeNull();
        expect(screen.queryByRole('button')).toBeNull();

        rerender(<Timeline items={items} />);
        expect(container.firstChild).not.toHaveAttribute('aria-busy');
        expect(screen.getByText('Application sent')).toBeInTheDocument();
    });

    it.each([[[]], [undefined], [null]])(
        'renders nothing when items is %p',
        (emptyItems) => {
            const { container } = render(<Timeline items={emptyItems} />);
            expect(container).toBeEmptyDOMElement();
        }
    );

    it('spreads DOM props and forwards the ref to the root', () => {
        const ref = React.createRef<HTMLDivElement>();
        render(
            <Timeline
                ref={ref}
                items={items}
                className="custom"
                style={{ marginTop: 8 }}
                data-testid="root"
            />
        );
        const root = screen.getByTestId('root');

        expect(ref.current).toBe(root);
        expect(root).toHaveClass('custom');
        expect(root).toHaveStyle({ marginTop: '8px' });
    });

    it('is not a tab stop when it does not overflow', () => {
        render(<Timeline items={items} orientation="horizontal" />);
        expect(screen.getByRole('list')).not.toHaveAttribute('tabindex');
    });

    it('is a tab stop only while the horizontal list overflows', () => {
        const restore = mockListWidths(900, 300);
        const { rerender, unmount } = render(
            <Timeline items={items} orientation="horizontal" />
        );
        const list = screen.getByRole('list');
        expect(list).toHaveAttribute('tabindex', '0');

        rerender(<Timeline items={items} orientation="vertical" />);
        expect(list).not.toHaveAttribute('tabindex');
        rerender(<Timeline items={items} orientation="horizontal" />);
        expect(list).toHaveAttribute('tabindex', '0');

        restore();
        fireEvent(window, new Event('resize'));
        expect(list).not.toHaveAttribute('tabindex');

        const remove = jest.spyOn(window, 'removeEventListener');
        unmount();
        expect(remove).toHaveBeenCalledWith('resize', expect.any(Function));
        remove.mockRestore();
    });

    it('applies alternate alignment only above the mobile breakpoint', () => {
        render(<Timeline items={items} align="alternate" />);
        expect(styleRules()).toMatch(
            /@media only screen and \(min-width:\s?601px\)[^@]*nth-child\(odd\)/
        );
    });

    it.each(['left', 'right', 'alternate'] as const)(
        'renders every item with align %s and size small',
        (align) => {
            render(<Timeline items={items} align={align} size="small" />);
            expect(screen.getAllByRole('listitem')).toHaveLength(4);
        }
    );

    it('renders long text and falsy values', () => {
        const longTitle = 'word '.repeat(200).trim();
        render(
            <Timeline
                items={[
                    { title: longTitle },
                    { title: null, description: undefined, timestamp: '' },
                ]}
            />
        );

        expect(screen.getByText(longTitle)).toBeInTheDocument();
        expect(screen.getAllByRole('listitem')).toHaveLength(2);
    });

    it('renders on the server', () => {
        const html = renderToString(
            <Timeline
                items={items}
                orientation="horizontal"
                maxVisibleItems={2}
            />
        );

        expect(html).toContain('Application sent');
        expect(html).toContain('Show more');
    });
});
