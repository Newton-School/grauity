import '@testing-library/jest-dom';

import { fireEvent, render, screen, within } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import TestCaseList, { TestCase } from '.';

const testCases: TestCase[] = [
    {
        id: 1,
        status: 'passed',
        input: '[1, 2, 3]',
        expectedOutput: '6',
        actualOutput: '6',
        runtime: '12 ms',
        memory: '9.8 MB',
    },
    {
        id: 2,
        status: 'failed',
        name: 'Negative numbers',
        input: '[-1, -2]',
        expectedOutput: '-3',
        actualOutput: '',
    },
    {
        id: 3,
        status: 'error',
        input: '[]',
        errorMessage: 'IndexError: list index out of range',
    },
    { id: 4, status: 'hidden' },
];

const getToggle = (name: RegExp) => screen.getByRole('button', { name });

describe('TestCaseList', () => {
    it('shows the summary, a status text and an icon for each row', () => {
        render(<TestCaseList testCases={testCases} />);
        expect(screen.getByRole('status')).toHaveTextContent('1 of 4 passed');
        const rows = within(
            screen.getByRole('list', { name: 'Test cases' })
        ).getAllByRole('listitem');
        expect(rows.map((row) => row.textContent)).toEqual([
            'Test case 112 ms9.8 MBPassed',
            'Negative numbersFailed',
            'Test case 3Error',
            'Test case 4Hidden',
        ]);
        rows.forEach((row) => {
            expect(
                within(row).getAllByTestId('testid-icon').length
            ).toBeGreaterThan(0);
        });
    });

    it('expands a row to show input, expected and actual output', () => {
        const onExpandedChange = jest.fn();
        render(
            <TestCaseList
                testCases={testCases}
                onExpandedChange={onExpandedChange}
            />
        );
        const toggle = getToggle(/Test case 1/);
        expect(toggle).toHaveAttribute('aria-expanded', 'false');
        expect(toggle).not.toHaveAttribute('aria-controls');
        fireEvent.click(toggle);
        expect(onExpandedChange).toHaveBeenCalledTimes(1);
        expect(onExpandedChange).toHaveBeenCalledWith([1]);
        expect(toggle).toHaveAttribute('aria-expanded', 'true');
        expect(
            document.getElementById(toggle.getAttribute('aria-controls'))
        ).toContainElement(
            screen.getByRole('region', { name: 'Input, Test case 1' })
        );
        expect(
            screen.getByRole('region', { name: 'Expected output, Test case 1' })
        ).toHaveTextContent('6');
        expect(
            screen.getByRole('region', { name: 'Your output, Test case 1' })
        ).toHaveAttribute('tabindex', '0');
        fireEvent.click(toggle);
        expect(onExpandedChange).toHaveBeenLastCalledWith([]);
        expect(screen.queryByRole('region')).not.toBeInTheDocument();
    });

    it('keeps several rows open', () => {
        render(<TestCaseList testCases={testCases} defaultExpandedIds={[1]} />);
        fireEvent.click(getToggle(/Test case 3/));
        expect(getToggle(/Test case 1/)).toHaveAttribute(
            'aria-expanded',
            'true'
        );
        expect(
            screen.getByText('IndexError: list index out of range')
        ).toBeInTheDocument();
    });

    it('says when an output is empty', () => {
        render(<TestCaseList testCases={testCases} defaultExpandedIds={[2]} />);
        expect(screen.getByText('Your output').parentElement).toHaveTextContent(
            'Your outputEmpty'
        );
    });

    it('cannot expand a row without details', () => {
        render(<TestCaseList testCases={testCases} defaultExpandedIds={[4]} />);
        expect(
            screen.queryByRole('button', { name: /Test case 4/ })
        ).not.toBeInTheDocument();
    });

    it('supports controlled use', () => {
        const onExpandedChange = jest.fn();
        const { rerender } = render(
            <TestCaseList
                testCases={testCases}
                expandedIds={[]}
                onExpandedChange={onExpandedChange}
            />
        );
        fireEvent.click(getToggle(/Test case 1/));
        expect(onExpandedChange).toHaveBeenCalledWith([1]);
        expect(screen.queryByRole('region')).not.toBeInTheDocument();
        rerender(<TestCaseList testCases={testCases} expandedIds={[1]} />);
        expect(screen.getAllByRole('region')).toHaveLength(3);
    });

    it('announces the summary only when nothing runs', () => {
        const running: TestCase[] = [
            { id: 1, status: 'passed' },
            { id: 2, status: 'running' },
        ];
        const { rerender } = render(<TestCaseList testCases={running} />);
        expect(screen.getByText('1 of 2 passed, 1 running')).toBeVisible();
        expect(screen.getByRole('status')).toBeEmptyDOMElement();
        rerender(
            <TestCaseList
                testCases={running.map((item) => ({
                    ...item,
                    status: 'passed',
                }))}
            />
        );
        expect(screen.getByRole('status')).toHaveTextContent('2 of 2 passed');
    });

    it.each([[[]], [null], [undefined]])('shows an empty state: %j', (list) => {
        render(<TestCaseList testCases={list} emptyMessage="Run your code" />);
        expect(screen.getByText('Run your code')).toBeInTheDocument();
        expect(screen.queryByRole('list')).not.toBeInTheDocument();
        expect(screen.getByRole('status')).toBeEmptyDOMElement();
    });

    it('forwards the ref, spreads DOM props and renders on the server', () => {
        const ref = React.createRef<HTMLDivElement>();
        render(
            <TestCaseList
                ref={ref}
                testCases={testCases}
                id="results"
                className="custom"
            />
        );
        expect(ref.current).toHaveAttribute('id', 'results');
        expect(ref.current).toHaveClass('custom');
        expect(
            renderToString(
                <TestCaseList testCases={testCases} defaultExpandedIds={[1]} />
            )
        ).toContain('[1, 2, 3]');
    });
});
