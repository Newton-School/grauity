import '@testing-library/jest-dom';

import { act, fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import { getLineStyles } from '../ChoiceCardGroup/testUtils';
import SidebarNav from '.';
import { SidebarNavGroup } from './types';
import { hasActiveItem } from './utils';

const groups: SidebarNavGroup[] = [
    {
        id: 'work',
        label: 'Work',
        items: [
            { id: 'home', label: 'Home', icon: 'home', href: '#home' },
            {
                id: 'projects',
                label: 'Projects',
                icon: 'book',
                items: [
                    { id: 'web', label: 'Web', href: '#web' },
                    {
                        id: 'mobile',
                        label: 'Mobile',
                        items: [
                            { id: 'trees', label: 'Trees', href: '#trees' },
                        ],
                    },
                ],
            },
        ],
    },
    {
        id: 'team',
        items: [
            { id: 'inbox', label: 'Inbox', href: '#inbox', badge: 3 },
            {
                id: 'archive',
                label: 'Archive',
                href: '#archive',
                isDisabled: true,
            },
        ],
    },
];
const getLink = (name: string) => screen.getByRole('link', { name });
const queryLink = (name: string) => screen.queryByRole('link', { name });
const getButton = (name: string) => screen.getByRole('button', { name });

describe('SidebarNav', () => {
    let consoleError: jest.SpyInstance;

    beforeEach(() => {
        consoleError = jest.spyOn(console, 'error');
    });

    afterEach(() => {
        expect(consoleError).not.toHaveBeenCalled();
        consoleError.mockRestore();
    });

    it('renders named groups of links', () => {
        const { container } = render(<SidebarNav groups={groups} />);
        expect(
            screen.getByRole('navigation', { name: 'Main' })
        ).toBeInTheDocument();
        expect(screen.getByRole('list', { name: 'Work' })).toBeInTheDocument();
        expect(screen.getAllByRole('list')).toHaveLength(2);
        expect(getLink('Home')).toHaveAttribute('href', '#home');
        expect(getLink('Inbox 3')).toBeInTheDocument();
        expect(
            container.querySelector('.grauity-icon-home')
        ).toBeInTheDocument();
        expect(container.querySelector('[aria-current]')).toBeNull();
    });

    it('marks one active item', () => {
        const { container, rerender } = render(
            <SidebarNav groups={groups} activeItemId="home" />
        );
        expect(getLink('Home')).toHaveAttribute('aria-current', 'page');

        rerender(<SidebarNav groups={groups} activeItemId="inbox" />);
        const current = container.querySelectorAll('[aria-current]');
        expect(current).toHaveLength(1);
        expect(current[0]).toBe(getLink('Inbox 3'));
    });

    it('opens and closes nested items', () => {
        render(<SidebarNav groups={groups} />);
        const projects = getButton('Projects');
        expect(projects).toHaveAttribute('aria-expanded', 'false');
        expect(projects).not.toHaveAttribute('aria-controls');
        expect(queryLink('Web')).toBeNull();

        fireEvent.click(projects);
        expect(projects).toHaveAttribute('aria-expanded', 'true');
        expect(
            document.getElementById(projects.getAttribute('aria-controls'))
        ).toContainElement(getLink('Web'));

        fireEvent.click(getButton('Mobile'));
        expect(getLink('Trees')).toBeInTheDocument();
        fireEvent.click(projects);
        expect(queryLink('Web')).toBeNull();
    });

    it('opens the parents of the active item, also after a change', () => {
        const { rerender } = render(
            <SidebarNav groups={groups} activeItemId="home" />
        );
        expect(queryLink('Trees')).toBeNull();
        rerender(<SidebarNav groups={groups} activeItemId="trees" />);
        expect(getLink('Trees')).toHaveAttribute('aria-current', 'page');
    });

    it('tints a closed parent of the active item', () => {
        render(<SidebarNav groups={groups} activeItemId="web" />);
        const projects = getButton('Projects');
        expect(projects.closest('[data-active]')).toBeNull();
        fireEvent.click(projects);
        expect(projects).toHaveAttribute('aria-expanded', 'false');
        expect(projects.closest('[data-active]')).toBeInTheDocument();
    });

    it('does not change a border, outline or shadow when active', () => {
        const { rerender } = render(<SidebarNav groups={groups} />);
        const before = getLineStyles(getLink('Home'));
        rerender(<SidebarNav groups={groups} activeItemId="home" />);
        expect(getLineStyles(getLink('Home'))).toEqual(before);
        expect(getLink('Home').closest('[data-active]')).toBeInTheDocument();
    });

    it('disables links and buttons', () => {
        const onClick = jest.fn();
        const items = [
            { id: 'a', label: 'A', href: '#a', onClick, isDisabled: true },
            { id: 'b', label: 'B', onClick, isDisabled: true },
        ];
        render(<SidebarNav groups={[{ id: 'g', items }]} />);
        expect(getLink('A')).toHaveAttribute('aria-disabled', 'true');
        expect(getLink('A')).not.toHaveAttribute('href');
        expect(getButton('B')).toBeDisabled();
        fireEvent.click(getLink('A'));
        fireEvent.click(getButton('B'));
        expect(onClick).not.toHaveBeenCalled();
    });

    it('calls onClick once for a link, a button and a parent', () => {
        const link = jest.fn();
        const button = jest.fn();
        const parent = jest.fn();
        render(
            <SidebarNav
                groups={[
                    {
                        id: 'g',
                        items: [
                            { id: 'a', label: 'A', href: '#a', onClick: link },
                            { id: 'b', label: 'B', onClick: button },
                            {
                                id: 'c',
                                label: 'C',
                                onClick: parent,
                                items: [{ id: 'd', label: 'D', href: '#d' }],
                            },
                        ],
                    },
                ]}
            />
        );
        fireEvent.click(getLink('A'));
        fireEvent.click(getButton('B'));
        fireEvent.click(getButton('C'));
        expect(link).toHaveBeenCalledTimes(1);
        expect(button).toHaveBeenCalledTimes(1);
        expect(parent).toHaveBeenCalledTimes(1);
        expect(getButton('B')).not.toHaveAttribute('aria-expanded');
    });

    it('uses renderLink for links', () => {
        render(
            <SidebarNav
                groups={groups}
                activeItemId="home"
                renderLink={({ children, ...linkProps }) => (
                    <a {...linkProps} data-router="true">
                        {children}
                    </a>
                )}
            />
        );
        expect(getLink('Home')).toHaveAttribute('data-router', 'true');
        expect(getLink('Home')).toHaveAttribute('aria-current', 'page');
        expect(getLink('Home')).toHaveClass('ns-sidebar-nav-link');
    });

    it('keeps names and nested items when it is collapsed', () => {
        const { container } = render(
            <SidebarNav groups={groups} isCollapsed activeItemId="web" />
        );
        expect(getLink('Home')).toBeInTheDocument();
        expect(getLink('Inbox 3')).toBeInTheDocument();
        expect(getLink('Web')).toHaveAttribute('aria-current', 'page');
        expect(getLink('Web')).toHaveTextContent('W');
        expect(screen.getByRole('list', { name: 'Work' })).toBeInTheDocument();
        expect(screen.queryByText('Work')).toBeNull();
        expect(
            container.querySelector('.grauity-icon-chevron-right')
        ).toBeNull();
        fireEvent.click(getButton('Projects'));
        expect(queryLink('Web')).toBeNull();
    });

    it('shows a tooltip only when it is collapsed', async () => {
        const { rerender } = render(<SidebarNav groups={groups} />);
        fireEvent.mouseEnter(getLink('Home').parentElement);
        expect(screen.queryByRole('tooltip')).toBeNull();
        fireEvent.mouseLeave(getLink('Home').parentElement);

        rerender(<SidebarNav groups={groups} isCollapsed />);
        await act(async () => {
            fireEvent.mouseEnter(getLink('Home').parentElement);
        });
        expect(screen.getByRole('tooltip')).toHaveTextContent('Home');
        fireEvent.mouseLeave(getLink('Home').parentElement);
        expect(screen.queryByRole('tooltip')).toBeNull();
    });

    it('keeps open groups when it collapses and expands', () => {
        const { rerender } = render(<SidebarNav groups={groups} />);
        fireEvent.click(getButton('Projects'));
        rerender(<SidebarNav groups={groups} isCollapsed />);
        expect(getLink('Web')).toBeInTheDocument();
        rerender(<SidebarNav groups={groups} />);
        expect(getButton('Projects')).toHaveAttribute('aria-expanded', 'true');
    });

    it('shows a badge of 0 but not an empty badge', () => {
        render(
            <SidebarNav
                groups={[
                    {
                        id: 'g',
                        items: [
                            { id: 'a', label: 'A', href: '#a', badge: 0 },
                            { id: 'b', label: 'B', href: '#b', badge: '' },
                        ],
                    },
                ]}
            />
        );
        expect(getLink('A 0')).toBeInTheDocument();
        expect(getLink('B')).toBeInTheDocument();
    });

    describe('an item with a page and nested items', () => {
        const getGroups = (item = {}): SidebarNavGroup[] => [
            {
                id: 'docs',
                items: [
                    {
                        id: 'guides',
                        label: 'Guides',
                        icon: 'book',
                        href: '#guides',
                        items: [
                            { id: 'start', label: 'Start', href: '#start' },
                        ],
                        ...item,
                    },
                ],
            },
        ];

        it('has a link and a separate toggle', () => {
            const onClick = jest.fn();
            render(<SidebarNav groups={getGroups({ onClick })} />);
            const toggle = getButton('Guides');
            expect(getLink('Guides')).toHaveAttribute('href', '#guides');
            expect(getLink('Guides')).not.toContainElement(toggle);
            expect(toggle).toHaveAttribute('aria-expanded', 'false');
            expect(queryLink('Start')).toBeNull();

            fireEvent.click(toggle);
            expect(onClick).not.toHaveBeenCalled();
            expect(toggle).toHaveAttribute('aria-expanded', 'true');
            expect(toggle).toHaveAttribute(
                'aria-controls',
                getLink('Start').closest('ul').id
            );

            fireEvent.click(getLink('Guides'));
            expect(onClick).toHaveBeenCalledTimes(1);
            expect(toggle).toHaveAttribute('aria-expanded', 'true');

            fireEvent.click(toggle);
            expect(queryLink('Start')).toBeNull();
        });

        it.each(['guides', 'start'])('is open when %s is active', (id) => {
            render(<SidebarNav groups={getGroups()} activeItemId={id} />);
            expect(getButton('Guides')).toHaveAttribute(
                'aria-expanded',
                'true'
            );
            expect(
                document.querySelectorAll('[aria-current="page"]')
            ).toHaveLength(1);
            fireEvent.click(getButton('Guides'));
            expect(queryLink('Start')).toBeNull();
        });

        it('has no toggle when the bar is collapsed', () => {
            const { rerender } = render(
                <SidebarNav groups={getGroups()} isCollapsed />
            );
            expect(getLink('Guides')).toHaveAttribute('href', '#guides');
            expect(screen.queryByRole('button')).toBeNull();
            expect(queryLink('Start')).toBeNull();
            rerender(
                <SidebarNav
                    groups={getGroups()}
                    activeItemId="guides"
                    isCollapsed
                />
            );
            expect(getLink('Start')).toBeInTheDocument();
        });

        it('disables the link and the toggle', () => {
            render(<SidebarNav groups={getGroups({ isDisabled: true })} />);
            expect(getLink('Guides')).toHaveAttribute('aria-disabled', 'true');
            expect(getLink('Guides')).not.toHaveAttribute('href');
            expect(getButton('Guides')).toBeDisabled();
        });

        it('uses renderLink for the link and a slot for the toggle', () => {
            render(
                <SidebarNav
                    groups={getGroups()}
                    classNames={{ toggle: 'own-toggle' }}
                    renderLink={({ children, ...props }) => (
                        <a {...props} data-router>
                            {children}
                        </a>
                    )}
                />
            );
            expect(getLink('Guides')).toHaveAttribute('data-router');
            expect(getButton('Guides')).toHaveClass('own-toggle');
            expect(getButton('Guides')).toHaveAttribute(
                'data-slot',
                'sidebar-nav-toggle'
            );
        });
    });

    it('forwards the ref and DOM props', () => {
        const ref = React.createRef<HTMLElement>();
        render(
            <SidebarNav
                ref={ref}
                groups={groups}
                ariaLabel="Project"
                className="custom"
                style={{ marginTop: 4 }}
                data-testid="nav"
            />
        );
        expect(ref.current).toBe(screen.getByTestId('nav'));
        expect(ref.current).toHaveClass('custom');
        expect(ref.current).toHaveStyle({ marginTop: '4px' });
        expect(ref.current).toHaveAccessibleName('Project');
    });

    it.each([[[]], [undefined]])('renders with groups %p', (empty) => {
        render(<SidebarNav groups={empty} />);
        expect(screen.queryByRole('list')).toBeNull();
        expect(screen.getByRole('navigation')).toHaveTextContent(/^$/);
    });

    it('finds an active item at any depth', () => {
        expect(hasActiveItem(groups[0].items, 'trees')).toBe(true);
        expect(hasActiveItem(groups[0].items, 'inbox')).toBe(false);
        expect(hasActiveItem(groups[0].items, undefined)).toBe(false);
        expect(hasActiveItem(undefined, 'inbox')).toBe(false);
    });

    it('renders on the server', () => {
        const html = renderToString(
            <SidebarNav groups={groups} activeItemId="web" />
        );
        expect(html).toContain('href="#web"');
        expect(html).toContain('aria-current="page"');
    });
});
