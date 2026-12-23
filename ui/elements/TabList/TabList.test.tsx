import '@testing-library/jest-dom';

import { act, fireEvent, render, screen } from '@testing-library/react';
import React from 'react';

import Tab from '../Tab';
import { TAB_LIST_VARIANT_ENUM } from './constants';
import TabList from './TabList';

describe('TabList', () => {
    const defaultTabs = [
        <Tab key="tab1">Tab 1</Tab>,
        <Tab key="tab2">Tab 2</Tab>,
        <Tab key="tab3">Tab 3</Tab>,
    ];

    it('renders TabList with Tab components', () => {
        render(<TabList>{defaultTabs}</TabList>);

        expect(screen.getByRole('tablist')).toBeInTheDocument();
        expect(screen.getByText('Tab 1')).toBeInTheDocument();
        expect(screen.getByText('Tab 2')).toBeInTheDocument();
        expect(screen.getByText('Tab 3')).toBeInTheDocument();
    });

    it('renders with correct ARIA attributes', () => {
        render(<TabList ariaLabel="Navigation tabs">{defaultTabs}</TabList>);

        const tablist = screen.getByRole('tablist');
        expect(tablist).toHaveAttribute('aria-label', 'Navigation tabs');
    });

    it('uses default aria-label when not provided', () => {
        render(<TabList>{defaultTabs}</TabList>);

        const tablist = screen.getByRole('tablist');
        expect(tablist).toHaveAttribute('aria-label', 'Tab list');
    });

    it('applies custom className', () => {
        render(<TabList className="custom-tablist">{defaultTabs}</TabList>);

        const tablist = screen.getByRole('tablist');
        expect(tablist).toHaveClass('custom-tablist');
    });

    it('sets the first tab as active by default', () => {
        render(<TabList>{defaultTabs}</TabList>);

        const tabs = screen.getAllByRole('tab');
        expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
        expect(tabs[1]).toHaveAttribute('aria-selected', 'false');
        expect(tabs[2]).toHaveAttribute('aria-selected', 'false');
    });

    it('sets the correct tab as active based on activeIndex prop', () => {
        render(<TabList activeIndex={1}>{defaultTabs}</TabList>);

        const tabs = screen.getAllByRole('tab');
        expect(tabs[0]).toHaveAttribute('aria-selected', 'false');
        expect(tabs[1]).toHaveAttribute('aria-selected', 'true');
        expect(tabs[2]).toHaveAttribute('aria-selected', 'false');
    });

    it('calls onChange when a tab is clicked', () => {
        const handleChange = jest.fn();
        render(<TabList onChange={handleChange}>{defaultTabs}</TabList>);

        const tabs = screen.getAllByRole('tab');
        fireEvent.click(tabs[1]);

        expect(handleChange).toHaveBeenCalledWith(1);
    });

    it('passes variant prop to child Tab components', () => {
        const TabSpy = jest.spyOn(React, 'cloneElement');

        render(
            <TabList variant={TAB_LIST_VARIANT_ENUM.ROUNDED}>
                {defaultTabs}
            </TabList>
        );

        const cloneElementCalls = TabSpy.mock.calls;
        cloneElementCalls.forEach((call) => {
            const [, props] = call;
            expect(props).toHaveProperty(
                'variant',
                TAB_LIST_VARIANT_ENUM.ROUNDED
            );
        });

        TabSpy.mockRestore();
    });

    it('passes size prop to child Tab components', () => {
        const TabSpy = jest.spyOn(React, 'cloneElement');

        render(<TabList size="large">{defaultTabs}</TabList>);

        const cloneElementCalls = TabSpy.mock.calls;
        cloneElementCalls.forEach((call) => {
            const [, props] = call;
            expect(props).toHaveProperty('size', 'large');
        });

        TabSpy.mockRestore();
    });

    it('handles keyboard navigation - ArrowRight', () => {
        render(<TabList>{defaultTabs}</TabList>);

        const tablist = screen.getByRole('tablist');
        const tabs = screen.getAllByRole('tab');

        act(() => tabs[0].focus());
        fireEvent.keyDown(tablist, { key: 'ArrowRight' });

        expect(tabs[1]).toHaveFocus();
    });

    it('handles keyboard navigation - ArrowLeft', () => {
        render(<TabList activeIndex={1}>{defaultTabs}</TabList>);

        const tablist = screen.getByRole('tablist');
        const tabs = screen.getAllByRole('tab');

        act(() => tabs[1].focus());
        fireEvent.keyDown(tablist, { key: 'ArrowLeft' });

        expect(tabs[0]).toHaveFocus();
    });

    it('wraps around when navigating with ArrowRight from last tab', () => {
        render(<TabList activeIndex={2}>{defaultTabs}</TabList>);

        const tablist = screen.getByRole('tablist');
        const tabs = screen.getAllByRole('tab');

        act(() => tabs[2].focus());
        fireEvent.keyDown(tablist, { key: 'ArrowRight' });

        expect(tabs[0]).toHaveFocus();
    });

    it('wraps around when navigating with ArrowLeft from first tab', () => {
        render(<TabList>{defaultTabs}</TabList>);

        const tablist = screen.getByRole('tablist');
        const tabs = screen.getAllByRole('tab');

        act(() => tabs[0].focus());
        fireEvent.keyDown(tablist, { key: 'ArrowLeft' });

        expect(tabs[2]).toHaveFocus();
    });

    it('renders indicator for bordered variant', () => {
        render(
            <TabList variant={TAB_LIST_VARIANT_ENUM.BORDERED}>
                {defaultTabs}
            </TabList>
        );

        expect(
            screen.getByRole('tablist').querySelector('.ns-tab-indicator')
        ).toBeInTheDocument();
    });

    it('does not render indicator for rounded variant', () => {
        render(
            <TabList variant={TAB_LIST_VARIANT_ENUM.ROUNDED}>
                {defaultTabs}
            </TabList>
        );

        expect(
            screen.getByRole('tablist').querySelector('.ns-tab-indicator')
        ).not.toBeInTheDocument();
    });

    it('sets correct tabIndex for active tab', () => {
        render(<TabList activeIndex={1}>{defaultTabs}</TabList>);

        const tabs = screen.getAllByRole('tab');
        expect(tabs[0]).toHaveAttribute('tabIndex', '-1');
        expect(tabs[1]).toHaveAttribute('tabIndex', '0');
        expect(tabs[2]).toHaveAttribute('tabIndex', '-1');
    });

    it('handles empty children gracefully', () => {
        render(<TabList />);

        expect(screen.getByRole('tablist')).toBeInTheDocument();
        expect(screen.queryAllByRole('tab')).toHaveLength(0);
    });

    it('renders tabs with icons', () => {
        const tabsWithIcons = [
            <Tab key="tab1" icon="home">
                Home
            </Tab>,
            <Tab key="tab2" icon="users">
                Profile
            </Tab>,
            <Tab key="tab3" icon="code">
                Settings
            </Tab>,
        ];

        render(<TabList>{tabsWithIcons}</TabList>);

        const tabs = screen.getAllByRole('tab');
        tabs.forEach((tab) => {
            expect(tab.querySelector('i')).toBeTruthy();
        });
    });

    it('renders tabs with subtext', () => {
        const tabsWithSubtext = [
            <Tab key="tab1" subText="Home page">
                Home
            </Tab>,
            <Tab key="tab2" subText="User profile">
                Profile
            </Tab>,
        ];

        render(<TabList>{tabsWithSubtext}</TabList>);

        expect(screen.getByText('Home page')).toBeInTheDocument();
        expect(screen.getByText('User profile')).toBeInTheDocument();
    });

    it('handles disabled tabs', () => {
        const tabsWithDisabled = [
            <Tab key="tab1">Tab 1</Tab>,
            <Tab key="tab2" disabled>
                Disabled Tab
            </Tab>,
            <Tab key="tab3">Tab 3</Tab>,
        ];

        const handleChange = jest.fn();
        render(<TabList onChange={handleChange}>{tabsWithDisabled}</TabList>);

        const tabs = screen.getAllByRole('tab');
        expect(tabs[1]).toBeDisabled();

        fireEvent.click(tabs[1]);
        expect(handleChange).not.toHaveBeenCalled();
    });

    describe('keyboard with disabled tabs', () => {
        const renderTabs = (props = {}) => {
            render(
                <TabList {...props}>
                    <Tab disabled>A</Tab>
                    <Tab>B</Tab>
                    <Tab disabled>C</Tab>
                    <Tab>D</Tab>
                    <Tab disabled>E</Tab>
                </TabList>
            );
            return screen.getAllByRole('tab');
        };

        it('skips disabled tabs with the arrow keys and wraps', () => {
            const [, b, , d] = renderTabs({ activeIndex: 1 });
            act(() => b.focus());
            fireEvent.keyDown(b, { key: 'ArrowRight' });
            expect(d).toHaveFocus();
            fireEvent.keyDown(d, { key: 'ArrowRight' });
            expect(b).toHaveFocus();
            fireEvent.keyDown(b, { key: 'ArrowLeft' });
            expect(d).toHaveFocus();
            fireEvent.keyDown(d, { key: 'ArrowLeft' });
            expect(b).toHaveFocus();
        });

        it('goes to the first and last enabled tab with Home and End', () => {
            const [, b, , d] = renderTabs({ activeIndex: 1 });
            act(() => b.focus());
            expect(fireEvent.keyDown(b, { key: 'End' })).toBe(false);
            expect(d).toHaveFocus();
            expect(fireEvent.keyDown(d, { key: 'Home' })).toBe(false);
            expect(b).toHaveFocus();
        });

        it('gives the tab stop to an enabled tab', () => {
            const tabs = renderTabs({ activeIndex: 0 });
            expect(tabs.map((tab) => tab.tabIndex)).toEqual([
                -1, 0, -1, -1, -1,
            ]);
        });

        it('does nothing when all tabs are disabled', () => {
            const handleChange = jest.fn();
            render(
                <TabList onChange={handleChange}>
                    <Tab disabled>A</Tab>
                    <Tab disabled>B</Tab>
                </TabList>
            );
            const tablist = screen.getByRole('tablist');
            ['ArrowRight', 'ArrowLeft', 'Home', 'End', 'Enter', ' '].forEach(
                (key) => fireEvent.keyDown(tablist, { key })
            );
            expect(handleChange).not.toHaveBeenCalled();
            expect(document.body).toHaveFocus();
        });
    });

    it('moves the tab stop with the focus and gives it back on blur', () => {
        render(<TabList>{defaultTabs}</TabList>);
        const tabs = screen.getAllByRole('tab');
        act(() => tabs[0].focus());
        fireEvent.keyDown(tabs[0], { key: 'End' });
        expect(tabs.map((tab) => tab.tabIndex)).toEqual([-1, -1, 0]);
        act(() => tabs[2].blur());
        expect(tabs.map((tab) => tab.tabIndex)).toEqual([0, -1, -1]);
    });

    it('calls the onClick of the tab first, then onChange', () => {
        const calls: string[] = [];
        render(
            <TabList onChange={(index) => calls.push(`change ${index}`)}>
                <Tab>A</Tab>
                <Tab onClick={() => calls.push('click')}>B</Tab>
            </TabList>
        );
        const tab = screen.getAllByRole('tab')[1];
        fireEvent.click(tab);
        expect(calls).toEqual(['click', 'change 1']);
        act(() => tab.focus());
        fireEvent.keyDown(tab, { key: 'Enter' });
        fireEvent.keyDown(tab, { key: ' ' });
        expect(calls).toEqual([
            'click',
            'change 1',
            'click',
            'change 1',
            'click',
            'change 1',
        ]);
    });

    it('ignores other keys', () => {
        const handleChange = jest.fn();
        render(<TabList onChange={handleChange}>{defaultTabs}</TabList>);
        const [tab] = screen.getAllByRole('tab');
        act(() => tab.focus());
        expect(fireEvent.keyDown(tab, { key: 'a' })).toBe(true);
        expect(tab).toHaveFocus();
        expect(handleChange).not.toHaveBeenCalled();
    });

    describe('size changes', () => {
        const observe = jest.fn();
        const disconnect = jest.fn();
        let notify: () => void;
        let layout: { client: number; scroll: number; tab: number };

        const originals: Record<string, PropertyDescriptor | undefined> = {};
        const mocks: Record<string, (element: HTMLElement) => number> = {
            clientWidth: () => layout.client,
            scrollWidth: () => layout.scroll,
            offsetWidth: () => layout.tab,
            offsetLeft: (element) =>
                Array.from(element.parentElement?.children ?? []).indexOf(
                    element
                ) * layout.tab,
        };

        beforeEach(() => {
            layout = { client: 300, scroll: 300, tab: 100 };
            observe.mockClear();
            disconnect.mockClear();
            Object.defineProperty(window, 'ResizeObserver', {
                configurable: true,
                writable: true,
                value: class {
                    constructor(callback: () => void) {
                        notify = callback;
                    }

                    observe = observe;

                    disconnect = disconnect;
                },
            });
            Object.keys(mocks).forEach((name) => {
                originals[name] = Object.getOwnPropertyDescriptor(
                    HTMLElement.prototype,
                    name
                );
                Object.defineProperty(HTMLElement.prototype, name, {
                    configurable: true,
                    get(this: HTMLElement) {
                        return mocks[name](this);
                    },
                });
            });
        });

        afterEach(() => {
            delete (window as { ResizeObserver?: unknown }).ResizeObserver;
            Object.keys(mocks).forEach((name) => {
                if (originals[name]) {
                    Object.defineProperty(
                        HTMLElement.prototype,
                        name,
                        originals[name]
                    );
                } else {
                    delete (
                        HTMLElement.prototype as unknown as Record<
                            string,
                            unknown
                        >
                    )[name];
                }
            });
        });

        it('measures the indicator again after a resize', () => {
            render(<TabList activeIndex={1}>{defaultTabs}</TabList>);
            const indicator = screen
                .getByRole('tablist')
                .querySelector('.ns-tab-indicator');
            expect(indicator).toHaveStyle({ left: '100px', width: '100px' });
            expect(observe).toHaveBeenCalledTimes(4);
            layout.tab = 80;
            act(() => notify());
            expect(indicator).toHaveStyle({ left: '80px', width: '80px' });
        });

        it('scrolls only when the tabs overflow', () => {
            render(<TabList activeIndex={2}>{defaultTabs}</TabList>);
            const tablist = screen.getByRole('tablist');
            expect(tablist).not.toHaveStyle('overflow-x: auto');
            expect(tablist.scrollLeft).toBe(0);
            layout.client = 150;
            act(() => notify());
            expect(tablist).toHaveStyle('overflow-x: auto');
            expect(tablist.scrollLeft).toBe(150);
        });

        it('scrolls back to an active tab on the left', () => {
            layout.client = 150;
            const { rerender } = render(
                <TabList activeIndex={2}>{defaultTabs}</TabList>
            );
            const tablist = screen.getByRole('tablist');
            expect(tablist.scrollLeft).toBe(150);
            rerender(<TabList activeIndex={0}>{defaultTabs}</TabList>);
            expect(tablist.scrollLeft).toBe(0);
        });

        it('stops the observer on unmount', () => {
            const { unmount } = render(<TabList>{defaultTabs}</TabList>);
            disconnect.mockClear();
            unmount();
            expect(disconnect).toHaveBeenCalledTimes(1);
        });
    });
});
