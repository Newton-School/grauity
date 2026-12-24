import '@testing-library/jest-dom';

import { act, fireEvent, render, screen, within } from '@testing-library/react';
import React, { useEffect, useState } from 'react';
import { renderToString } from 'react-dom/server';

import FilterBar from '.';
import { FilterBarProps } from './types';

const activeFilters = [
    { id: 'project', label: 'Web' },
    { id: 'status', label: 'Active' },
    { id: 'owner', label: 'Ada' },
];
const getRemove = (name: string) =>
    screen.getByRole('button', { name: `Remove ${name}` });
const getRoot = () => screen.getByRole('group', { name: 'Filters' });

const StatefulFilterBar = (props: FilterBarProps) => {
    const [filters, setFilters] = useState(activeFilters);
    return (
        <FilterBar
            {...props}
            activeFilters={filters}
            onRemoveFilter={(id) =>
                setFilters(filters.filter((filter) => filter.id !== id))
            }
            onClearAll={() => setFilters([])}
        />
    );
};

const listeners = new Set<() => void>();
let isMobile = false;
const setViewport = (nextIsMobile: boolean) => {
    isMobile = nextIsMobile;
    listeners.forEach((listener) => listener());
};

describe('FilterBar', () => {
    let consoleError: jest.SpyInstance;

    beforeEach(() => {
        isMobile = false;
        window.matchMedia = jest.fn(() => ({
            get matches() {
                return isMobile;
            },
            addEventListener: (_: string, listener: () => void) =>
                listeners.add(listener),
            removeEventListener: (_: string, listener: () => void) =>
                listeners.delete(listener),
        })) as any;
        consoleError = jest.spyOn(console, 'error');
    });

    afterEach(() => {
        expect(consoleError).not.toHaveBeenCalled();
        consoleError.mockRestore();
        delete window.matchMedia;
    });

    it('renders search and filters without active filters', () => {
        render(
            <FilterBar search={<input aria-label="Search" />}>
                <select aria-label="Project" />
            </FilterBar>
        );
        expect(getRoot()).toContainElement(screen.getByLabelText('Search'));
        expect(getRoot()).toContainElement(screen.getByLabelText('Project'));
        expect(screen.queryByRole('list')).toBeNull();
        expect(screen.queryByRole('button')).toBeNull();
        expect(screen.getByRole('status')).toBeEmptyDOMElement();
    });

    it('shows and announces the count of active filters', () => {
        const { rerender } = render(
            <FilterBar activeFilters={activeFilters} />
        );
        expect(screen.getByRole('status')).toHaveTextContent(
            '3 filters applied'
        );
        expect(
            within(
                screen.getByRole('list', { name: 'Applied filters' })
            ).getAllByRole('listitem')
        ).toHaveLength(3);
        rerender(<FilterBar activeFilters={activeFilters.slice(0, 1)} />);
        expect(screen.getByRole('status')).toHaveTextContent(
            '1 filter applied'
        );
    });

    it('has remove and clear buttons only with their callbacks', () => {
        const { rerender } = render(
            <FilterBar activeFilters={activeFilters} />
        );
        expect(screen.queryByRole('button')).toBeNull();
        rerender(
            <FilterBar
                activeFilters={activeFilters}
                onRemoveFilter={jest.fn()}
                onClearAll={jest.fn()}
            />
        );
        expect(screen.getAllByRole('button')).toHaveLength(4);
    });

    it('calls onRemoveFilter and onClearAll once', () => {
        const onRemoveFilter = jest.fn();
        const onClearAll = jest.fn();
        render(
            <FilterBar
                activeFilters={activeFilters}
                onRemoveFilter={onRemoveFilter}
                onClearAll={onClearAll}
            />
        );
        fireEvent.click(getRemove('Active'));
        fireEvent.click(screen.getByRole('button', { name: 'Clear all' }));
        expect(onRemoveFilter.mock.calls).toEqual([['status']]);
        expect(onClearAll).toHaveBeenCalledTimes(1);
    });

    it('moves focus to the next chip, then the last, then the bar', () => {
        render(<StatefulFilterBar />);
        fireEvent.click(getRemove('Active'));
        expect(getRemove('Ada')).toHaveFocus();
        fireEvent.click(getRemove('Ada'));
        expect(getRemove('Web')).toHaveFocus();
        fireEvent.click(getRemove('Web'));
        expect(getRoot()).toHaveFocus();
    });

    it('moves focus to the bar after clear all', () => {
        render(<StatefulFilterBar />);
        fireEvent.click(screen.getByRole('button', { name: 'Clear all' }));
        expect(screen.queryByRole('list')).toBeNull();
        expect(getRoot()).toHaveFocus();
    });

    it('does not move focus when the parent changes the filters', () => {
        const { rerender } = render(
            <FilterBar activeFilters={activeFilters} />
        );
        rerender(<FilterBar activeFilters={[]} />);
        expect(document.body).toHaveFocus();
    });

    describe('on mobile', () => {
        beforeEach(() => {
            isMobile = true;
        });

        const openSheet = () =>
            fireEvent.click(
                screen.getByRole('button', { name: 'Filters (3)' })
            );

        it('puts the filters in a bottom sheet', () => {
            render(
                <StatefulFilterBar search={<input aria-label="Search" />}>
                    <select aria-label="Project" />
                </StatefulFilterBar>
            );
            const button = screen.getByRole('button', { name: 'Filters (3)' });
            expect(button).toHaveAttribute('aria-haspopup', 'dialog');
            expect(button).toHaveAttribute('aria-expanded', 'false');
            expect(screen.getByLabelText('Search')).toBeInTheDocument();
            expect(screen.queryByLabelText('Project')).toBeNull();

            openSheet();
            const dialog = screen.getByRole('dialog', { name: 'Filters' });
            expect(button).toHaveAttribute('aria-expanded', 'true');
            expect(
                within(dialog).getByLabelText('Project')
            ).toBeInTheDocument();

            fireEvent.click(
                within(dialog).getByRole('button', { name: 'Show results' })
            );
            expect(screen.queryByRole('dialog')).toBeNull();
        });

        it('clears all in the sheet and keeps the sheet open', () => {
            render(
                <StatefulFilterBar>
                    <select aria-label="Project" />
                </StatefulFilterBar>
            );
            openSheet();
            const dialog = screen.getByRole('dialog');
            fireEvent.click(
                within(dialog).getByRole('button', { name: 'Clear all' })
            );
            expect(screen.getByRole('dialog')).toBeInTheDocument();
            expect(getRoot()).not.toHaveFocus();
        });

        it('closes the sheet with Escape', () => {
            render(
                <StatefulFilterBar>
                    <select aria-label="Project" />
                </StatefulFilterBar>
            );
            openSheet();
            fireEvent.keyDown(document.activeElement, { key: 'Escape' });
            expect(screen.queryByRole('dialog')).toBeNull();
        });

        it('keeps filters that the app does not control', () => {
            const onUnmount = jest.fn();
            const Probe = () => {
                useEffect(
                    () => () => {
                        onUnmount();
                    },
                    []
                );
                return <hr />;
            };
            const { unmount } = render(
                <StatefulFilterBar>
                    <input aria-label="Project" defaultValue="" />
                    <Probe />
                </StatefulFilterBar>
            );
            openSheet();
            fireEvent.change(screen.getByLabelText('Project'), {
                target: { value: 'Web' },
            });
            fireEvent.click(screen.getByRole('button', { name: 'Close' }));
            expect(screen.queryByLabelText('Project')).toBeNull();
            openSheet();
            expect(
                within(screen.getByRole('dialog')).getByLabelText('Project')
            ).toHaveValue('Web');
            expect(onUnmount).not.toHaveBeenCalled();
            unmount();
            expect(onUnmount).toHaveBeenCalledTimes(1);
            expect(screen.queryByLabelText('Project')).toBeNull();
        });

        it('shows no button without filter controls', () => {
            render(<FilterBar search={<input aria-label="Search" />} />);
            expect(screen.queryByRole('button')).toBeNull();
        });

        it('closes the sheet when the screen gets wide', () => {
            render(
                <StatefulFilterBar>
                    <select aria-label="Project" />
                </StatefulFilterBar>
            );
            openSheet();
            act(() => setViewport(false));
            expect(screen.queryByRole('dialog')).toBeNull();
            expect(screen.getByLabelText('Project')).toBeInTheDocument();
            act(() => setViewport(true));
            expect(screen.queryByRole('dialog')).toBeNull();
        });
    });

    it('forwards the ref and DOM props', () => {
        const ref = React.createRef<HTMLDivElement>();
        render(
            <FilterBar
                ref={ref}
                label="Report filters"
                className="custom"
                style={{ marginTop: 4 }}
                data-testid="bar"
            />
        );
        expect(ref.current).toBe(screen.getByTestId('bar'));
        expect(ref.current).toHaveClass('custom');
        expect(ref.current).toHaveStyle({ marginTop: '4px' });
        expect(ref.current).toHaveAccessibleName('Report filters');
    });

    it('removes its media listener on unmount', () => {
        const { unmount } = render(<FilterBar />);
        expect(listeners.size).toBe(1);
        unmount();
        expect(listeners.size).toBe(0);
    });

    it('renders on the server', () => {
        const html = renderToString(
            <FilterBar activeFilters={activeFilters}>
                <span>Project</span>
            </FilterBar>
        );
        expect(html).toContain('3 filters applied');
        expect(html).toContain('Project');
    });
});
