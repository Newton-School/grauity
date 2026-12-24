import '@testing-library/jest-dom';

import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import { drag, moveTo, press, release } from '../SortableList/testUtils';
import Splitter from '.';
import { PanelLimits, SplitterPanelProps, SplitterProps } from './types';
import { getInitialSizes, resizePanels } from './utils';

const setup = (
    props: Partial<SplitterProps> = {},
    firstPanel: SplitterPanelProps = {}
) => {
    const onSizesChange = jest.fn();
    const onSizesCommit = jest.fn();
    const view = render(
        <Splitter
            onSizesChange={onSizesChange}
            onSizesCommit={onSizesCommit}
            {...props}
        >
            <Splitter.Panel defaultSize={30} minSize={20} {...firstPanel}>
                {firstPanel.children ?? 'Files'}
            </Splitter.Panel>
            <Splitter.Panel>Preview</Splitter.Panel>
        </Splitter>
    );
    return { onSizesChange, onSizesCommit, ...view };
};

const getSeparator = () => screen.getByRole('separator');
const at = (x: number, y = 0) => ({ x, y });

describe('Splitter', () => {
    beforeEach(() => {
        jest.useFakeTimers();
        jest.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(
            1000
        );
        jest.spyOn(
            HTMLElement.prototype,
            'clientHeight',
            'get'
        ).mockReturnValue(500);
    });

    afterEach(() => {
        jest.useRealTimers();
        jest.restoreAllMocks();
    });

    it('describes the divider', () => {
        setup();
        const separator = getSeparator();
        expect(separator).toHaveAttribute('aria-valuenow', '30');
        expect(separator).toHaveAttribute('aria-valuemin', '20');
        expect(separator).toHaveAttribute('aria-valuemax', '90');
        expect(separator).toHaveAttribute('aria-orientation', 'vertical');
        expect(separator).toHaveAccessibleName('Resize panels 1 and 2');
        expect(
            document.getElementById(separator.getAttribute('aria-controls'))
        ).toHaveTextContent('Files');
    });

    it('resizes with the pointer and commits once', () => {
        const { onSizesChange, onSizesCommit } = setup();
        press(getSeparator(), at(300));
        moveTo(at(350));
        moveTo(at(400));
        expect(getSeparator()).toHaveAttribute('aria-valuenow', '40');
        expect(onSizesCommit).not.toHaveBeenCalled();
        release();
        expect(onSizesChange).toHaveBeenCalledTimes(2);
        expect(onSizesCommit.mock.calls).toEqual([[[40, 60]]]);
    });

    it('stops at the minimum and goes back on Escape', () => {
        const { onSizesCommit } = setup();
        press(getSeparator(), at(300));
        moveTo(at(0));
        expect(getSeparator()).toHaveAttribute('aria-valuenow', '20');
        fireEvent.keyDown(document.body, { key: 'Escape' });
        release();
        expect(getSeparator()).toHaveAttribute('aria-valuenow', '30');
        expect(onSizesCommit).not.toHaveBeenCalled();
    });

    it('uses the height in a vertical splitter', () => {
        const { onSizesCommit } = setup({ orientation: 'vertical' });
        expect(getSeparator()).toHaveAttribute(
            'aria-orientation',
            'horizontal'
        );
        drag(getSeparator(), at(0, 150), at(0, 250));
        expect(onSizesCommit).toHaveBeenCalledWith([50, 50]);
        fireEvent.keyDown(getSeparator(), { key: 'ArrowUp' });
        expect(onSizesCommit).toHaveBeenLastCalledWith([45, 55]);
    });

    it('resizes with the keyboard', () => {
        const { onSizesCommit } = setup({ keyboardStep: 2 });
        const separator = getSeparator();
        const values = [
            ['ArrowRight', '32'],
            ['ArrowLeft', '30'],
            ['End', '90'],
            ['Home', '20'],
        ];
        values.forEach(([key, value]) => {
            fireEvent.keyDown(separator, { key });
            expect(separator).toHaveAttribute('aria-valuenow', value);
        });
        fireEvent.keyDown(separator, { key: 'ArrowRight', shiftKey: true });
        expect(separator).toHaveAttribute('aria-valuenow', '28');
        expect(onSizesCommit).toHaveBeenCalledTimes(5);
        fireEvent.keyDown(separator, { key: 'Enter' });
        expect(onSizesCommit).toHaveBeenCalledTimes(5);
    });

    it('collapses, restores and tells the panel', () => {
        const onCollapsedChange = jest.fn();
        setup(
            {},
            {
                isCollapsible: true,
                collapsedSize: 6,
                onCollapsedChange,
                children: ({ isCollapsed }) =>
                    isCollapsed ? 'Icons' : 'Files',
            }
        );
        const separator = getSeparator();
        fireEvent.keyDown(separator, { key: 'ArrowRight' });
        fireEvent.keyDown(separator, { key: 'Enter' });
        expect(separator).toHaveAttribute('aria-valuenow', '6');
        expect(screen.getByText('Icons')).toBeInTheDocument();
        expect(onCollapsedChange).toHaveBeenLastCalledWith(true);

        fireEvent.keyDown(separator, { key: 'Enter' });
        expect(separator).toHaveAttribute('aria-valuenow', '35');
        expect(onCollapsedChange).toHaveBeenLastCalledWith(false);

        drag(separator, at(350), at(100));
        expect(separator).toHaveAttribute('aria-valuenow', '6');
        fireEvent.keyDown(separator, { key: 'ArrowRight' });
        expect(separator).toHaveAttribute('aria-valuenow', '20');
    });

    it('hides a panel that collapses to zero', () => {
        setup({}, { isCollapsible: true });
        fireEvent.keyDown(getSeparator(), { key: 'Enter' });
        expect(screen.getByText('Files')).not.toBeVisible();
    });

    it('resets on a double click', () => {
        setup();
        drag(getSeparator(), at(300), at(500));
        fireEvent.doubleClick(getSeparator());
        expect(getSeparator()).toHaveAttribute('aria-valuenow', '30');
    });

    it('resets when the second click lands on a step button', () => {
        setup();
        drag(getSeparator(), at(300), at(500));
        fireEvent.click(getSeparator(), { detail: 1 });
        const stepButton = screen.getByRole('button', {
            name: 'Move divider right',
        });
        fireEvent.click(stepButton, { detail: 2 });
        expect(getSeparator()).toHaveAttribute('aria-valuenow', '50');
        fireEvent.doubleClick(stepButton);
        expect(getSeparator()).toHaveAttribute('aria-valuenow', '30');
        expect(screen.queryByRole('button')).toBeNull();
    });

    it('steps on each click of a fast series on a step button', () => {
        setup();
        fireEvent.click(getSeparator(), { detail: 1 });
        const stepButton = screen.getByRole('button', {
            name: 'Move divider right',
        });
        fireEvent.click(stepButton, { detail: 1 });
        fireEvent.click(stepButton, { detail: 2 });
        fireEvent.doubleClick(stepButton);
        expect(getSeparator()).toHaveAttribute('aria-valuenow', '40');
    });

    it('shows step buttons after a click', () => {
        setup();
        expect(screen.queryByRole('button')).toBeNull();
        fireEvent.click(getSeparator());
        fireEvent.click(
            screen.getByRole('button', { name: 'Move divider right' })
        );
        expect(getSeparator()).toHaveAttribute('aria-valuenow', '35');
        fireEvent.blur(getSeparator());
        expect(screen.queryByRole('button')).toBeNull();
    });

    it('works controlled', () => {
        const { onSizesChange } = setup({ sizes: [60, 40] });
        drag(getSeparator(), at(600), at(700));
        expect(onSizesChange).toHaveBeenCalledWith([70, 30]);
        expect(getSeparator()).toHaveAttribute('aria-valuenow', '60');
    });

    it('renders a custom handle with its state', () => {
        setup(
            {
                renderHandle: ({ isCollapsed, toggleCollapse }) => (
                    <button type="button" onClick={toggleCollapse}>
                        {isCollapsed ? 'Show' : 'Hide'}
                    </button>
                ),
            },
            { isCollapsible: true }
        );
        fireEvent.click(screen.getByRole('button', { name: 'Hide' }));
        expect(getSeparator()).toHaveAttribute('aria-valuenow', '0');
        expect(screen.getByRole('button')).toHaveTextContent('Show');
    });

    it('does not react when it is disabled', () => {
        const { onSizesChange } = setup({ isDisabled: true });
        const separator = getSeparator();
        expect(separator).toHaveAttribute('aria-disabled', 'true');
        expect(separator).not.toHaveAttribute('tabindex');
        drag(separator, at(300), at(500));
        fireEvent.keyDown(separator, { key: 'ArrowRight' });
        expect(onSizesChange).not.toHaveBeenCalled();
    });

    it('takes conditional panels, a ref and DOM props', () => {
        const ref = React.createRef<HTMLDivElement>();
        const panelRef = React.createRef<HTMLDivElement>();
        const renderSplitter = (hasDetails: boolean) => (
            <Splitter ref={ref} className="custom" data-testid="splitter">
                <Splitter.Panel ref={panelRef} id="files">
                    Files
                </Splitter.Panel>
                <Splitter.Panel>Preview</Splitter.Panel>
                {hasDetails && <Splitter.Panel>Details</Splitter.Panel>}
            </Splitter>
        );
        const { rerender } = render(renderSplitter(false));
        expect(ref.current).toBe(screen.getByTestId('splitter'));
        expect(ref.current).toHaveClass('custom');
        expect(panelRef.current).toHaveAttribute('id', 'files');
        expect(getSeparator()).toHaveAttribute('aria-controls', 'files');
        expect(getSeparator()).toHaveAttribute('aria-valuenow', '50');

        rerender(renderSplitter(true));
        expect(screen.getAllByRole('separator')).toHaveLength(2);
        expect(panelRef.current.style.flexGrow).toBe('33.33');
        expect(renderToString(renderSplitter(true))).toContain('Details');
    });
});

describe('splitter helpers', () => {
    const open: PanelLimits = { min: 10, max: 100, collapsed: null };

    it('fills and scales the start sizes', () => {
        expect(getInitialSizes([{}, {}])).toEqual([50, 50]);
        expect(getInitialSizes([{ defaultSize: 20 }, {}, {}])).toEqual([
            20, 40, 40,
        ]);
        expect(
            getInitialSizes([{ defaultSize: 100 }, { defaultSize: 100 }])
        ).toEqual([50, 50]);
        expect(
            getInitialSizes([{}, {}, {}]).reduce((sum, size) => sum + size)
        ).toBe(100);
    });

    it('pushes the next panels when a neighbour is at its minimum', () => {
        expect(resizePanels([30, 30, 40], [open, open, open], 0, 40)).toEqual([
            70, 10, 20,
        ]);
        expect(resizePanels([30, 30, 40], [open, open, open], 1, -45)).toEqual([
            10, 10, 80,
        ]);
    });

    it('respects the maximum', () => {
        const small = { ...open, max: 35 };
        expect(resizePanels([30, 70], [small, open], 0, 40)).toEqual([35, 65]);
        expect(resizePanels([50, 25, 25], [open, small, open], 0, -30)).toEqual(
            [20, 35, 45]
        );
    });

    it('snaps a collapsible panel at the half of its minimum', () => {
        const rail = { min: 20, max: 50, collapsed: 0 };
        const limits = [rail, open];
        expect(resizePanels([30, 70], limits, 0, -15)).toEqual([20, 80]);
        expect(resizePanels([30, 70], limits, 0, -21)).toEqual([0, 100]);
        expect(resizePanels([0, 100], limits, 0, 9)).toEqual([0, 100]);
        expect(resizePanels([0, 100], limits, 0, 11)).toEqual([20, 80]);
        expect(resizePanels([30, 70], limits, 0, -30, false)).toEqual([20, 80]);
    });

    it('does not collapse when the other panel has no room', () => {
        const rail = { min: 20, max: 50, collapsed: 0 };
        const full = { ...open, max: 75 };
        expect(resizePanels([30, 70], [rail, full], 0, -30)).toEqual([25, 75]);
    });
});
