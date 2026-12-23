import '@testing-library/jest-dom';

import {
    act,
    fireEvent,
    render,
    screen,
    waitFor,
} from '@testing-library/react';
import React from 'react';

import Tabs from './Tabs';
import { TabsProps } from './types';

const defaultProps: TabsProps = {
    tabItems: ['Item1', 'Item2'],
    onTabFocusChange: jest.fn(),
};

describe('Tabs Component', () => {
    it('renders without crashing', () => {
        render(<Tabs tabItems={['Item1', 'Item2']} />);
        expect(screen.getByText('Item1')).toBeInTheDocument();
        expect(screen.getByText('Item2')).toBeInTheDocument();
    });

    it('click on non active tab triggers onTabItemClick', async () => {
        render(<Tabs {...defaultProps} />);
        fireEvent.click(screen.getByText('Item2'));
        await waitFor(() => {
            expect(defaultProps.onTabFocusChange).toHaveBeenCalledWith(1);
        });
    });

    it('renders custom children', () => {
        render(<Tabs tabItems={[<h1>Text 1</h1>, <span>Text 2</span>]} />);
        expect(screen.getByText('Text 1')).toBeInTheDocument();
        expect(screen.getByText('Text 2')).toBeInTheDocument();
    });

    it('applies custom class name', () => {
        render(<Tabs tabItems={['Item1', 'Item2']} className="custom-class" />);
        const tablist = screen.getByRole('tablist');
        expect(tablist).toHaveClass('custom-class');
    });

    it('exposes the tabs, the selection and one tab stop', () => {
        render(<Tabs tabItems={['A', 'B', 'C']} initialActiveTab={1} />);
        const tabs = screen.getAllByRole('tab');
        expect(tabs.map((tab) => tab.getAttribute('aria-selected'))).toEqual([
            'false',
            'true',
            'false',
        ]);
        expect(tabs.map((tab) => tab.tabIndex)).toEqual([-1, 0, -1]);
    });

    it('moves the focus with the arrow keys, Home and End', () => {
        const handleChange = jest.fn();
        render(
            <Tabs tabItems={['A', 'B', 'C']} onTabFocusChange={handleChange} />
        );
        handleChange.mockClear();
        const [a, b, c] = screen.getAllByRole('tab');
        act(() => a.focus());
        fireEvent.keyDown(a, { key: 'ArrowRight' });
        expect(b).toHaveFocus();
        expect(b.tabIndex).toBe(0);
        expect(a.tabIndex).toBe(-1);
        fireEvent.keyDown(b, { key: 'End' });
        expect(c).toHaveFocus();
        fireEvent.keyDown(c, { key: 'ArrowRight' });
        expect(a).toHaveFocus();
        fireEvent.keyDown(a, { key: 'ArrowLeft' });
        expect(c).toHaveFocus();
        fireEvent.keyDown(c, { key: 'Home' });
        expect(a).toHaveFocus();
        fireEvent.keyDown(a, { key: 'x' });
        expect(a).toHaveFocus();
        expect(handleChange).not.toHaveBeenCalled();
    });

    it.each(['Enter', ' '])('activates the focused tab with "%s"', (key) => {
        const handleChange = jest.fn();
        render(<Tabs tabItems={['A', 'B']} onTabFocusChange={handleChange} />);
        handleChange.mockClear();
        fireEvent.keyDown(screen.getAllByRole('tab')[1], { key });
        expect(handleChange).toHaveBeenCalledTimes(1);
        expect(handleChange).toHaveBeenCalledWith(1);
    });

    it('ignores keys from a control inside a tab', () => {
        const handleChange = jest.fn();
        render(
            <Tabs
                tabItems={['A', <input key="b" aria-label="b" />]}
                onTabFocusChange={handleChange}
            />
        );
        handleChange.mockClear();
        fireEvent.keyDown(screen.getByLabelText('b'), { key: ' ' });
        expect(handleChange).not.toHaveBeenCalled();
    });

    it('calls onTabFocusChange on mount and on change when not controlled', () => {
        const handleChange = jest.fn();
        render(<Tabs tabItems={['A', 'B']} onTabFocusChange={handleChange} />);
        expect(handleChange.mock.calls).toEqual([[0]]);
        fireEvent.click(screen.getByText('B'));
        fireEvent.click(screen.getByText('B'));
        expect(handleChange.mock.calls).toEqual([[0], [1]]);
    });

    it('follows the parent when it is controlled', () => {
        const handleChange = jest.fn();
        const { rerender } = render(
            <Tabs
                tabItems={['A', 'B']}
                activeTab={0}
                onTabFocusChange={handleChange}
            />
        );
        expect(handleChange).not.toHaveBeenCalled();
        fireEvent.click(screen.getByText('A'));
        expect(handleChange).not.toHaveBeenCalled();
        fireEvent.click(screen.getByText('B'));
        expect(handleChange.mock.calls).toEqual([[1]]);
        expect(screen.getAllByRole('tab')[0]).toHaveAttribute(
            'aria-selected',
            'true'
        );
        rerender(
            <Tabs
                tabItems={['A', 'B']}
                activeTab={1}
                onTabFocusChange={handleChange}
            />
        );
        expect(screen.getAllByRole('tab')[1]).toHaveAttribute(
            'aria-selected',
            'true'
        );
        expect(handleChange).toHaveBeenCalledTimes(1);
    });
});
